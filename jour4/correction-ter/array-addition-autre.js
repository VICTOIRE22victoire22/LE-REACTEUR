const arrayAddition = (tab) => {
  let sum = 0;

  for (let i = 0; i < tab.length; i++) {
    sum = sum + tab[i];
  }

  const halfSum = sum / 2;

  return tab.indexOf(halfSum) !== -1;
};

console.log(arrayAddition([1, 2, 3, 12, 6])); // Affichera true
console.log(arrayAddition([1, 2, 3, 4])); // Affichera false