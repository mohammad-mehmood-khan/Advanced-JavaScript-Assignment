console.log("hello from js.main");

// // variable
// let age=21
// console.log(age)
// //cosatant
// const sum=21;
// console.log(sum)

//Data types
// let number=6.62
// let stinge='string'
// let bool=false
// console.log(number);
// console.log(stinge);
// console.log(bool);

//.// conditional statements in js
// const num = -6;

// if (num === 5) {
//   console.log("number is equal to 5");
// } else if (num < 0) {
//   console.log("number is negative");
// } else {
//   console.log("number is not 5");
// }

//switch statement
// const color = "Green";
// switch (color) {
//   case "Green":
//     console.log("color is Green");
//     break;
//   case "Red":
//     console.log("color is Red");
//     break;
//   case "Blue":
//     console.log("color is Blue");
//     break;
//     default:console.log('not a valid color ')
// }

//looping code
// for(let i=1;i<=5;i++){
//     console.log('number'+i)
// }
//while loop
// let i=1;
// while(i<=5){
// console.log('number'+i)
// i++
// }

// do while loop
// let i=1 ;
// do{
//     console.log('number '+i)
//     i++
// } while(i<=5)
//for of loop
// const array=[1,2,3,4]
// for(const num of array){
//     console.log(num)
// }

//Functions

function greet() {
  console.log("hello");
}

//greet()

function greeting(username) {
  console.log("hello " + username);
}
// greeting('mehmood')
// greeting('khan')
// greeting('mohammad')

// function add(a, b) {
//   return a + b;
// }
// const sum = add(1, 2);
//console.log(sum);

//arrow functions modern way of writing  functions
// const arrowSum = (a, b) => a + b;


// const arsum = (a,b) =>{
//     return a+b
// }


// const sum =(num) => num+5  

// //for printing multiple things together 
// console.table([]); 

// datatypes as objects
//string methods
const line=new String('Hello')
console.log(line);
const line2=new String('world  ')
console.log(line.concat(line2));
const sub=line.substring(0,4)
console.log(sub);