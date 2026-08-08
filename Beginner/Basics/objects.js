const car = {
  type: "Tesla",
  model: "S",
  color: "black",
};
//accessing properties
console.log(typeof car);
//Tesla type
console.log(car.type);
//Updating type of car
console.log((car.type = "Toyota"));
//Adding new properties
console.log((car.wheels = 4));
//final log car to the console
console.log(car);
