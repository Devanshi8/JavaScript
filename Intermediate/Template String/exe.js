// 1. Store this in template string ~
// The quick
// brown fox
// jumps over
// the lazy dog

// 2. Create two variables (firstName, lastName)
// 3. Use that variables in template string.
//--------------------------------------
//1.

const str = `The quick
brown fox
jumps over
the lazy dog`;
console.log(str);
//or
console.log(`The quick
brown fox
jumps over
the lazy dog`);
//-------------------------------------
//2. & 3.
var firstName = "Web";
var lastName = "Programming";

console.log(`${firstName} ${lastName}`);
