function darkmode(){
    document.body.classList.toggle("dark");
}
let x = []
let forin = []
let forof = []
for (let a =0; a<=100; a++){
        x.push(a);
    }
for (let num in x){
    if(num % 2 == 0){
        forin.push(num)
    }
}
console.log("even numbers using for in loop:",forin)


for(let odd of x){
    if(odd % 2 != 0) forof.push(odd)
}
console.log("odd numbers using for in loop:",forof)


let multiplication=(a,b)=>{
    console.log("Multiplication of",a,"and ",b,"is : ",a*b)
}
multiplication(2,3)
// make an arroow for multiplication


let arr = [1,2,3,4,5]

arr.forEach(function (val) {
  console.log(val);
});

arr.forEach(val => {
  console.log(val);
});



// using the map function ---- 
// arr.map(callbackfunction (value, index, array))

let squares = arr.map(s=> s*s)
console.log(squares)


// filter --- It creates a new array of elements that gives true as a condition.
let even = arr.filter(x => x%2 ==0)
console.log(even)


// reduce ------- It performs some operations and reduces the array to a single value.
// It returns that single value.
const sum = arr.reduce((acc , res ) => acc+res, 0)
console.log(arr)
console.log(sum)


// properties
let demo = "rajesh"
console.log(demo,demo.length)


// To create string by doing substitution of placeholders 
// string text ${expression} string text
const obj =[{item : "book",
    price : 500
}];
let output = `the cost of ${obj[0].item} is ${obj[0].price} rupees`
console.log(output)




// STRING METHODS IN js
// BUILT in functions to manipulate a string 
// ----- str.touppercase     ----- str,tolowercase
// ----- str.trim          --------str.slice


let demo1= "hello123123"
console.log(demo1,demo1.slice(0,4))
console.log(demo1,demo1.slice(4))
console.log(demo1,demo1.slice(-2))
console.log(demo1,demo1.slice(0,4,1))



/////// shift and unshift -----     concat = a.concat(b)
// shift ----- delete from start
// unshift --- add to start -- same as push method

let aa = [222,52,35,36,45,78]
console.log("using push 32", aa.push(32))
console.log(aa)
console.log(aa.pop(222))
console.log(aa)




const fruits = ["Apple", "Banana", "Mango", "Orange"];

// start at index 1, remove 2 items
const removed = fruits.splice(1, 2); // ------- splice--(add, remove, replace) /////////  splice(startindex, delcount, new ele)

console.log(fruits);  // ["Apple", "Orange"] (original array changed)
console.log(removed); // ["Banana", "Mango"] (returns removed items)




// 1. Create an array with 5 companies
let comp = ["Bloom", "apple", "uber", "google", "ibm", "jio"]; 
console.log(comp)
comp.shift() // remove 1st elment
comp.splice(1,1,"ola")
comp.push("amazon")
console.log(comp);



