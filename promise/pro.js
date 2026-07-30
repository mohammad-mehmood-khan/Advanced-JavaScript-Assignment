const promiseThree = new Promise(function (resolve, reject) {
  setTimeout(function name() {
    resolve({ username: "mehmood", email: "mehmood@gamil.com" });
  }, 1000);
});

promiseThree.then(function (user) {
  console.log(user);
});

const promiseFour = new Promise(function (resolve, reject) {
  setTimeout(function name() {
    let error = false;
    if (!error) {
      resolve({ name: "mehmood", surname: "khan" });
    } else {
      reject("ERROR:something went wrong");
    }
  }, 1000);
});

promiseFour.then().catch(function(error){
    console.log(error);
}).finally();


//async await

// async function getallusers(){
//     const response = await fetch("https://jsonplaceholder.typicode.com/todos/1");
//     const users= await response.json()
//     console.log(users);
// }

// getallusers();
