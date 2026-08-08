const songs = [
  { name: "Lucky You", singer: "Joyner", duration: 4.34 },
  { name: "Just Like You", singer: "NF", duration: 3.23 },
  { name: "Humble", singer: "Kendrick Lamar", duration: 2.33 },
  { name: "Old Town Road", singer: "Lil Nas X", duration: 1.43 },
  { name: "Cold Shoulder", singer: "Central Cee", duration: 5.23 },
];
//Here, first of all we are  using array destructuring and inside that we are going to be using the
//Object Destructuring.

//To skip first 2 item & print the singer name
const [, , , { singer: s }] = songs;
console.log(s);
