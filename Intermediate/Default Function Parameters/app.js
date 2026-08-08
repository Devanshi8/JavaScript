// Default function parameters, introduced in ECMAScript 6 (ES6), allow you to assign default values to function parameters.
// When a function is called, and an argument is not provided for a parameter, the default value will be used instead.
// This feature makes it easier to handle cases where arguments might be missing or undefined.
function countTo5(count = false) {
  // if no default value it display undefined
  if (count === true) {
    for (let i = 1; i <= 5; i++) {
      console.log(`Count : ${i}`);
    }
  }
}
countTo5(true);
//document.writeln(countTo5());
//---------------EX -2------------------
function ratings(rate = 0) {
  //default value 0
  if (rate === 5) {
    console.log(`High Rathing :)`);
  } else if (rate === 0) {
    console.log(`Low Rating :(`);
  }
}
ratings(5);
