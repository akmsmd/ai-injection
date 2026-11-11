const http=require("http");http.createServer((q,r)=>{r.writeHead(200,{"content-type":"text/plain"});r.end("ok")}).listen(process.env.PORT||3000);
