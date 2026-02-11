// Grâce aux connaissances que vous avez acquises aujourd'hui, affichez dans la console les commentaires de Jack King à l'aide d'une boucle.
// La boucle devra décrémenter un compteur de 12 à 0.

// Nom du fichier à créer : apollo11.js

// Résultat attendu dans le terminal :

// Bash
// 12
// 11
// 10
// 9
// Ignition sequence start
// 6
// 5
// 4
// 3
// 2
// 1
// 0
// All engines running
// Liftoff! 🚀

let i = 12; // Initialise une variable qui fera office de compteur. Nous choisissons d'appeler cette variable `i`, mais nous pourrions choisir n'importe quel nom

const limit = 0;

console.log("Bash");

while (i >= limit) {
  console.log(i);
  i = i - 1; // L'incrémentation de la variable `i` est indispensable pour que le `while` puisse atteindre la fin de la répétition
}

console.log("All engines running");
console.log("Liftoff!");
