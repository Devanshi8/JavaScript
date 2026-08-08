// Create a function  which takes (unlimited) amount of parameters
// and log all off that params to the console.

function variadic(...params) {
  console.log(params);
}
variadic("John", "Smith", 19, 20, ["one"]);
