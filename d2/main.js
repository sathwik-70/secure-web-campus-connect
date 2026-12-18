    // setTimeout(() =>{
    //     console.log("clothes are ready23");
    // },3000)
    //     setTimeout(() =>{
    //     console.log("clothes are ready1");
    // },1000)
    //     setTimeout(() =>{
    //     console.log("clothes are ready2");
    // },2000)




const http = require('http');
const hostname = '127.0.0.1';
const port = 5000;

const server = http.createServer((req,res)=>{
    res.statusCode = 200
    res.setHeader('Content-Type', 'text/plain');
    res.end('hello world \n')
});

server.listen(port,hostname, ()=>{
    console.log(`server running at http://${hostname}:${port}/`)
});

// console.log(`patil`);

// import {add}  from './math.js'
// let  math = add(2,3);
// console.log(math);
