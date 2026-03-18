#!/usr/bin/env python3
"""
Simple HTTP server to run the Kisan Sahayak application.
Run this script and open http://localhost:8000 in your browser.
"""
import http.server
import socketserver
import webbrowser
import os

import socket

def get_free_port(start_port=8000):
    port = start_port
    while True:
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
            try:
                s.bind(("", port))
                return port
            except OSError:
                port += 1

PORT = get_free_port()

# Change to the directory where this script is located
SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
os.chdir(SCRIPT_DIR)

class Handler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        # Add CORS headers
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        super().end_headers()
    
    def do_OPTIONS(self):
        self.send_response(200)
        self.end_headers()

print(f"""
===============================================
   Kisan Sahayak - Starting Server
===============================================

Server running at: http://localhost:{PORT}

Make sure app.py is running in another terminal:
  python app.py

Then open: http://localhost:{PORT}/index.html

Press Ctrl+C to stop the server
===============================================
""")

webbrowser.open(f'http://localhost:{PORT}/index.html')

with socketserver.TCPServer(("", PORT), Handler) as httpd:
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nServer stopped.")
