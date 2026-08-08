// Enhanced object literals, introduced in ECMAScript 6 (ES6), are a set of enhancements to the syntax for defining objects in JavaScript.
// These enhancements make it more convenient and concise to define object properties and methods.

// function user(name, age, work) {
//   return {
//     name: name,
//     age: age,
//     work: work,
//   };
// }
// const huxn = user("Huxn", 19, "Programmer");
// const alex = user("Alex", 18, "Designer");
// console.log(huxn, alex);

//****************************** ********************************** ****************

// //If property and value are same than you can either remove property or value

// function user(name, age, work) {
//   return {
//     name,
//     age,
//     work,
//   };
// }
// const huxn = user("Huxn", 19, "Programmer");
// const alex = user("Alex", 18, "Designer");
// console.log(huxn);
// console.log(alex);
//----------------------------------------------------------------------------------------------
//--------------------Use of METHODS------------------------
//Methods are functions available inside objects only then we can call function a method

//If property and value are same than you can either remove property or value

// function user(name, age, work) {
//   return {
//     name,
//     age,
//     work,
//     intro: function () {
//       console.log(`Hi, My Name is ${name}. My age is ${age}. I am a ${work}.`);
//     },
//   };
// }
// const huxn = user("Huxn", 19, "Programmer");
// const alex = user("Alex", 18, "Designer");
// console.log(huxn.intro());

//--------------------Use Enhanced literal obj------------------------

//If property and value are same than you can either remove property or value

function user(name, age, work) {
  return {
    name,
    age,
    work,
    intro() {
      console.log(`Hi, My Name is ${name}. My age is ${age}. I am a ${work}.`);
    },
    info: () => {
      console.log(
        `Arrow Function, My Name is ${name}. My age is ${age}. I am a ${work}.`
      );
    },
  };
}
const huxn = user("Huxn", 19, "Programmer");
const alex = user("Alex", 18, "Designer");
console.log(huxn.intro());
console.log(alex.info());
