#!/usr/bin/env python3
import http.server
import socketserver
import os
from urllib.parse import urlparse

class StaticFileHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-cache, no-store, must-revalidate')
        self.send_header('Pragma', 'no-cache')  
        self.send_header('Expires', '0')
        super().end_headers()

    def do_GET(self):
        # Serve index.html for root path
        if self.path == '/':
            self.path = '/index.html'
        return super().do_GET()

# WSGI application for gunicorn compatibility
def application(environ, start_response):
    path = environ.get('PATH_INFO', '/')
    if path == '/':
        path = '/index.html'
    
    # Simple file serving
    try:
        if path.endswith('.html'):
            with open('index.html', 'r') as f:
                content = f.read()
            response_body = content.encode('utf-8')
            status = '200 OK'
            headers = [('Content-Type', 'text/html; charset=utf-8'),
                      ('Content-Length', str(len(response_body)))]
        elif path.endswith('.js'):
            with open('app.js', 'r') as f:
                content = f.read()
            response_body = content.encode('utf-8')
            status = '200 OK'
            headers = [('Content-Type', 'application/javascript'),
                      ('Content-Length', str(len(response_body)))]
        elif path.endswith('.css'):
            with open('styles.css', 'r') as f:
                content = f.read()
            response_body = content.encode('utf-8')
            status = '200 OK'
            headers = [('Content-Type', 'text/css'),
                      ('Content-Length', str(len(response_body)))]
        else:
            with open('index.html', 'r') as f:
                content = f.read()
            response_body = content.encode('utf-8')
            status = '200 OK'
            headers = [('Content-Type', 'text/html; charset=utf-8'),
                      ('Content-Length', str(len(response_body)))]
    except:
        response_body = b'File not found'
        status = '404 Not Found'
        headers = [('Content-Type', 'text/plain'),
                  ('Content-Length', str(len(response_body)))]
    
    start_response(status, headers)
    return [response_body]

# Gunicorn needs this
app = application

if __name__ == '__main__':
    PORT = 5000
    with socketserver.TCPServer(("0.0.0.0", PORT), StaticFileHandler) as httpd:
        print(f"Serving at http://0.0.0.0:{PORT}")
        httpd.serve_forever()