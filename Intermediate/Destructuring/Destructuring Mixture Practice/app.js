const data = {
  user: {
    id: 123,
    name: "John Doe",
    age: 30,
    email: "john.doe@example.com",
    address: {
      city: "New York",
      country: "USA",
    },
    hobbies: ["Reading", "Painting", "Cooking"],
    scores: {
      math: 95,
      science: 88,
      history: 75,
    },
  },
  products: [
    { id: 1, name: "Laptop", price: 1000 },
    { id: 2, name: "Phone", price: 800 },
    { id: 3, name: "Tablet", price: 500 },
  ],
  settings: {
    darkMode: true,
    notifications: {
      email: true,
      sms: false,
      push: true,
    },
    language: "English",
  },
};
// Extracting data using object destructuring
const {
  user: {
    id,
    name,
    age,
    email,
    address: { city, country },
    hobbies,
    scores: { math, science, history },
  },
  products: [product1, product2, product3],
  settings: {
    darkMode,
    notifications: {
      email: emailNotification,
      sms: smsnotification,
      push: pushnotification,
    },
    language,
  },
} = data;
console.log(`id ${id}`);
console.log(`Name : ${name}`);
console.log(`Age : ${age}`);
console.log(`Email : ${email}`);
console.log(`Address : ${city}, ${country}`);
console.log(`Hobbies : ${hobbies.join(",")}`);
console.log(`Math Scores : ${math}`);
console.log(`Science Scores : ${science}`);
console.log(`Histroy Score : ${history}`);
console.log(`Products1 : ${product1.name} - $${product1.price}`);
console.log(`Products2 : ${product2.name} - $${product2.price}`);
console.log(`Products3 : ${product3.name} - $${product3.price}`);
console.log(`Darkmode : ${darkMode}`);
console.log(`Email : ${emailNotification}`);
console.log(`SMS : ${smsnotification}`);
console.log(`Push : ${pushnotification}`);
console.log(`Language : ${language}`);
