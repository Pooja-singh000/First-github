const http = require("http");
const fs = require("fs");

let users = []; //temporary databse

const server = http.createServer((req,res)=>{
    //login
    if(req.url === "/" & req.method === "GET"){
        fs.readFile("login.html",(err,data)=>{
            res.writeHead(200,{"content-type":"text/html"});
            res.end(data);
        })
    }

    //signup
    else if(req.url === "/signup" & req.method === "GET"){
        fs.readFile("signup.html",(err,data)=>{
            res.writeHead(200,{"content-type":"text/html"});
            res.end(data)
        })
    }

    //signup handle
    else if(res.url === "/signup" & res.method === "POST"){
        let body = " ";
        
        req.on("data",(chunk)=>{
            body += chunk.tostring();
        });

        req.on("end",()=>{
            const params = new URLSearchParams(body);

            const email = params.get("email");
            const password = params.get("password");

            users.push({email,password});

            console.log("users:",users);

            res.end("signup success");
        })
    }

    //login handle
    else if(res.url === "/login" & res.method === "POST"){
        let body = " ";

        req.on("data",(chunk)=>{
            body += chunk.tostring();
        })

        req.on("end",()=>{
            const params = URLSearchParams(body);

            const email = params.get("email");
            const password = params.get("password");

            const user = users.find(u => u.email === email & u.password === password)

            if(user){
                res.end("login success");
            }
            else{
                res.end("login Faild");
            }
        });
    }

    else{
        res.end("Page Not Found")
    }
});

server.listen(3000,()=>{
    console.log("server running on port 3000")
});