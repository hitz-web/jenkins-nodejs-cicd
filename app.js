const http = require("http");

function getResponse(path) {
    if (path === "/health") {
        return {
            status: 200,
            body: {
                status: "OK",
                message: "Application is healthy"
            }
        };
    }

    return {
        status: 200,
        body: {
            message: "Hello! Jenkins CI/CD Pipeline is working!",
            project: "Node.js CI/CD Demo"
        }
    };
}

const server = http.createServer((req, res) => {
    const result = getResponse(req.url);

    res.writeHead(result.status, {
        "Content-Type": "application/json"
    });

    res.end(JSON.stringify(result.body));
});

const PORT = process.env.PORT || 3000;

if (require.main === module) {
    server.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}

module.exports = { getResponse };
