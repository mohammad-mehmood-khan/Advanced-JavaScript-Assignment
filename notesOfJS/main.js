//nested function scope
//lexical scoping

const a = 12;
function outer() {
  const b = 23;
  function inner() {
    const c = 34;
    console.log(a, b, c);
  }
  inner();
}

//outer();

//CLOSURES  can be understood
function createCounter() {
  let count = 0;

  return function () {
    count++;
    console.log(count);
  };
}

const counter = createCounter();

// counter();
// counter();
// counter();

//function currying  uses comcept of closures

function add(num) {
  return function (num2) {
    return num + num2;
  };
}

const total = add(12);

// console.log(total(23));
// console.log(total(33));

//this keyword in js   implicit explicit new default binding
//implicit

// const person = {
//   name: "mehmood",
//   sayname: function () {
//     console.log(`my name in ${this.name}`);
//   },
// };

//person.sayname()

function sayName() {
  // console.log(`my name in ${this.name}`);
}

//sayName.call(person)

function personal(name) {
  this.name = name;
}

const p1 = new personal("mehmood");
const p2 = new personal("khan");

//console.log(p1.name);

// call() function
function person(fNmae, lname) {
  this.fNmae = fNmae;
  this.lname;
}
function SuperHero(fName, lname) {
  person.call(this, fName, lname);
}

//class

class prson {
  constructor(fName, lname) {
    this.firstName = fName;
    this.lastname = lname;
  }
  sayMyname() {
    return this.firstName + " " + this.lastname;
  }
}

const per1 = new prson("bruce", "wayne");
console.log(per1.sayMyname());

class superHer extends prson {
  constructor(fName, lname) {
    super(fName, lname);
    this.isSuperHer = true;
  }

  fightCrime() {
    return "fighting crime";
  }
}

const superman = new superHer("clark", "kent");

console.log(superman.sayMyname());
console.log(superman.fightCrime());

// iterables and iterators

// for (let i  = 0; i  < array.length; i++) {
//     const element = array[i];
// }

let arr = [1, 2, 3, 4, 5, 6];
for (const element of arr) {
  //   console.log(element);
}

//
const map = new Map();
map.set("minions", 1);
map.set("eat", 2);
map.set("bananas", 3);

let value = map.values();
//console.log(value);
//console.log(map);

//   FOR OF LOOP
for (const [key, value] of map) {
  //console.log(key, ' = ' ,value);
}

// FOR IN LOOP

const anything = {
  mehmood: "khan",
  mehboob: "khan",
  ahmed: "khan",
};

for (const key in anything) {
  // console.log(`${key}:${anything[key]}`);
}

// USING FOR IN FOR ARRAYS

const array = ["java", "c++", "python"];

for (const key in array) {
  //console.log(array[key]);
}

//  FOR EACH loop

const coding = ["java", "c++", "python", "ruby"];
// coding.forEach(function(lang){
//      console.log(lang);
// });

coding.forEach((value) => {
  // console.log(value);
});

const ar = [
  {
    lang: "javascript",
    langFile: ".js",
  },
  {
    lang: "java",
    langFile: ".java",
  },
  {
    lang: "python",
    langFile: ".py",
  },
];

ar.forEach((item) => {
  //console.log(item.langFile);
});

// FILTER IN JS

const myNums = [1, 2, 3, 4, 5, 6, 7, 8, 9];

const filterOp = myNums.filter((num) => {
  return num <= 6;
});

//console.log(filterOp);

// PRACTICE FILTER

const books = [
  {
    title: "Book One",
    genre: "Fiction",
    publish: 1981,
    edition: 2004,
  },
  {
    title: "Book Two",
    genre: "Non-Fiction",
    publish: 1992,
    edition: 2008,
  },
  {
    title: "Book Three",
    genre: "History",
    publish: 1999,
    edition: 2007,
  },
  {
    title: "Book Four",
    genre: "Non-Fiction",
    publish: 1989,
    edition: 2010,
  },
  {
    title: "Book Five",
    genre: "Science",
    publish: 2009,
    edition: 2014,
  },
  {
    title: "Book Six",
    genre: "Fiction",
    publish: 1987,
    edition: 2010,
  },
  {
    title: "Book Seven",
    genre: "History",
    publish: 1986,
    edition: 1996,
  },
  {
    title: "Book Eight",
    genre: "Science",
    publish: 2011,
    edition: 2016,
  },
  {
    title: "Book Nine",
    genre: "Non-Fiction",
    publish: 1981,
    edition: 1989,
  },
];

//const userbooks = books.filter((bk) => bk.genre === "History")
const userbooks = books.filter(
  (bk) => bk.publish >= 1990 && bk.genre === "History",
);
//console.log(userbooks)

//     MAP FUNCTION

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
//const newnumber=numbers.map((num)=> num+10 );
//console.log(newnumber);
//const newnumber = numbers.map((num) => num*10).map(  ).filter();

//   REDUCE FUNCTION IN JS

const numb = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
numb.reduce();




// lets make our own generators

function normfunction(){
 console.log('hello');
 console.log('helooww'); 
}
function* generatorFunction(){
  yield 'hello'
  yield 'world '
}