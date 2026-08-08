//Template strings, also known as template literals, are a feature in JavaScript that allows you to create strings with embedded expressions.
// They are denoted by backticks `` instead of single or double quotes.
// Template strings provide a more flexible and concise way to construct strings, especially when they involve variables or expressions.
console.log(`This is 
                 backticks string`);
// document.writeln(`This is some
//      random text.`); //not working

console.log(`${2 + 2}`); //expression

firstName = "JS";
lastName = "WebDev";
console.log(` Full Strings : ${firstName} ${lastName}`); //strings

//Arrays
console.log(`${["one", "two", "three"]}`);

//functions
function info() {
  return `Hello!, I am Functtion info. Thank You!`;
}
console.log(`Reference :  ${info}
***************************
Function call  : ${info()}
***************************`);
