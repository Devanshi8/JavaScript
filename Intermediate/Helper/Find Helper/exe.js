// -------------------------------
// 1. Iterate over "ages" array
// 2. Print only those ages which is greater then 18
const ages = [3, 10, 18, 20];

function myFunction(age) {
  return age > 18;
}
const res = ages.find(myFunction);
console.log(res);

// ********************* Exercise-2 **********************
// -------------------------------
// BONUS => REFACTOR
let products = [
  { name: "Checkers", category: "Toys" },
  { name: "Harry Potter", category: "Books" },
  { name: "iPhone", category: "Electronics" },
  { name: "Learn PHP", category: "Books" },
];
// let product;

// for (let i = 0; i < products.length; i++) {
//   if (products[i].category === "Books") {
//     product = products[i];
//     break;
//   }
// }
// console.log(product);
// -------------------
//Above code is ES5 convert into ES6 using find method
// -------------------
const result = products.find((product) => product.category === "Books"); //filter then o/p = 2 hp &php
console.log(result);
