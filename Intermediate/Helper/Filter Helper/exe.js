// 1. Iterate over the ages array
// 2. Print only adults, those whose age is greater then 18

const ages = [32, 33, 16, 40];
//************ SOLUTION *************
//console.log(ages.filter((age) => age > 18));
//another way
function checkAdults(age) {
  return age >= 18;
}
const res = ages.filter(checkAdults);
console.log(res);

//--------------------------------------------------------------

// ********************* Exercise-2 **********************
// 1. Iterate Over "words" array
// 2. Print only those words which length is greater then 6

const words = [
  "spray",
  "limit",
  "elite",
  "exuberant",
  "destruction",
  "present",
];
// //method 1
// function wrdlen(word) {
//   return word.length > 6;
// }
// const result = words.filter(wrdlen);
// console.log(result);

//method 2
const result = words.filter((word) => word.length > 6);
console.log(result);
