// ----------------------------
// 1. Create function name (multiply) with 2 parameters (a, b) which will multiply the parameters value
// 2. Provide 1 as the default value to parameter "b"

function multiply(a, b = 1) {
  return a * b;
}
//console.log(multiply(5));
// expected output: 5
result = multiply(5, 2);
console.log(result); //10

//--------------------------------- Exercise - 2 -----------------------------------
// ---------------------------
// 1. Create a function name (append) it will take 2 parameters (value, array)
// 2. The default value of parameter "array" will be [].
function append(value, array = []) {
  array.push(value);
  return array;
}
const res = append(1); // [1]
const res2 = append(2); //[2] not [1,2]
console.log(res);
console.log(res2);
