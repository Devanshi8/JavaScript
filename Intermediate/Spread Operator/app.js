// The spread operator is a new addition to the set of operators in JavaScript ES6.
// It takes in an iterable (e.g an array) and expands it into individual elements.
// The spread operator is commonly used to make shallow copies of JS objects.
// Using this operator makes the code concise and enhances its readability.

// ------------------------------------
// SPREAD IN A FUNCTION CALL

function giveMe4(a, b, c, d) {
  console.log("a", a);
  console.log("b", b);
  console.log("c", c);
  console.log("d", d);
}

//giveMe4(1, 2, 3, 4);
const colors = ["red", "green", "blue", "teal"];
giveMe4(colors); // Normal without spred op
console.log(`******** Spread Op *******`);
giveMe4(...colors); //Spread Operator

// let string = "Web Programming"; //   O/P:a W b e c b d
// giveMe4(...string); // Spread each element in "string"

// ------------------------------------
// SPREAD IN ARRAY
const strNum = ["one", "two", "three"];
const morestrNum = ["four", "five", "six"];
const concat = [...strNum, ...morestrNum];
console.log(concat);

//*******Example 2 ********
let peoples = ["alice", "alex", "jordan"];
const allpeps = ["kumar", ...peoples, "john"];
console.log(allpeps);
///////////////////////////////////////
// let mx = Math.max(2, 4, 6, 7, 8, 1, 5, 10);
// let mn = Math.min(2, 4, 6, 7, 8, 1, 5, 10);
// console.log(mx);
// console.log(mn);

// const nums = [56, 24, 12, 55, 11, 10];
// console.log(Math.max(nums)); //NaN
// console.log(Math.max(...nums)); // Spreading Each Element into individual arguments
///////////////////////////////////////

// ------------------------------------
// SPREAD WITH OBJECT
const obj1 = { x: 1, y: 2 };
const obj2 = { z: 3 };
const obj3 = { obj1, obj2 }; //O/P : obj1,obj2
const obj3s = { ...obj1, ...obj2 }; // O/P : x: 1, y: 2 z: 3
console.log(obj3s);
//******Example 2 ************
let person = {
  name: "John",
  age: 27,
  gender: "male",
};
const clone = { ...person, work: "programmer", location: "Canada" };
console.log(clone); //{name: 'John', age: 27, gender: 'male', work: 'programmer',location: 'Canada'}
console.log(person); //{name: 'John', age: 27, gender: 'male'}
