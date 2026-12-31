# 推送 CYUI 到 GitHub
#
# 系统 Git 已修复：E:\Git\mingw64\libexec\git-core\git-remote-https.exe
# 是从同版本 MinGit 2.53.0.2 取回的，与本地 libcurl 匹配。
# 凭证由系统级 Git Credential Manager 管理（首次推送会弹出浏览器登录）。
#
# 用法：右键“使用 PowerShell 运行”，或在终端里 .\push.ps1

$ErrorActionPreference = 'Stop'

$git = 'E:\Git\cmd\git.exe'
if (-not (Test-Path $git)) { $git = 'git' }

$repo = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $repo

$env:GIT_TERMINAL_PROMPT = '0'

Write-Host "== 当前提交 ==" -ForegroundColor Cyan
& $git log --oneline -3

Write-Host "`n== 推送到 origin/main ==" -ForegroundColor Cyan
& $git push origin main

if ($LASTEXITCODE -ne 0) {
    Write-Host "推送失败（退出码 $LASTEXITCODE）" -ForegroundColor Red
    exit $LASTEXITCODE
}

Write-Host "`n== 远程确认 ==" -ForegroundColor Cyan
& $git ls-remote origin main
Write-Host "`n完成：https://github.com/Lygus-496/dsh-cyui" -ForegroundColor Green
