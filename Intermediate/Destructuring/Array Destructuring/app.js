// --- DESTRUCTURING ---
// Destructuring allows us to "unpack" values from data-structures (Arrays, objects)
// into separate distinct variables.

//************ Example 1************
// Basic variable assignment
// const foo = ["one", "two", "three"];
// // const one = foo[0];
// // console.log(one);
// //Destructiong
// const [one, two, three] = foo;
// console.log(one); //one
// console.log(two); //two
// console.log(three); //three

//-----------------------------------
//************ Example 2************
//-----------------------------------
// const foo = ["one", "two"];
// const [red, yellow, green, blue] = foo;
// console.log(red); //one
// console.log(yellow); //two
// console.log(blue); //undefined for green as well

//-----------------------------------
//************ Example 3************
//-----------------------------------
// DEFAULT VALUES
// let a, b;
// [a = 5, b = 8] = ["one", "two"];
// console.log(b);

//-----------------------------------
//************ Example 4************
//-----------------------------------
// Parsing an array returned from a function
// function f() {
//   return [1, 2];
// }
// let a, b;
// [a, b] = f();
// console.log(a);
// console.log(b);

//-----------------------------------
//************ Example 5************
//-----------------------------------
// Ignoring some returned values
// function f() {
//   return [1, 2, 3];
// }
// //let a, b;
// const [a, , b] = f();
// console.log(a);
// console.log(b);

//-----------------------------------
//************ Example 6************
//-----------------------------------
// Assigning the rest of an array to a variable
const [a, ...b] = ["one", "two", "three", true, 12, ["one"]];
console.log(b);
console.log(a);
