const arrayAddition = (tab) => {
  //   // pour trouver le nombre max :
  //   // on crée une variable qui retiendra quel est le nombre max :
  //   let max = tab[0];
  //   let indexMax = 0;
  //   for (let i = 1; i < tab.length; i++) {
  //     // si un élément est plus grand que max :
  //     if (tab[i] > max) {
  //       // ca devient max
  //       max = tab[i];
  //       // et on stock son index
  //       indexMax = i;
  //     }
  //   }
  // on va trier les nombre du tableau avec un sort
  tab.sort((a, b) => {
    return a - b;
  });
  //   console.log(tab); // [ 1, 2, 3, 6, 12 ]
  // du coup, le plus grand sera le dernier élément du tableau
  // on aura plus qu'à additionner tous les éléments sauf le dernier
  let sum = 0;
  for (let i = 0; i < tab.length - 1; i++) {
    sum = sum + tab[i];
  }
  //   console.log(sum); // 12
  // et comparer la somme avec le dernier élément
  // if (sum === tab[tab.length - 1]) {
  //   return true;
  // } else {
  //   return false;
  // }
  return sum === tab[tab.length - 1];
};

console.log(arrayAddition([1, 2, 3, 12, 6])); // Affichera true
console.log(arrayAddition([1, 2, 3, 4])); // Affichera false
