// string :
let city = "Paris";

// numbers :
let age = 45;

// undefined

// null

// boolean

// Arrays :
// les tableaux DOIVENT etre déclarés avec const :
const tab = [];

console.log(tab); // []

// push sert à ajouter un élément à la fin d'un tableau
tab.push("Lucas");
console.log(tab); // [ 'Lucas' ]

tab.push("Tom");

console.log(tab); // [ 'Lucas', 'Tom' ]

// unshift permet d'ajouter un élément au début d'un tableau
tab.unshift("René");

console.log(tab); // [ 'René', 'Lucas', 'Tom' ]

console.log(tab.length); // 3
