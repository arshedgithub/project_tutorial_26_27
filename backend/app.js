const port = 5000;
const http = require("http");

const students = [
    { id: 1, name: "John Doe", age: 20 },
    { id: 2, name: "Jane Smith", age: 22 },
    { id: 3, name: "Alice Johnson", age: 19 },
];

const server = http.createServer((req, res) => {
    if (req.url === "/students" && req.method === "GET") {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify(students));
    }
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Hello, this is my first Node application 347879");
});

server.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
