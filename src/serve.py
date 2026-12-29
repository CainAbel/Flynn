"""Preview the same extensionless project URL as Cloudflare Pages."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit

PUBLIC = Path(__file__).resolve().parent.parent / 'public'


class PagesHandler(SimpleHTTPRequestHandler):
    def translate_path(self, path):
        if urlsplit(path).path == '/explore':
            return str(PUBLIC / 'explore.html')
        return super().translate_path(path)


if __name__ == '__main__':
    handler = partial(PagesHandler, directory=str(PUBLIC))
    with ThreadingHTTPServer(('127.0.0.1', 8080), handler) as server:
        print('http://127.0.0.1:8080/')
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass
