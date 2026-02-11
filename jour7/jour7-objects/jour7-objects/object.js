const panda = {};

panda.name = "Bebou";
panda.age = 45;
panda.city = "Shangai";
panda.city = "Pekin"; // écrasement

console.log(panda); // { name: 'Bebou', age: 45, city: 'Pekin' }
