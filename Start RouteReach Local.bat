@echo off
title RouteReach Local - Dev Server
set "NODE_DIR=C:\Users\fishk\Documents\New project\.tools\node"
set "PROJECT_DIR=C:\Users\fishk\AppData\Local\Claude\routereach-local"
set "PATH=%NODE_DIR%;%PATH%"

echo.
echo  RouteReach Local
echo  ----------------
echo  Starting dev server...
echo  Once ready, open your browser and go to:
echo.
echo    http://localhost:3000
echo.
echo  Press Ctrl+C to stop the server.
echo.

cd /d "%PROJECT_DIR%"
"%NODE_DIR%\node.exe" "%NODE_DIR%\node_modules\npm\bin\npm-cli.js" run dev
pause
