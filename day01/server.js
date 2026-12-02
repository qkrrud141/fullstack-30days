const http = require("node:http");

const server = http.createServer((req, res) => {
    console.log(req.method, req.url);
    if (req.method === "GET" && req.url === "/"){
    res.statusCode = 200;
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.end("<h1>안녕,</h1><p> 내 첫서버!</p>");
}   else if (req.method === "GET" && req.url === "/api/time"){
    res.statusCode = 200;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(JSON.stringify({now: new Date().toISOString()}));
}   else if (req.method === "GET" && req.url === "/api/hello"){
    res.statusCode = 200;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(JSON.stringify({message: "안녕,본인이름!"}));
}   else{
    res.statusCode = 404;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(JSON.stringify({error: "Not Found"}));
}
});

server.listen(3000,() => {console.log("서버 실행중: http://localhost:3000");});