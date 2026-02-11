const box = (width, height) => {
  // commencer par générer une nouvelle string :
  let str = "";

  for (let i = 0; i < height; i++) {
    // si on est à la première ou à la dernière ligne :
    if (i === 0 || i === height - 1) {
      // génération d'une ligne de "o" et de "-" à l'aide d'une boucle :
      for (let j = 0; j < width; j++) {
        // si on est au premier tour ou au dernier tour :
        if (j === 0 || j === width - 1) {
          str = str + "o";
        } else {
          str = str + "-";
        }
      }
    } else {
      // génération d'une ligne de "o" et de "-" à l'aide d'une boucle :
      for (let j = 0; j < width; j++) {
        // si on est au premier tour ou au dernier tour :
        if (j === 0 || j === width - 1) {
          str = str + "|";
        } else {
          str = str + " ";
        }
      }
    }

    // ajout d'un retour à la ligne :
    // si on est pas au dernier tour :
    if (i !== height - 1) {
      str = str + "\n";
    }
  }

  // on termine en retournant notre string :
  return str;
};

console.log(box(8, 5));
