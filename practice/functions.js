const anyobj={
    Username:"mehmood",
    Password:"password@123"
}


function passAny(anything){
  console.log(`the name is ${anything.Username} and the password is ${anything.Password}`);
}


//passAny(anyobj)


//now passing arrays
const newArray=[200,400,100,600]

function returnSecondValue(getAnyArray){
   return getAnyArray[1] 
}

//console.log(returnSecondValue(newArray))




/// new lecture SCOPES
//// new lecture 

function one(){
    const username = "mehmood"
    function two(){
        const website ="youtube"
       // console.log(username);
    }
   //console.log(website); 
   //two()
}

one()

////arrow function and this keyword
const addTwo=(num1,num2) => num1+num2;

//console.log(addTwo(1,2))


//IIFE  function 
(function meh(name){
    console.log(`mehmood ${name}`);
})(`khansahab`);

//unnamed iife
((NAME)=>{
    console.log(`DB CONNECTED TWO ${NAME}`);
})(`mehmod`);