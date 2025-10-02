@echo off
echo ========================================
echo   Cilindro 3D Parallax - Servidor Local
echo ========================================
echo.
echo Iniciando servidor en puerto 8000...
echo.
echo Cuando veas "Serving HTTP", abre tu navegador en:
echo.
echo     http://localhost:8000
echo.
echo Para detener el servidor: Presiona Ctrl+C
echo ========================================
echo.

python -m http.server 8000

pause
