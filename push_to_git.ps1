# Git push script using WSL Ubuntu
Set-Location "d:\gloobs"

Write-Host "🚀 Executing Git Push via WSL Ubuntu environment..."
wsl bash /mnt/d/gloobs/push_to_git_wsl.sh

Write-Host "Done! All files pushed to git@github.com:nerdyfiroz/gloobs.git via WSL Ubuntu."

