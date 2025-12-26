
// 1
// const fs = require("fs");
const { createServer } = require("http");

// const readableStream = fs.createReadStream("./big.txt", {
//   encoding: "utf8"
  
// });

// readableStream.on("data", (chunk) => {
//   console.log(chunk);
// });


// 2

// const readableStream = fs.createReadStream("./source.txt");
// const writableStream = fs.createWriteStream("./dest.txt");

// readableStream.pipe(writableStream);

// writableStream.on("finish", () => {
//   console.log("File copied using streams");
// });

// readableStream.on("error", console.error);
// writableStream.on("error", console.error);



// 3
// const zlib = require("zlib");
// const { pipeline } = require("stream");

// pipeline(
//   fs.createReadStream("./data.txt"),
//   zlib.createGzip(),
//   fs.createWriteStream("./data.txt.gz"),
//   (err) => {
//     if (err) {
//       console.error("Pipeline failed", err);
//     } else {
//       console.log("File compressed successfully");
//     }
//   }
// );

const fs = require("node:fs")
function readUsers(){
    const data = fs.readFileSync('users.json', 'utf-8');
    return JSON.parse(data);
}
let users = readUsers()
function writeUsers(users){
    fs.writeFileSync("users.json" , JSON.stringify(users , null , 2))
}

const http = require('node:http')
const port = 3000;

// ADD NEW USER
const server = http.createServer((req,res) =>{
const {method , url} = req ;
if(method === 'POST' && url === '/users'){
let body = "";
req.on('data' , (chunk)=>{
    body += chunk.toString()
})
req.on('end' , ()=>{
    const newUser = JSON.parse(body);
    users.push(newUser);
    writeUsers(users)
    res.writeHead(201 , {"Content-Type" : "application/json"});
    res.end(JSON.stringify(newUser));
    console.log("User Added Successfully")
})
}
// GET ALL USERS
else if(method === 'GET' && url === '/users'){
    res.writeHead(201, {"Content-Type" : "application/json"});
    readUsers()
    res.end(JSON.stringify(users))
    console.log(users)
}
// DELETE USER BY ID
else if(method === 'DELETE' && url === '/users'){
    let body = "";
    req.on('data' , (chunk)=>{
    body += chunk.toString()
})
    req.on('end', ()=>{
      const { id } = JSON.parse(body);
      readUsers()
      users = users.filter((user) => user.id !== id);
      writeUsers(users)
      res.writeHead(201, {"Content-Type" : "application/json"});
      res.end(JSON.stringify(users))
      console.log(users)
    })
}
// else if(method === "PATCH" && url === `users/${id}`){
//     let body = "";
//     const  id  = Number(url.split('/')[2])
//     req.on('data' , (chunk)=>{
//         body += chunk.toString();
//     })
//     req.on('end' , ()=>{

//     })
// }

// GET USER WITH ID
else if(method === 'GET' && url.startsWith("/user/")){
    const id = Number(url.split('/')[2]);
    console.log(id)
    let users = readUsers();
    const user = users.find(u => u.id === id)
    if(!user){
      res.writeHead(404, { "Content-Type": "application/json" });
      return res.end(JSON.stringify({ message: "User not found" }));
    }
    res.writeHead(200 , {"Content-Type" : "application/json"})
    res.end(JSON.stringify(user))
    console.log(user)
}
})






server.listen(port , ()=>{
    console.log(`Server is Running http://localhost:${port}`)
})
