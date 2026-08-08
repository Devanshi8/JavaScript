// 1. Create a symbol provide a value of "foo"
// 2. Check the type of that symbol.
// 3. Create empty object
// 4. Store symbol as the property to that object.
// 5. Iterate over Symbol.
const sym = Symbol("foo");
console.log(typeof sym);
const obj = {
  firstName: "alex",
  lastName: "mead",
};
obj[sym] = "some value for foo";
console.log(obj);
for (const i in obj) {
  console.log(i);
}
