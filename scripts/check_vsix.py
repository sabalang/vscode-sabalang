# 📌 VSIXの内容と拡張メタデータを検証する
"""VSIXのメタデータと参照先ファイルを検証する。"""
import json
import sys
import xml.etree.ElementTree as ET
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PACKAGE_PATH = ROOT / "package.json"
NAMESPACE = {"vsix": "http://schemas.microsoft.com/developer/vsx-schema/2011"}


def check_vsix(archive_path: Path) -> None:
    """VSIXがこの拡張のpackage metadataと一致するか検証する。"""
    package = json.loads(PACKAGE_PATH.read_text(encoding="utf-8"))
    with zipfile.ZipFile(archive_path) as archive:
        bad_member = archive.testzip()
        if bad_member:
            raise ValueError(f"壊れたZIPエントリー: {bad_member}")
        names = set(archive.namelist())
        package_member = "extension/package.json"
        if package_member not in names:
            raise ValueError(f"package.jsonがありません: {archive_path}")
        embedded = json.loads(archive.read(package_member))
        if embedded != package:
            raise ValueError(f"package.jsonが一致しません: {archive_path}")

        required = [
            "extension.vsixmanifest",
            "[Content_Types].xml",
            f"extension/{package['main'].removeprefix('./')}",
            f"extension/{package['icon']}",
            "extension/README.md",
            "extension/CHANGELOG.md",
            "extension/LICENSE",
        ]
        if "extension/readme.md" in names:
            required[4] = "extension/readme.md"
        if "extension/CHANGELOG.md" not in names and \
                "extension/changelog.md" in names:
            required[5] = "extension/changelog.md"
        if "extension/LICENSE" not in names and \
                "extension/LICENSE.txt" in names:
            required[6] = "extension/LICENSE.txt"
        for item in package.get("contributes", {}).get("languages", []):
            config_path = item["configuration"].removeprefix("./")
            required.append(f"extension/{config_path}")
        for item in package.get("contributes", {}).get("grammars", []):
            required.append(f"extension/{item['path'].removeprefix('./')}")
        for item in package.get("contributes", {}).get("snippets", []):
            required.append(f"extension/{item['path'].removeprefix('./')}")
        missing = sorted(set(required) - names)
        if missing:
            raise ValueError(f"VSIX内に必要ファイルがありません: {missing}")

        for item in package.get("contributes", {}).get("languages", []):
            config_path = item["configuration"].removeprefix("./")
            config_path = f"extension/{config_path}"
            json.loads(archive.read(config_path))
        for item in package.get("contributes", {}).get("grammars", []):
            grammar_path = f"extension/{item['path'].removeprefix('./')}"
            grammar = json.loads(archive.read(grammar_path))
            if grammar.get("scopeName") != item["scopeName"]:
                raise ValueError(f"文法scopeNameが一致しません: {grammar_path}")
        for item in package.get("contributes", {}).get("snippets", []):
            snippets_path = f"extension/{item['path'].removeprefix('./')}"
            snippets = json.loads(archive.read(snippets_path))
            if not snippets:
                raise ValueError(f"スニペットが空です: {snippets_path}")
            for title, snippet in snippets.items():
                if not snippet.get("prefix") or not snippet.get("body"):
                    raise ValueError(f"スニペットが不完全です: {title}")

        manifest = ET.fromstring(archive.read("extension.vsixmanifest"))
        identity = manifest.find(".//vsix:Identity", NAMESPACE)
        if identity is None:
            raise ValueError("VSIX Identityがありません")
        expected_identity = {
            "Id": package["name"],
            "Publisher": package["publisher"],
            "Version": package["version"],
        }
        for key, value in expected_identity.items():
            if identity.attrib.get(key) != value:
                raise ValueError(
                    f"VSIX Identity {key}不一致: {identity.attrib.get(key)}")
    print(f"VSIX contents ok: {archive_path}")


def main() -> int:
    """引数で指定されたすべてのVSIXを検証する。"""
    if len(sys.argv) < 2:
        print("使い方: python3 scripts/check_vsix.py <file.vsix> [...]",
              file=sys.stderr)
        return 2
    try:
        for filename in sys.argv[1:]:
            check_vsix(Path(filename))
    except (OSError, ValueError, KeyError, json.JSONDecodeError,
            zipfile.BadZipFile, ET.ParseError) as error:
        print(f"VSIX check failed: {error}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
