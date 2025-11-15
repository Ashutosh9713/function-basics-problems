//All the easy function and basics javascript problesms
// p-------------------------------------------------------
//  write a fucntion say hello and print hello world
// function sayHello(){
//     console.log("hello world");
// };
// sayHello();

// 2 create a function which takes two numbers as parameters and returns their sum
// function sum(a,b){
//     return a+b;
// };
// console.log(sum(3,5));

// 3 Write a function with a default parameter name = "Guest" that prints "Hello, [name]!"
// function greet(name="Guest "){
//     console.log(`hello ${name}`);
// }
// greet();
// greet("Alice");

// 4 Use rest parameters to create a fnction that adds unlimitedt numbers
// function addNumbers(...numbers){
//     let totalsum =  numbers.reduce((acc,value)=>{
//          return acc = acc+value;  
//     },0)
//     console.log(totalsum);
// };
// addNumbers(1,2,54,23,3,4,5);


// 5 reate an IIFE that print "i run instatly"    ()()
// (()=>{
//     console.log("i run instatly");
// })();
// 

// 6 make a nested guntion where the inner one print variable from the outer one
// function parent(){
//     let variable = "i am variable of parents";
//     function child(){
//         console.log(variable);
//     }
//     child();
// }
// parent();
// this is also called closure = where inner function uses the variable of paremts fnction

// 7 Create an array of 5 fruits Add ome at the end and remove one from the beggining

// let fruits = ["apple","banana", "mago","grapes","orange"];
// fruits.push("lastFruit");
// fruits.shift();
// console.log(fruits);

// 8 use a for loop to printe all element of an array

// let array  = ["one","two","three","four","five"];
// for(let i = 0 ; i<array.length ; i++){
//     console.log(array[i])
// }

// 9 create an object `person` with properties `name` and `age` and city and print each keys values

// let person = {
//     username:"ashu",
//     age:22,
//     city:"delhi",
// }
// for(let keys in person){
//      console.log(`all the keys are${keys} and there values are ${person[keys]}`);

// }

// 10 use seTimeout() to log times up after 3 secondsd

// setTimeout(()=>{
//     console.log("times up");
// },3000);

// ----------------------------------------------------------
// -----------------------------------------------------------

// Level -2 problems
// 1 create a pure function that always return the same output for the given input  adn one impure function using a gobal variable

// -----------------
// function pureFunction(x,y){
//     return x+y;
// }
// console.log(pureFunction(2,3)); // always return 5 for these inputs
// let z = 10;
// function impurefunction(x){
//     z++
//     return x+z;
// }
// console.log(impurefunction(5)); // return 15 but if z changes it will return different output
// console.log(impurefunction(5)); // return 15 but if z changes it will return different output
// console.log(impurefunction(5)); // return 15 but if z changes it will return different output

// ---------------------
// 2 - write a funcion that uses object destructuring  inside parameters to extract the print name and age;

// // function printDetails({age,username}){
//     // console.log(`name is ${username} and age is ${age}`);

// function printDetails(obj){
//     console.log(`name is ${obj.username} and age is ${obj.age}`);
// }
// printDetails({
//     username:"ashu",
//     age:22,
//     city:"delhi",
// })

// this keyword   this is the keyword that changes based on the context of the function call;

// 3 - demostrate the fifference between nromal function and the arrow functon with this keyword
// function normalfunction(){
//     console.log(this)
// }
// normalfunction()

console.log("running");

// let obj = {
//     username: "ashu",
//     age:23,
//     // obj ke under normal function me this ki value obj hi hoti hai
//     method: function(){
//         // console.log(this);
//         // method ke under function bnana pda to arrow function banana pdega kyuki normal function method ke under this ki value ko window obect bna dega
//        let innerfn =  ()=>{
//             console.log(this)
//         }
//         innerfn();
        
//     },
//     // obj ke under arrow function me this ki value global object(window oject) hota hai browser me;
//     // arrow function apna this ki value ko parents se leta hai

//     // method2: ()=>{
//     //     console.log(this);
//     // }
// }
// obj.method()

// let numbers = [3,2,7,4,8,4];
//Question -  use a map function to create a new array that conyaines the squares of all numbers from the original array
// let squares = numbers.map((num)=>{
//     return num*num;
// })
// console.log(squares);

// question - use filter function to create only even numbers in array

// let evennums = numbers.filter((num)=>{
//     return num%2===0;
// })
// console.log(evennums);

// question - use refuce to find the total salery of the employees from the array of objects
// let employees = [
//     {name:"ashu", salery:5000},
//     {name:"rahul", salery:6000},
//     {name:"sachin", salery:7000},
// ];
// let totalsalery = employees.reduce((acc,employees)=>{
//         return acc+=employees.salery;
// },0);
// console.log(totalsalery)

// quetion - use some and every to check if the array contains any negative numbers and if all numbers are positive
let nums =[2,3,4,5,-6,7,-8];
let haspostive = nums.some((num)=>{
    return num<0;
})
console.log(haspostive)
// some and nums gives th etrue or false means boolean value 
// some - returns true if any one of element satisfies the condition
// every - returns true if all the elements satisfies the condition