#!/bin/sh
# Installs a git pre-commit hook that runs _tools/sync_media.py before every
# commit and adds the HTML files it updated to that commit.
# Run once per clone:  sh _tools/install_hook.sh
cd "$(git rev-parse --show-toplevel)" || exit 1
cat > .git/hooks/pre-commit <<'HOOK'
#!/bin/sh
cd "$(git rev-parse --show-toplevel)" || exit 1
python3 _tools/sync_media.py || exit 1
git add -u -- '*.html'
HOOK
chmod +x .git/hooks/pre-commit
echo "pre-commit hook installed"
