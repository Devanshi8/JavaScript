// In object destructuring order doesn't matter but the name does matter

// --------------------------
const student = { name: "John", position: "First", rollno: 27 };
const { name, rollno, position } = student;
console.log(name);
console.log(position);
console.log(rollno);
