// Arrow functions, also known as fat arrow functions, are a concise and shorter way to define functions in JavaScript.
// They were introduced in ECMAScript 6 (ES6) and provide a more compact syntax compared to traditional function expressions.

//Traditional way
// function greet(username) {
//   return `Hello, ${username}`;
// }
// console.log(greet("Good Morning!"));

//******************************************************
//------------Arrow Function-----------
greet = (username) => {
  //if 1 parameter then no need to write()
  return `Hello, ${username}`;
};
console.log(greet("GM"));

//if >= 2 parameter then u need to write code shown as below
greet = (username, u2) => {
  return `Hello, ${username} ${u2}`;
};
console.log(greet("G", "M"));

//if there function dont take any parameter then () is compulsary
greet = () => {
  return `Hello!`;
};
console.log(greet());

//******************************************************
//if function have single line og code no need to write return keyword & {}
greet = (uname) => `Hello! Without return and {}`;
console.log(greet());

//******************************************************
//------------ Function Expression ----------------
//variable = adding function inside variable
const great = () => `Hello! Function Expression`;
console.log(great());

//******************************************************
//------------ Function Examples ----------------
//Traditional
function double(num) {
  return num * 2;
}
console.log(double(2));
//Using Arrow Function
const dot = (num) => num * 2;
console.log(`Using Arrow Function : ${dot(10)}`);
