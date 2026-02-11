// Faire une boucle avec la variable str pour afficher chaque lettre du mot dans l’ordre.
// L'objectif : comprendre comment parcourir une chaîne de caractères lettre par lettre.
// Affichage attendu dans le terminal :
/*
H
e
l
l
o
*/

// Ici on crée une variable qui contient une chaîne de caractères (un "string").
// Chaque caractère de cette chaîne a un index (sa position) qui commence à 0.
const str = "Patate de pietmon";
// index :   0123456789...
// str.length donne le nombre TOTAL de caractères de la chaîne.
// Dernier index = str.length - 1

// Exemple d'accès lettre par lettre :
// console.log(str[0]); P   -> première lettre
// console.log(str[1]); A   -> deuxième lettre
// console.log(str[2]); T   -> etc.
// ...
// Au lieu de répéter console.log pour chaque index, on va utiliser une BOUCLE.

// La boucle `for` va :
// - démarrer avec i = 0 (premier index)
// - continuer TANT QUE i est plus petit que str.length
// - augmenter i de 1 à chaque tour (i++)
for (let i = 0; i < str.length; i++) {
  // À chaque tour de boucle, on affiche le caractère situé à la position i
  console.log(str[i]);
}
