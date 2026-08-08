// In JavaScript, you can work with dates using the built-in Date object. The Date object allows you to create, manipulate, and format dates and times.

// Creating a Date Object:
// -> You can create a new Date object by calling the Date constructor with or without arguments. If no arguments are provided, it will create a Date object representing the current date and time.

// ------------------------------------
// Create a Date object representing the current date and time
const currentDate = new Date();
console.log(currentDate);
// Year Month Date Hours Minutes Seconds milliseonds
//-------------------------------------
// Create a Date object for a specific date and time (year, month, day, hours, minutes, seconds, milliseconds)
const specificDate = new Date(2024, 0, 24, 12, 30, 0, 0);
console.log(specificDate);
// ------------------------------------

// ------------------------------------
// Getting Different Parts of the Date:
// You can extract various parts of a Date object, such as the year, month, day, hours, minutes, seconds, etc.

const date = new Date();
console.log(date);

const Year = date.getFullYear();
console.log(`Year : ${Year}`);
const Month = date.getMonth();
console.log(`Month : ${Month}`);
const Day = date.getDay();
console.log(`Day : ${Day}`);
const tDate = date.getDate();
console.log(`Date : ${tDate}`);
const Hours = date.getHours();
console.log(`Hours : ${Hours}`);
const Minutes = date.getMinutes();
console.log(`Minutes : ${Minutes}`);
const Seconds = date.getSeconds();
console.log(`Seconds : ${Seconds}`);
const Milliseconds = date.getMilliseconds();
console.log(`Milliseconds : ${Milliseconds}`);
const Time = date.getTime();
console.log(`Time : ${Time}`);

//----------------------------------------

// ---------------------------------------
