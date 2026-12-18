
// synchronous --- 
// -- lines of code
// --- written will sequently get executed.

import { asyncWrapProviders } from 'node:async_hooks';

// Asynchronous 
// -- It would wait for a particular code to get executed 
// -- It allows to execute next instructions immediately and doesn't block the flow.
// -- better way to write js program
// -- to survive the delay we use the Asynchronous programming



setTimeout()
//-- It decides when a particular function will be executed. The timing will be given by us.
//-- 
function hello(){
        console.log("hello")
    }setTimeout(hello(), 2000)

    setTimeout(() =>{
        console.log("clothes are ready");
    },3000)



// -- callback function
//-----> a function which is passed as an argument to the function
    function sum(a,b){
        console.log(a+b)
    }
    function cal(a,b,sumcallback){
        sumcallback(a,b)
    }
    cal(1,2,sum) // functin (sum) is passed as function
// -- Callback hell (often called the "pyramid of doom") happens in JavaScript
// -- when you nest multiple asynchronous callback functions inside one another


// // Promise()
// -- It is for eventual completion of Task
// -- it has steps (resolve, reject, pending.)
// --  then() & catch() methods used with Promise.
// ===> bulk promises can create promise chain


// Async , AWAIT  --- using these two we make a function to execute or await.
// --- async -- always returns a promise.
// --- await --- pauses the executions of its surroundnigs async function  until the promise is settled.
// -- IT makes async easy to use.




// status code  --- we get a status at verification.




// Node js --- server environment for connecting to database.
// opensource and free web framework.
// ------- it uses chrome's v8 engine to run code.

// format of data -- .json format

// npm - node package manager 
// ------ the  core modules are inbuilt
// ------ (filesystem, console, http.........)


// npm init -- initialise
// --- Therre are different packages and modules in node js
// -- they are managed by package.json File

// npm i filename
// -- node modules folder is created. -- 
// -- package-Lock.json is created.
// -- package.json will have the dependencies information. 



// API -- steps involved in basic api
// --- make the server 
// -- create header and api body
// -- create an api with static data/database

"api" // provides 
- security
- monitoring ("proper request processed")


// Nodemon package 
// -- used to verify continuous changes.
// -- since everytime we change the code it results accordingly.
// -- to install we use -- npm i nodemon -g  /// -g --> globally

// common JS and ES modules
// -- Two popular module systems.

// es modules                                                 |      common js
//                                                            |
// 1. dependency resolution                                   |
// - removes unused code,bundles,modules and                  |  - They are loaded at runtime
//    resolves circular dependencies(static analysis)         | 
// 2. code sharing                                            |
// - selecting exports in imports                             |  - only supports importing entire modules including all internal states
// 3. Browser support                                         |
//  - native supports all browsers                            | - default module system for many server side JavaScript frameworks



// fs module
// - makes file handling easy.
// - Through fs we can rename the file- (write, read, delete, append, create, open, close)


// ------ require 
const math = require('/math');
console.log(math.add(2,3));
// math.js
export default function add(a,b){
    return a+b
}

// read inheritance, constructors, prototype.

// super ek keyword rehta he
// -- super keyword is used to call the constructor of its parewnt classes to access the parents properties and methods.
// super(args) || calls parents constructor
// super.parentMethod(args)