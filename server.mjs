import { createServer } from "node:http";
import { readFile } from "node:fs";

const files = {
  "index.html": "text/html",
  "editor.html": "text/html",
  "styles.css": "text/css",
  "editor.js": "text/javascript"
};

createServer((request, response) => {
  const name = request.url === "/" ? "index.html" : request.url.slice(1);
  if (!Object.hasOwn(files, name)) {
    response.writeHead(404).end();
    return;
  }

  readFile(name, (error, data) => {
    if (error) {
      response.writeHead(500).end();
      return;
    }
    response.setHeader("Content-Type", files[name] + "; charset=utf-8");
    response.end(data);
  });
}).listen(3000, "127.0.0.1", () => console.log("http://127.0.0.1:3000"));
