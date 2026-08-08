const person = {
  name: "John Doe",
  age: 30,
  gender: "male",
  country: "USA",
};

// Your task is to use object destructuring to extract the name, age, and country properties from the person object.
const { country, age, name } = person;
// After extracting the properties, log each variable's value to the console.
console.log(name);
console.log(age);
console.log(country);
