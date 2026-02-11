// Exercice 2 : calculateAverage
// Énoncé : Écrivez une fonction appelée calculateAverage qui prend un tableau de nombres en argument et retourne la moyenne des nombres présents dans le tableau.

// Exemple :


// Tableau contenant des valeurs
const numbers = [10, 20, 30, 40, 50];

// Déclaration de la fonction
const calculateAverage = (numbers) => {
  
    let total=0;

    for (let i = 0; i < numbers.length; i++) {
    total = total + numbers[i];
  }
   return total / numbers.length;
};

// Affichage de la moyenne dans la console
console.log(calculateAverage(numbers)); // Résultat attendu : 30 (moyenne de 10 + 20 + 30 + 40 + 50 = 30)