// Faire une boucle de façon à incrémenter un compteur de 1 à chaque tour.
// Le compteur commencera à 0 et s’arrêtera à 10.
// Objectif : bien voir la différence entre la variable de boucle (i) et le compteur (counter).

// On crée une variable "counter" qui servira de compteur.
// Elle commence à 0.
let counter = 0;

// La boucle va faire 10 tours :
// - i démarre à 0
// - tant que i < 10, on continue la boucle
// - à chaque tour i augmente de 1 (i++)
for (let i = 0; i < 10; i++) {
  // console.log(i); // si on décommente, on voit la valeur de i à chaque tour

  // À chaque tour de boucle, on ajoute 1 à counter
  counter = counter + 1;
  // Écriture équivalente :
  // counter += 1;
  // counter++;
}

// Question : une fois que toute la boucle est terminée, combien vaut counter ??
// La boucle a fait 10 tours, donc on a ajouté 1 dix fois → counter vaut 10.
console.log(counter);
