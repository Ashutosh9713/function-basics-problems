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
