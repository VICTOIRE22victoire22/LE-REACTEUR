// Énoncé : Écrivez une fonction appelée generateTable qui prend deux entiers en arguments : start et end. La fonction doit générer et retourner un tableau contenant les nombres de start à end (inclus).

// Exemple :


// Déclaration des valeurs du début et de la fin du tableau
const start = 1;
const end = 5;

// Déclaration de la fonction
const generateTable = (start, end) => {

  const loop = [];

  for (let i = start; i <= end; i++) {
    loop.push(i);
  }

  return loop;

};

// Affichage du tableau dans la console
console.log(generateTable(start, end)); // Résultat attendu : [1, 2, 3, 4, 5]

