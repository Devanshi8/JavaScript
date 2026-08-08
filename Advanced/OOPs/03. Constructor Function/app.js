// Constructor functions in JavaScript are regular functions used with the new keyword
// to create and initialize objects with shared properties and methods.
// They act as blueprints for creating multiple instances of objects with the same
// structure and behavior.

// it is convienient to write function name as Capitalize(first letter will be uppercases)
// rest of them will be lower case

//Constructor Function
function CreatePeople(firstName, lastName, pl) {
  this.firstName = firstName;
  this.lastName = lastName;
  this.pl = pl;

  this.info = function () {
    console.log(
      `Hello, My Name is ${this.firstName} ${this.lastName} & I Love ${this.pl}`,
    );
  };
}

// NEW KEYWORD:
// 1. First create empty object {}
// 2. Sets "this" to point to that object
// 3. We can omit the return statement using "new" keyword

// Whenever we are creating the constructor function we are going to write new reserved keyword
// and this new reserved keyword first of all creating an empty object behind the scene and
// then it will sets or it will point to "this" keyword to that object.

const john = new CreatePeople("John", "Doe", "PHP");
const david = new CreatePeople("David", "Malan", "Python");
// console.log(john);//CreatePeople {firstName: 'John', lastName: 'Doe', pl: 'PHP'}
// console.log(david);//CreatePeople {firstName: 'David', lastName: 'Malan', pl: 'Python'}
john.info();
david.info();

// ---------------------- Example-2 -------------------------
function Book(title, author, year) {
  this.title = title;
  this.author = author;
  this.year = year;
  this.getInfo = function () {
    return `${this.title} by ${this.author} (${this.year})`;
  };
}
const book1 = new Book("The subtle of art of  not giving a F*ck", "Mark", 2020);
const book2 = new Book("Atomic Habits", "James Clear", 2022);
// console.log(book1);
// console.log(book2);
const res1 = book1.getInfo();
console.log(res1);
const res2 = book2.getInfo();
console.log(res2);
