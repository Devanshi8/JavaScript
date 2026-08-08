// The rest parameter syntax allows a function to accept an indefinite number of arguments
// as an array, providing a way to represent variadic functions in JavaScript.

//********Example 1************
function user(x, ...userData) {
  console.log(x);
  console.log(x, userData);
} //Rest Operator o/p : (4) ['John', 19, 'Programming', 'Football']
user("John", 19, "Programming", "Football"); //O/P : John

//********Example 2************
function person(firstName, lastName, ...Hobbies) {
  console.log("FirstName : ", firstName); // FirstName :  John
  console.log("LastName : ", lastName); // LastName :  Smith
  console.log("Hobbies : ", Hobbies); // Hobbies :  (2) ['Programmimg', 'Singing']
}
person("John", "Smith", "Programmimg", "Singing");
