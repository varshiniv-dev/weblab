const http = require("http");
const fs = require("fs");
const crypto = require("crypto");

const server = http.createServer((req, res) => {
    if (req.method === "GET" && req.url === "/") {
        fs.readFile("index.html", (err, data) => {
            if (err) {
                res.writeHead(500);
                return res.end("index.html not found");
            }
            res.writeHead(200, { "Content-Type": "text/html" });
            res.end(data);
        });
    } else if (req.method === "POST" && req.url === "/hash") {
        let body = "";
        req.on("data", chunk => body += chunk);
        req.on("end", () => {
            try {
                const input = JSON.parse(body);
                const hash = crypto.createHash("sha256")
                    .update(input.message || "", "utf8")
                    .digest("hex");
                res.writeHead(200, { "Content-Type": "application/json" });
                res.end(JSON.stringify({ hash }));
            } catch (error) {
                res.writeHead(400, { "Content-Type": "application/json" });
                res.end(JSON.stringify({ error: "Invalid input" }));
            }
        });
    } else {
        res.writeHead(404, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "Not found" }));
    }
});

server.listen(3001, () => {
    console.log("Server running at http://localhost:3001");
});
