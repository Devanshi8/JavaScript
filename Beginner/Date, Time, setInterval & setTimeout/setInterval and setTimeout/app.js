//setInterval()
//-> The setInterval function is used to repeatedly execute a function or a block of code at a specified interval.
//  It takes two arguments: the function or code to be executed and the time interval (in milliseconds) between each execution.

// setInterval(
//   () => console.log("This function will be executed every 2 seconds. "),
//   2000
// );

//------------------------

// setTimeout()
//-> The setTimeout function is used to execute a function or a block of code after a specified delay.
//  It takes two arguments: the function or code to be executed and the time delay (in milliseconds) before the execution.

// setTimeout(function () {
//   console.log("This function will be executed after 3 seconds. ");
// }, 3000);

//------------------------

// clearInterval())
// The setInterval function will continue to execute the specified code at the specified interval until it is stopped using the clearInterval function.
const interValid = setInterval(function () {
  console.log("This function will be executed every 1 seconds. ");
}, 1000);

console.log(interValid);

//Stop interval after 10 seconds

setTimeout(function () {
  clearInterval(interValid);
  console.log("Interval Stopped...!!");
}, 10000);
