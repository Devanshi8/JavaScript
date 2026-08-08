// The find() method is another built-in array helper in JavaScript that allows you to find
// the first element in an array that matches a specific condition.
// It returns the value of the first element that satisfies the given testing function,
// or undefined if no element is found.

// ************* Example - 1 **************
const peoples = [
  { name: "huxn", age: 17 },
  { name: "john", age: 18 },
  { name: "alex", age: 20 },
  { name: "jimmy", age: 30 },
  { name: "alex", age: 30 },
];
const res = peoples.find((person) => person.name === "alex");
console.log(res);
// const filterRes = peoples.filter((person) => person.name === "alex");
// console.log(filterRes);

// ---------------------------------------
// ************** Example - 2 ***************
const posts = [
  { id: 1, content: "Good Post" },
  { id: 2, content: "Funny Post" },
  { id: 3, content: "Sad Post" },
  { id: 4, content: "Good Post" },
];
const postRes = posts.filter((post) => post.content === "Good Post");
console.log(postRes);
