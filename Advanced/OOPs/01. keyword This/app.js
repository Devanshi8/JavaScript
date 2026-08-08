// Using "this" as a global scope

// console.log(window);
//Here, this is outside anything so it refers to window
// console.log(this); //window
// console.log(this === window); // true

// window.firstName = "HuXn";
// this.lastName = "Webdev";
// console.log(window); // add variable to window obj/dom

// ------------------------------------------------------
// In a Function

// function printThis() {
//   return this; //refers to window obj
// }
// const res = printThis();
// console.log(res);

// -----------------------------------------------------
//In an Object

// const obj = {
//   firstName: "HuXn",
//   lastName: "WebDev",
//   fullName: function () {
//     // return this; // "owner" obj
//     return `${this.firstName} ${this.lastName}`;
//   },
// };
// const res = obj.fullName();
// console.log(res);

// -----------------------------------------------------
//In an Arrow Function

//if u creating function by Arrow => syntax this keyword will be refering to window obj
const obj = {
  firstName: "HuXn",
  lastName: "WebDev",
  fullName: () => {
    // return this; // window
    //search for the firstName & lastName in window obj thats y its show u undefined
    return `${this.firstName} ${this.lastName}`; //undefined undefined
  },
};
const res = obj.fullName();
console.log(res);
