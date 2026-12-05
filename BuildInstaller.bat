@echo off
rem AA SCPリアルタイムコンバーター v1.0.0 ビルドスクリプト
rem このbatと同じフォルダに index.html 等が揃っていること
chcp 65001 >nul
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js（LTS）がインストールされていません。
  echo https://nodejs.org/ からインストールしてください。
  pause
  exit /b 1
)
if not exist node_modules (
  echo 初回セットアップ: npm install を実行します。
  call npm install --no-audit --no-fund
  if errorlevel 1 (
    echo npm install に失敗しました。
    pause
    exit /b 1
  )
)
echo インストーラーを生成します: npm run dist
call npm run dist
if errorlevel 1 (
  echo ビルドに失敗しました。
  pause
  exit /b 1
)
echo.
echo 完了: dist\Setup_AA_SCP_Realtime_Converter_1.0.0.exe
pause
