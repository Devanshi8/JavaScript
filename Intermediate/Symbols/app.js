// Symbol is a unique and immutable primitive data type introduced in ECMAScript 6 (ES6).
// A symbol is often used as an identifier for object properties to avoid potential
// naming conflicts.

// Unlike strings or numbers, symbols are guaranteed to be unique. When you create a
// symbol, it is unique and cannot be recreated or changed. This uniqueness ensures
// that symbols will not collide with other property names, even if they have the
// same string representation.

// -----------------------
const mySymbol = Symbol();
console.log(mySymbol); //Symbol()
console.log(typeof mySymbol); //symbol

// -------------------------

//comparing two symbols
const mySymbol1 = Symbol("name");
const mySymbol2 = Symbol("name");
// console.log(mySymbol === mySymbol2); // false
const obj = {};
obj[mySymbol1] = "Value 1";
obj[mySymbol2] = "Value 2";
console.log(obj);

//************** Example - 2 *****************
const symbol1 = Symbol("name");
const symbol2 = Symbol("name");
const guy = {};
guy.age = 19;
guy["gender"] = "male";
guy["gender"] = "female";
guy[symbol1] = "alex";
guy[symbol1] = "john";
console.log(guy);
