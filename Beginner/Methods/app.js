// a method is a function that is associated with an object.
// It allows objects to perform actions or provide functionalities.

//1.
// Defining a method outside the object
// function greet() {
//   return `Hello, My Name is ${person.name} and I am ${person.age} years old.`;
// }

// const person = {
//   name: "John",
//   age: 30,
//   greet,
// };

// console.log(person.greet());

//----------------------------------------------------------------------------------

//2.

const person = {
  name: "David",
  age: 25,
  greet: function () {
    return `Hello, My Name is ${person.name} and I am ${person.age} years old.`;
  },
};

console.log(person.greet());
