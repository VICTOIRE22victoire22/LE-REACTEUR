Les fonctions
Une fonction est une procédure JavaScript, c'est à dire un ensemble d'instructions effectuant une tâche ou calculant une valeur.

Une définition de fonction (aussi appelée déclaration de fonction ou instruction de fonction) est construite avec :

Un nom de fonction
Une liste d'arguments (entre parenthèses et séparés par des virgules) à passer à la fonction. Si l'argument est unique, les parenthèses ne sont pas obligatoires.
Des instructions JavaScript définissant la fonction, entre accolades, { }
Syntaxes
En JavaScript, il existe plusieurs manières de déclarer des fonctions :

Méthode 1 : Une fonction classique
JavaScript
function sayHello() {
  console.log("Hello");
}

Méthode 2 : Une fonction stockée dans une variable
JavaScript
const sayHello = function() {
  console.log("Hello");
};

Méthode 3 : Une fonction fléchée (Arrow function - ES6)
JavaScript
const sayHello = () => {
  console.log("Hello");
};

Information
La méthode 3 vous sera particulièrement utile lorsque vous serez amenés à utiliser la variable this (notion avancée).
Pour en savoir plus : https://medium.com/tfogo/advantages-and-pitfalls-of-arrow-functions-a16f0835799e

Exemple d'une fonction ne recevant pas d'argument (ou paramètre)
JavaScript
// Déclaration de la fonction :
const sayHello = () => {
  console.log("Hello World") // ici, l'instruction de la fonction ; affiche `Hello World`
}
sayHello() // appel de la fonction

Exemple d'une fonction recevant un argument
JavaScript
const displayName = str => {
  console.log(`Salut ${str} !`); // Affiche `Salut Marty !`
};

const name = "Marty";
displayName(name);

Dans l'exemple ci-dessus, la fonction displayName reçoit un argument que l'on choisit de nommer str. Cette variable est créée au moment où la fonction est appelée et aura pour valeur la variable transmise name.

Exemple avec plusieurs arguments
JavaScript
// Déclaration de la fonction :
const vendingMachine = (choice, coin) => {
  if (coin === 2) {
    if (choice === "Soda") {
      return "Canette rouge";
    } else if (choice === "Eau") {
      return "Bouteille bleue";
    }
  }
  return "Aucune canette";
};

// Appels de la fonction :
const myCan = vendingMachine("Soda", 2);
const myBottle = vendingMachine("Eau", 2);

console.log(myCan); // Affiche `Canette rouge`
console.log(myBottle); // Affiche `Bouteille bleue`

Les valeurs retournées
Notez que, dans certains cas, il n'est pas obligatoire d'utiliser l'instruction return dans une fonction. Il est pertinent de retourner une valeur (grâce à return) lorsque vous comptez exploiter une variable à l'extérieur de la fonction.

Exemple :

JavaScript
const sum = (a, b) => {
  const total = a + b;
};

sum(1, 5);
console.log(total); // ReferenceError: total is not defined

Comme vous pouvez le constater dans l'exemple ci-dessus, les variables déclarées à l'intérieur d'une fonction ne sont accessibles qu'à l'intérieur de celle-ci.

Pour accéder à la valeur de total depuis l'extérieur de la fonction, nous devons la retourner grâce à return.

JavaScript
const sum = (a, b) => {
  const total = a + b;
  return total;
};

const result = sum(1, 5);
console.log(result); // Affiche 6

Attention !
N'oubliez pas qu'une fonction se déclare... et s'appelle !

image