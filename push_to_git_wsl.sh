#!/usr/bin/env bash
# Git push script running in WSL Ubuntu environment

TARGET_DIR="/mnt/d/gloobs"
if [ -d "$TARGET_DIR" ]; then
    cd "$TARGET_DIR"
fi

echo "📍 Working directory in WSL: $(pwd)"

# Seed SSH host keys for GitHub so SSH push never hangs
mkdir -p ~/.ssh
chmod 700 ~/.ssh
ssh-keyscan github.com >> ~/.ssh/known_hosts 2>/dev/null || true
ssh-keyscan -p 443 ssh.github.com >> ~/.ssh/known_hosts 2>/dev/null || true
chmod 600 ~/.ssh/known_hosts 2>/dev/null || true

# Set remote to SSH for fast key authentication
git remote set-url origin git@github.com:nerdyfiroz/gloobs.git 2>/dev/null || git remote add origin git@github.com:nerdyfiroz/gloobs.git

# Unstage heavy output folder if previously staged
git rm -r --cached output/ 2>/dev/null || true
git rm -r --cached "*.zip" 2>/dev/null || true

# Stage code files (.gitignore handles output/)
echo "📦 Staging source code files..."
git add .gitignore index.html style.css app.js layers.js push_to_git_wsl.sh push_to_git.ps1 generate_collection.py

# Commit
echo "✍️ Committing..."
git commit -m "Add Animated Gloobs Studio section with live motion engine & WebM recorder" 2>/dev/null || echo "Working tree clean."

# Push to main
echo "🚀 Pushing code to GitHub..."
git branch -M main
GIT_SSH_COMMAND="ssh -o StrictHostKeyChecking=accept-new" git push -u origin main

echo "🎉 Done! All changes successfully pushed to GitHub via WSL Ubuntu."


