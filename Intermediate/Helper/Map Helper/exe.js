// 1. Create array with random numbers.
// 2. Map over each item in that array, & multiply each item by 10

let numbers = [2, 5, 8, 4, 9];
function myFunction(num) {
  return num * 10;
}
let product = numbers.map(myFunction);
console.log(product);
