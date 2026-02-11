const tab = [];

console.log(tab); // []

// push sert à ajouter un élément à la fin d'un tableau
tab.push("Lucas");

console.log("ici =>", tab); //  [ 'Lucas' ]

tab.push("Thomas");
tab.unshift("Alexis");
tab.unshift("Xavier");

console.log(tab); // [ 'Xavier', 'Alexis', 'Lucas', 'Thomas' ]

const popped = tab.pop();

console.log(popped); // "Thomas"
console.log(tab); // [ 'Xavier', 'Alexis', 'Lucas' ]

tab.shift();
