const generateTable = (firstElement, lastElement) => {
  // créer un tableau vide dans lequel nous mettrons les éléments
  const resultTab = [];
  // on fait une boucle qui commence avec i ayant comme valeur le premier argument (car c'est le premier nombre que doit contenir le tableau),
  // qui continues jusqu'à ce que i soit inférieur ou égal au deuxième argument (car celui-ci sera le dernier nombre que devra contenir le tableau),
  // et qui incrémente i de 1 à chaque tour
  for (let i = firstElement; i <= lastElement; i++) {
    // a chaque tour, on envoi i dans notre tableau
    resultTab.push(i);
  }
  // une fois la boucle terminée, on retourne le tableau
  return resultTab;
};

const start = 1;
const end = 5;

console.log(generateTable(start, end)); // Résultat attendu : [1, 2, 3, 4, 5]