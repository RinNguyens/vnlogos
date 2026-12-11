# A static file server that answers with Access-Control-Allow-Origin: *, as vnlogos.com does for its
# logo files (web/public/_headers). For trying figma/ui.html in a browser: see figma/README.md.
# Usage: python3 scripts/cors-serve.py <directory> [port]
import functools, http.server, sys

class Handler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Access-Control-Allow-Origin", "*")
        super().end_headers()

directory = sys.argv[1] if len(sys.argv) > 1 else "."
port = int(sys.argv[2]) if len(sys.argv) > 2 else 4400
http.server.ThreadingHTTPServer(("127.0.0.1", port), functools.partial(Handler, directory=directory)).serve_forever()
