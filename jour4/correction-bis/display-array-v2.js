const displayArray = (tab, option) => {
  return tab.join(option);

  //   let str = "";
  //   for (let i = 0; i < arr.length; i++) {
  //     // console.log(arr[i]); // affiche Bim, puis Bam, puis Boom
  //     str = str + arr[i];
  //     // si on est pas en train de rajouter le dernier élément du tableau :
  //     if (i < arr.length - 1) {
  //       str += option;
  //     }
  //   }

  //   return str;
};

console.log(displayArray(["Pomme", "Banane", "Abricot", "Cerise"], " ")); // Affichera "Pomme Banane Abricot Cerise"
console.log(displayArray(["Pomme", "Banane", "Abricot", "Cerise"], ", ")); // Affichera "Pomme, Banane, Abricot, Cerise"
