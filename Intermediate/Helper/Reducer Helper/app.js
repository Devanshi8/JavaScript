// The reduce() method applies the reducer function to each element of an array,
// accumulatiing the results into a single value. It is often used to perform
// calculations or aggregations on array elements and simplify the array into
// a single value.

// The "reducer" method executes a reducer function for array element.
// The "reducer" method returns a single value: the function's accumulated result.
// The "reducer" method does not execute the function for empty array elements.
// The "reducer" method does not change the original array.

// array.reducer(function(total, currentValue, currentIndex, arr), initialValue)
// ---------------------------------------
// ************** Example - 1 ***************
const numbers = [1, 2, 3, 4, 5];
const sum = numbers.reduce((p, c) => {
  console.log(`Previous : ${p}`);
  console.log(`Current : ${c}`);
  return p + c;
}, 0);
console.log(sum);

// ---------------------------------------
// ************** Example - 2 ***************
const peoples = [
  {
    name: "HuXn WebDev",
    age: 19,
  },
  {
    name: "Alex Mead",
    age: 29,
  },
  {
    name: "Brain Griffin",
    age: 40,
  },
];
//Using Ternary operator
const oldestAge = peoples.reduce((p, c) => (c.age > p ? c.age : p), 0);
console.log(oldestAge);

// ---------------------------------------
// ************** Example - 3 ***************
const words = [
  "apple",
  "banana",
  "orange",
  "banana",
  "apple",
  "orange",
  "apple",
  "grape",
];
const wordFrequency = words.reduce((frequencyMap, word) => {
  frequencyMap[word] = (frequencyMap[word] || 0) + 1;
  return frequencyMap;
}, {});
console.log(wordFrequency);
