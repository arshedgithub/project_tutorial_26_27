const port = 5000;
const http = require("http");

const students = [
    { id: 1, name: "John Doe", age: 20 },
    { id: 2, name: "Jane Smith", age: 22 },
    { id: 3, name: "Alice Johnson", age: 19 },
];

const server = http.createServer((req, res) => {
    // GET https://www.baseurl.com/api/students
    if (req.url === "/api/students" && req.method === "GET") {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify(students));
    }

    // POST https://www.baseurl.com/api/students
    if (req.url === "/api/students" && req.method === "POST") {
        let body = "";
        req.on("data", (chunk) => {
            body += chunk.toString();
        });
        req.on("end", () => {
            const newStudent = JSON.parse(body);
            students.push(newStudent);
            res.writeHead(201, { "Content-Type": "application/json" });
            res.end(JSON.stringify(newStudent));
        });
    }
});

server.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});



// GET      https://www.baseurl.com/api/students?id=1
// DELETE   https://www.baseurl.com/api/students?id=2
// PUT      https://www.baseurl.com/api/students?id=4
// POST     https://www.baseurl.com/api/students  body { ... }
