#!/bin/sh
# 将当前插件目录同步到 GitHub 插件仓库 main 并推送。
# 用法：sh agent-mcp/dsh/一键推送.sh [提交说明]
set -eu

SCRIPT_DIR=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
REPO_URL='git@github.com:JinlongLiao/dsh-viaim.git'
MESSAGE=${1:-'Update viaim DSH plugin'}

for command_name in git node; do
	if ! command -v "$command_name" >/dev/null 2>&1; then
		printf '未找到 %s，请先安装并加入 PATH。\n' "$command_name" >&2
		exit 1
	fi
done

printf '%s\n' '校验插件测试...'
(cd "$SCRIPT_DIR" && node --test test/*.test.mjs)

TMP_DIR=$(mktemp -d "${TMPDIR:-/tmp}/dsh-viaim-push.XXXXXX")
cleanup() {
	rm -rf "$TMP_DIR"
}
trap cleanup EXIT HUP INT TERM

printf '%s\n' '克隆插件仓库...'
git clone --quiet --depth 1 "$REPO_URL" "$TMP_DIR/repo"

# 同步工作副本；删除仅存在于远端的已跟踪文件，确保本地删除也会被提交。
cp -R "$SCRIPT_DIR"/. "$TMP_DIR/repo"/
rm -f "$TMP_DIR/repo/上线说明.md"
rm -rf "$TMP_DIR/repo/node_modules" "$TMP_DIR/repo/dist"
find "$TMP_DIR/repo" -name .DS_Store -type f -delete 2>/dev/null || true
git -C "$TMP_DIR/repo" ls-files | while IFS= read -r file; do
	if [ ! -e "$SCRIPT_DIR/$file" ]; then
		rm -f "$TMP_DIR/repo/$file"
	fi
done

git -C "$TMP_DIR/repo" add -A
git -C "$TMP_DIR/repo" add -f -- '*.json'

if git -C "$TMP_DIR/repo" diff --cached --quiet; then
	printf '%s\n' '没有需要推送的改动。'
	exit 0
fi

git -C "$TMP_DIR/repo" commit -m "$MESSAGE"
git -C "$TMP_DIR/repo" push origin HEAD:main
printf '%s\n' '已推送到 https://github.com/JinlongLiao/dsh-viaim (main)。'
