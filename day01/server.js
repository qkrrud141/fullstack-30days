const http = require("node:http");

const server = http.createServer((req, res) => {
  console.log(req.method, req.url);

  if (req.method === "GET" && req.url === "/") {
    res.statusCode = 200;
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.end("<h1>내 첫 서버</h1><p>환영해!</p>");

  } else if (req.method === "GET" && req.url === "/api/time") {
    res.statusCode = 200;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(JSON.stringify({ now: new Date().toISOString() }));

  } else if (req.method === "GET" && req.url === "/api/hello") {
    res.statusCode = 200;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(JSON.stringify({ message: "안녕, 본인이름!" }));


  } else if (req.method === "POST" && req.url === "/api/echo") {
    let body = "";

    req.on("data", (chunk) => {
      body += chunk;
    });

    req.on("end", () => {
      try {
        const data = JSON.parse(body);
        res.statusCode = 200;
        res.setHeader("Content-Type", "application/json; charset=utf-8");
        res.end(JSON.stringify({ received: data }));
      } catch (err) {
        res.statusCode = 400;
        res.setHeader("Content-Type", "application/json; charset=utf-8");
        res.end(JSON.stringify({ error: "JSON 형식이 잘못됐어" }));
      }
    });
  }else if (req.method === "GET" && req.url === "/login") {
    res.statusCode = 200;
    res.setHeader("Set-Cookie", "user=gildong; HttpOnly; Path=/");
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(JSON.stringify({message: "로그인 완료!"}));

   }else if (req.method === "GET" && req.url === "/me") {
     const cookie = req.headers.cookie;

    if (cookie && cookie.includes("user=")) {
        const user = cookie.split("user=")[1].split(";")[0];
        res.statusCode = 200;
        res.setHeader("Content-Type", "application/json; charset=utf-8");
        res.end(JSON.stringify({message: `안녕 ${user}!`}));
    } else {
        res.statusCode = 401;
        res.setHeader("Content-Type", "application/json; charset=utf-8");
        res.end(JSON.stringify({error: "로그인이 필요해"}));
    }
   } else if (req.method === "GET" && req.url === "/logout"){
    res.statusCode = 200;
    res.setHeader("Set-Cookie", "user=; Max-Age=0; path=/");
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(JSON.stringify({message: "로그아웃 완료!"}));

  } else {
    res.statusCode = 404;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(JSON.stringify({ error: "Not Found" }));}
});

server.listen(3000, () => {
  console.log("서버 실행 중: http://localhost:3000");
});