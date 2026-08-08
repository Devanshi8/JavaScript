//*************Example - 1**************
const num = { x: 100, y: 200 };
// const { x, y } = num; //100 200
const { x: new1, y: new2 } = num;
// console.log(x); //Error
// console.log(y); //Error
console.log(new1); //100
console.log(new2); //200
//*************Example - 2**************
//Object destructuring and rest operator
let { a, b, ...rest } = { a: 100, b: 200, c: 300, d: 400, e: 500 };
console.log(a, b);
console.log(rest);
