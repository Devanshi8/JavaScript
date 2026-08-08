// 1. Make a clone of "arr, arr2" by using spread operator

// -----------------------------
// spread operator doing the concat job
let arr = [1, 2, 3];
let arr2 = [4, 5];
let concat = [...arr, ...arr2];
console.log(concat); // O/P : (5) [1, 2, 3, 4, 5]
// -----------------------------

// 2. Make a clone of "user" object using spread operator
const user = {
  name: "Jen",
  age: 22,
};
const clone = { ...user };
console.log(clone); // O/P : {name: 'Jen', age: 22}
console.log(user);
