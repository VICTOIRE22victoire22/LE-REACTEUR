// ============================================
// CALLBACKS AVEC RETURN ET FONCTIONS ANONYMES
// ============================================

// --------------------------------------------
// Callback qui RETOURNE une valeur
// --------------------------------------------

// Cette fois, le callback retourne quelque chose qu'on utilise
const doHomework = (subject, func) => {
  let sentence = `Starting my ${subject} homework`;
  // On appelle func() et on UTILISE sa valeur de retour
  // func() va retourner "finished my homework"
  sentence += "\n" + func(); // On ajoute le résultat du callback à notre phrase
  return sentence;
};

// const str = "React"; // pas besoin car on utilise "React" directement lors de l'appel

// --------------------------------------------
// Option 1 : Callback défini séparément (fonction nommée)
// --------------------------------------------
const finished = () => {
  return "finished my homework"; // Cette fonction RETOURNE une chaîne
};

// Appel avec la fonction nommée :
// console.log(doHomework("React", finished));
// Résultat :
// "Starting my React homework
// finished my homework"

// --------------------------------------------
// Option 2 : Callback défini directement (fonction anonyme)
// --------------------------------------------

// Une fonction ANONYME est une fonction sans nom, définie directement là où on en a besoin
console.log(
  doHomework("React", () => {
    // Cette fonction anonyme est le callback
    return "finished my homework";
  })
);

// Résultat identique :
// "Starting my React homework
// finished my homework"

// --------------------------------------------
// POURQUOI utiliser une fonction anonyme ?
// --------------------------------------------
// - Pratique quand on n'a besoin du callback qu'une seule fois
// - Le code est plus compact, tout est au même endroit
// - Pas besoin de créer une variable séparée

// --------------------------------------------
// RESUME :
// - Un callback peut RETOURNER une valeur (avec return)
// - La fonction qui appelle le callback peut utiliser cette valeur
// - Fonction ANONYME : () => { ... } définie directement dans l'appel
// - Fonction NOMMEE : const maFonction = () => { ... } définie avant
// --------------------------------------------
