# 📌 相対リンク切れを確認する
"""MarkdownとHTMLの相対リンクが実在するか確認する。"""
import os
import re
import sys


# 💡 外部URLとアンカーだけのリンクは対象外にする
def main():
    problems = []
    for root, dirs, files in os.walk("."):
        skip = (".git", "dist", "node_modules", "__pycache__")
        dirs[:] = [d for d in dirs if d not in skip]
        for name in files:
            if not name.endswith((".md", ".html")):
                continue
            path = os.path.join(root, name)
            text = open(path, encoding="utf-8").read()
            targets = re.findall(r"\]\(([^)\s]+)", text)
            targets += re.findall(r'(?:href|src)="([^"]+)"', text)
            for target in targets:
                url = target.split("#")[0].strip("<>")
                if not url or re.match(r"^[a-z][a-z0-9+.-]*:|//", url):
                    continue
                if url.startswith("/"):
                    candidate = os.path.normpath("." + url)
                else:
                    candidate = os.path.normpath(os.path.join(root, url))
                # 💡 VercelのクリーンURL（拡張子なし）は .html でも認める
                if not os.path.exists(candidate) and not os.path.exists(
                    candidate + ".html"
                ):
                    problems.append(f"broken link: {path} -> {url}")
    if problems:
        print("\n".join(sorted(set(problems))))
        return 1
    print("relative links ok")
    return 0


if __name__ == "__main__":
    sys.exit(main())
