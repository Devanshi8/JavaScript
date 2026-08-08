// A factory function is a type of function that is used to create and return objects.
// It's a design pattern that provides an alternative way to create objects compared
// to using constructors and the new keyword.

// -------------------------------------------
// let huxn = {
//   firstName: "HuXn",
//   lastName: "Webdev",
//   fullName: function () {
//     console.log(
//       ` My Name is ${this.firstName} ${this.lastName} & I love JavaScript`,
//     );
//   },
// };

// let alex = {
//   firstName: "Alex",
//   lastName: "mead",
//   fullName: function () {
//     console.log(
//       ` My Name is ${this.firstName} ${this.lastName} & I love JavaScript`,
//     );
//   },
// };

// Here we repeat each objects with different names thousands of times and we would have
//  to change all of that values again and agian.

// So, Instead of writting all of that code the JS introduced this design pattern
// called a Factory Function.

// Factory Function is nothing more but it just a function it returns a simple object.

// So once you return some sort of a object from a function that function is known as
// Factory Function.

//---------------------------------------------
function createPerson(firstName, lastName, pl) {
  return {
    firstName: firstName,
    lastName: lastName,
    pl: pl,
    //as per object enhance literals
    // firstName,
    // lastName,
    // pl,
    intro: function () {
      console.log(
        `Hello, My Name is ${this.firstName} ${this.lastName} & I love ${this.pl}`,
      );
    },
  };
}
const john = createPerson("John", "Doe", "Python");
console.log(john); //{firstName: 'John', lastName: 'Doe', pl: 'Python', intro: ƒ}

// console.log(john.intro()); //undefined
john.intro(); //Hello, My Name is John Doe & I love Python

//***New Object***
const huxn = createPerson("HuXn", "WedDev", "Golang");
console.log(huxn); //{firstName: 'HuXn', lastName: 'WedDev', pl: 'Golang', intro: ƒ}
huxn.intro(); //Hello, My Name is HuXn WedDev & I love Golang
