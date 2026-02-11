const numbers = [10, 20, 30, 40, 50];

const calculateAverage = (array) => {
  // moyenne = somme des nombres / nombre de nombres
  // on déclare une variable, dans laquelle on stockera la somme des nombres présents dans le tableau
  let sum = 0;
  for (let i = 0; i < array.length; i++) {
    // notre boucle parcourt le tableau afin d'en additionner tous les éléments, la somme est stockée progressivement dans la variable sum
    sum = sum + array[i];
  }
  // calcul de la moyenne :
  const average = sum / array.length;
  // on retourne le résultat obtenu
  return average;
};

console.log(calculateAverage(numbers)); // Résultat attendu : 30 (moyenne de (10 + 20 + 30 + 40 + 50) / 5 = 30)