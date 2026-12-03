@echo off
cd /d "%~dp0"
echo.
echo  WYRMSAGA - Visor de diseno
echo  Carpeta: %cd%
echo.
echo  Abriendo http://127.0.0.1:8765/visor.html
echo  Cierra esta ventana para parar el servidor.
echo.
start "" "http://127.0.0.1:8765/visor.html"
python -m http.server 8765
if errorlevel 1 (
  echo Python no disponible, probando py...
  py -m http.server 8765
)
pause
