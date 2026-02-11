const users = [
  {
    name: "Alexis",
    age: 39,
    address: {
      street: "rue de Paris",
      number: 5,
      zipCode: 75001,
    },
    skills: ["JavaScript", "ReactJS", "ReactNative"],
  },
  {
    name: "Lucas",
    age: 27,
    address: {
      street: "rue de Clermont",
      number: 77,
      zipCode: 75001,
    },
    skills: ["JavaScript", "ReactJS", "ReactNative", "C++"],
  },
];

// console.log(users);

for (let i = 0; i < users.length; i++) {
  console.log(users[i].name);
}
