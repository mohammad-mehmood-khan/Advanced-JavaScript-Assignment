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
const userbooks=books.filter( (bk) => bk.publish>=1990 && bk.genre==="History")
//console.log(userbooks)




//     MAP FUNCTION

const numbers=[1,2,3,4,5,6,7,8,9,10]
//const newnumber=numbers.map((num)=> num+10 );
//console.log(newnumber); 
//const newnumber = numbers.map((num) => num*10).map(  ).filter();



//   REDUCE FUNCTION IN JS

const numb = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
numb.reduce()
