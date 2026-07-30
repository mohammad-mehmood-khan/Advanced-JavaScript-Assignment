//setTimeout function
function greet(name) {
  console.log(`my Name is ${name}`);
}
//setTimeout(greet, 2000,'mehmood ');

//clear timeout
///const time = setTimeout(greet, 2000, "mehmood ");
//clearInterval(time)

// set interval
//const clearInterval=setInterval(greet,2000,'mehmood;')

// recursive setimeout
// setTimeout(function run(){
//     console.log('timer');
//     setTimeout(run,100)
// },100)

// callbacks in Js
function greet(name) {
  console.log(`name is : ${name}`);
}

function higherOrder(greetfn) {
  const name = "mehmood";
  greetfn(name);
}

//higherOrder(greet);

//async Callback eg setTimeout is async callback

//PROMISES IN JS

const promise = new Promise((resolve, reject) => {
  const success = Math.random() < 0.5;

  if (success == true) {
    resolve("wow");
  } else {
    reject("oh noo");
  }
});

const onfullfillment = (result) => {
  console.log(result);
  console.log("number is samller than your number");
};

const onrejection = (output) => {
  console.log(output);
  console.log("number is greter than you number");
};

//by writing code this way it was throwing an exception
//learn why and how to handle it
// promise.then(onfullfillment);
// promise.catch(onrejection);
//can also be done as
//promise.then(onfullfillment).catch(onrejection);// will not throw the error now

// async await

async function hello(name) {
  console.log("1");

  const test = setTimeout(() => {
    console.log(name);
  }, 1000);

  console.log("2");

  const result = await test;

  console.log("3");
}

//hello("mehmood");

//event loop in JS
