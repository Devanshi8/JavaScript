// create a factory function that generates different types of vehicles.
// Each vehicle object should have properties like type, brand, model, and year.

// Create a factory function for vehicles
function vehicleTypes(type, brand, model, year) {
  return { type, brand, model, year };
}

const vehicle1 = vehicleTypes("car", "Tesla", "Model Y", 2023);
const vehicle2 = vehicleTypes("car", "Mazda", "CX-50", 2023);

// Test the vehicles
console.log(vehicle1);
console.log(vehicle2);
