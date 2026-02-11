const numbers = [1, 2, 3, 4, 5, 6, 7, 8];

const sumEvenNumbers = (array) => {
  // créer une variable qui stockera le résultat de la somme de tous les éléments du tableau
  let sum = 0;
  // faire une boucle pour parcourir le tableau reçu en argument
  for (let i = 0; i < array.length; i++) {
    // si le nombre est pair, c'est à dire que ce nombre modulo 2 donne zéro
    if (array[i] % 2 === 0) {
      // alors on l'ajoute à sum
      sum += array[i];
    }
  }
  // on retourne ensuite sum
  return sum;
};

console.log(sumEvenNumbers(numbers)); // Résultat attendu : 20 (2 + 4 + 6 + 8 = 20)