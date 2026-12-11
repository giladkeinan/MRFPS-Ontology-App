@echo off
rem Starts the ontology entities app on a local server and opens the browser.
rem To stop: close this window.
cd /d "%~dp0"
start "" "http://127.0.0.1:8770/"
python -m http.server 8770 --bind 127.0.0.1
