// REFACTOR -> USE EVERY & SOME HELPERS
let products = [
  { name: "Checkers", category: "Toys" },
  { name: "Harry Potter", category: "Books" },
  { name: "iPhone", category: "Electronics" },
  { name: "Learn PHP", category: "Books" },
];
//--------------------------------------------------
//As per ES5

// let allProductsBooks = true;
// let someProductsBooks = false;

// for (let i = 0; i < products.length; i++) {
//   if (products[i].category != "Books") {
//     allProductsBooks = false;
//   } else {
//     someProductsBooks = true;
//   }
// }
// console.log(allProductsBooks);
// console.log(someProductsBooks);
// ---------------------------

// *********** Solution as per ES6 **********
const resEvery = products.every((product) => product.category === "Books");
console.log(resEvery);
const resSome = products.some((product) => product.category === "Books");
console.log(resSome);
