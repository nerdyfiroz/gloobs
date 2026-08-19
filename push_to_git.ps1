# Git push script
Set-Location "d:\gloobs"

# Check if git is initialized
if (-not (Test-Path ".git")) {
    Write-Host "Initializing git repository..."
    git init
    git remote add origin git@github.com:nerdyfiroz/gloobs.git
} else {
    Write-Host "Git repo already initialized."
    # Check if remote is set
    $remotes = git remote -v
    if ($remotes -notmatch "origin") {
        git remote add origin git@github.com:nerdyfiroz/gloobs.git
    } else {
        git remote set-url origin git@github.com:nerdyfiroz/gloobs.git
    }
}

# Stage all files
git add -A

# Commit
git commit -m "Add Gloobs project files: HTML, CSS, JS, Python layers"

# Push to main branch
git branch -M main
git push -u origin main

Write-Host "Done! All files pushed to git@github.com:nerdyfiroz/gloobs.git"
