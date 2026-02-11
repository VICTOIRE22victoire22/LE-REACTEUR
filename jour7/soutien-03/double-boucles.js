// ============================================
// RAPPEL : LES DOUBLES BOUCLES EN JAVASCRIPT
// ============================================

// --------------------------------------------
// 1. Qu'est-ce qu'une double boucle ?
// --------------------------------------------
// Une double boucle = une boucle DANS une autre boucle
// La boucle EXTERIEURE s'exécute, et pour CHAQUE tour,
// la boucle INTERIEURE s'exécute ENTIEREMENT

// --------------------------------------------
// 2. Exemple simple : comprendre le mécanisme
// --------------------------------------------

console.log("=== EXEMPLE 1 : Comprendre le mécanisme ===");

for (let i = 1; i <= 3; i++) {
  // Boucle EXTERIEURE : i va de 1 à 3
  console.log(`Tour extérieur i = ${i}`);

  for (let j = 1; j <= 2; j++) {
    // Boucle INTERIEURE : j va de 1 à 2
    // Cette boucle s'exécute ENTIEREMENT pour chaque valeur de i
    console.log(`  Tour intérieur j = ${j}`);
  }
}

// Résultat :
// Tour extérieur i = 1
//   Tour intérieur j = 1
//   Tour intérieur j = 2
// Tour extérieur i = 2
//   Tour intérieur j = 1
//   Tour intérieur j = 2
// Tour extérieur i = 3
//   Tour intérieur j = 1
//   Tour intérieur j = 2

// TOTAL : 3 tours extérieurs × 2 tours intérieurs = 6 passages dans la boucle intérieure

// --------------------------------------------
// 3. Exemple visuel : dessiner un rectangle
// --------------------------------------------

console.log("\n=== EXEMPLE 2 : Dessiner un rectangle ===");

// On veut afficher :
// * * * *
// * * * *
// * * * *

for (let ligne = 1; ligne <= 3; ligne++) {
  // Boucle EXTERIEURE = chaque LIGNE
  let row = ""; // On prépare une ligne vide

  for (let colonne = 1; colonne <= 4; colonne++) {
    // Boucle INTERIEURE = chaque COLONNE (étoile) de cette ligne
    row += "* "; // On ajoute une étoile à la ligne
  }

  console.log(row); // On affiche la ligne complète
}

// --------------------------------------------
// 4. Exemple pratique : parcourir un tableau 2D
// --------------------------------------------

console.log("\n=== EXEMPLE 3 : Tableau 2D (grille) ===");

// Un tableau 2D = un tableau de tableaux
const grille = [
  ["A", "B", "C"], // ligne 0
  ["D", "E", "F"], // ligne 1
  ["G", "H", "I"], // ligne 2
];

// Pour accéder à "E" : grille[1][1] (ligne 1, colonne 1)

for (let i = 0; i < grille.length; i++) {
  // i = indice de la LIGNE (0, 1, 2)

  for (let j = 0; j < grille[i].length; j++) {
    // j = indice de la COLONNE (0, 1, 2)
    console.log(`grille[${i}][${j}] = ${grille[i][j]}`);
  }
}

// --------------------------------------------
// 5. Exemple : table de multiplication
// --------------------------------------------

console.log("\n=== EXEMPLE 4 : Table de multiplication ===");

for (let x = 1; x <= 3; x++) {
  console.log(`--- Table de ${x} ---`);

  for (let y = 1; y <= 5; y++) {
    console.log(`${x} × ${y} = ${x * y}`);
  }
}

// --------------------------------------------
// 6. Piège courant : utiliser le même nom de variable
// --------------------------------------------

// MAUVAIS (erreur) :
// for (let i = 0; i < 3; i++) {
//   for (let i = 0; i < 3; i++) {  // PROBLEME : "i" est déjà utilisé !
//     ...
//   }
// }

// BON :
// for (let i = 0; i < 3; i++) {
//   for (let j = 0; j < 3; j++) {  // On utilise "j" pour la boucle intérieure
//     ...
//   }
// }

// Convention : i pour la 1ère boucle, j pour la 2ème, k pour la 3ème...
// Ou des noms explicites : ligne/colonne, row/col, etc.

// --------------------------------------------
// RESUME :
// --------------------------------------------
// - Double boucle = boucle dans une boucle
// - La boucle intérieure s'exécute ENTIEREMENT pour chaque tour de l'extérieure
// - Nombre total d'itérations = tours extérieurs × tours intérieurs
// - Utiliser des noms de variables DIFFERENTS (i, j ou ligne, colonne)
// - Cas d'usage : tableaux 2D, grilles, motifs, combinaisons
// --------------------------------------------
