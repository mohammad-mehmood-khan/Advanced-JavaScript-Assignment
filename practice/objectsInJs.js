// what's Symbol
const symb = Symbol("key1");

//object literals
const JsUser = {
  name: "mehmood",
  age: 23,
  status: "unemployed",
};
//we can acess the by 2 mthods first is this
// console.log(JsUser.status);
// // second is this
// console.log(JsUser["age"]);
// console.log(JsUser["status"]);


// making  object as singleton or construtor




//merging two objects
const user={
    firstName:'mohammad',
    city:'indore'
}

const merger=Object.assign({},JsUser,user)
//console.log(merger);
//second method is to use spread {...Jsuser,...user}

const course ={
 coursename="javaScript in hindi",
 courseInstructor="hitesh"
}




//object deconstructo


const {courseInstructor:instruc}=course

console.log(instruc);