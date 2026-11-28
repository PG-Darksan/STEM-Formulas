@echo off
setlocal
cd /d "%~dp0"

where node >nul 2>&1
if errorlevel 1 (
  echo [エラー] node.exe が見つかりません。Node.js をインストールし、PATH に追加してください。
  echo 直接開く場合は dist\index.html をブラウザーにドロップしてください。
  pause
  exit /b 1
)

node "%~dp0local-server.cjs" --open
if errorlevel 1 (
  pause
  exit /b 1
)
