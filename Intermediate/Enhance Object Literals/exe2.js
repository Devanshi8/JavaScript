// ES5 code
// var lib = {
//   sum: function (a, b) {
//     return a + b;
//   },
//   mult: function (a, b) {
//     return a * b;
//   },
// };
// console.log(lib.sum(2, 3)); // 5
// console.log(lib.mult(2, 3)); // 6
// -------------------------------
//************Solution**************
// -------------------------------
//ES6

// var lib = {
//   sum(a, b) {
//     return a + b;
//   },
//   mult(a, b) {
//     return a * b;
//   },
// };
// console.log(lib.sum(2, 3)); // 5
// console.log(lib.mult(2, 3)); // 6

//ES6 Arrow Function

var lib = {
  sum: (a, b) => a + b,

  mult: (a, b) => a * b,
};
console.log(lib.sum(2, 3)); // 5
console.log(lib.mult(2, 3)); // 6
