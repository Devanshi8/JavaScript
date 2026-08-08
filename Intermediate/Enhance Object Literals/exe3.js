// function getPersionES5(name, age, height) {
//   return {
//     name: name,
//     age: age,
//     height: height,
//   };
// }

// getPersionES5("Zachary", 23, 195);
// Expected output: { name: 'Zachary', age: 23, height: 195 }
// -------------------------------
//************Solution**************
// -------------------------------
//ES6
function getPersionES6(name, age, height) {
  return { name, age, height };
}

const result = getPersionES6("Zachary", 23, 195);
console.log(result);
