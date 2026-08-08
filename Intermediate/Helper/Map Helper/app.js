// The map() method creates a new array populated with the results of calling a provided
// function on every element in the calling array.
//-----------------------------------------
//*********Example - 1*************
const numbers = [1, 2, 3, 4, 5];
const double = numbers.map((num) => num * 2);
console.log(double);
console.log(numbers);
//diff between foreach and map is that foreach modified the original data(existing array) while
// map apply on result and modify it(give new array) and return it into another variable
//-----------------------------------------

//-----------------------------------------
//*********Example - 2*************
let peoples = [
  { firstName: "Macom", lastName: "Reynolds" },
  { firstName: "Kaylee", lastName: "Frye" },
  { firstName: "Jayne", lastName: "Cobb" },
];
const results = peoples.map((person) => {
  return [person.firstName, person.lastName];
});
console.log(results);
