// Faire une boucle avec la variable str pour afficher chaque lettre du mot dans le désordre (ici, à l'envers).
// Objectif : comprendre comment parcourir une chaîne en partant de la fin.
// Affichage attendu dans le terminal :
/*
o
l
l
e
H
*/

const str = "Hello";
//.          01234   -> "H" a l'index 0, "o" a l'index 4
// str.length vaut 5 ici (il y a 5 caractères)
// Dernier index = str.length - 1 = 4

// Idée : on fait démarrer la boucle à str.length - 1 (dernier caractère)
// puis on décrémente (i--) jusqu'à arriver à 0.

for (let i = str.length - 1; i >= 0; i--) {
  // À chaque tour, on affiche la lettre à la position i
  console.log(str[i]);
}
