// ============================================
// JEU 1 : Callback simple avec fonction nommée
// ============================================
// Objectif : Comprendre comment un callback est appelé
// Résultat attendu : "AB"

/*
EXERCICE : Que va afficher ce code ?

Indice : Suivez l'exécution étape par étape !
*/

// --------------------------------------------
// Étape 1 : On définit une fonction qui retourne "A"
// --------------------------------------------
const displaySingleLetter = () => {
  return "A";
};

// --------------------------------------------
// Étape 2 : On définit une fonction qui prend une lettre ET un callback
// --------------------------------------------
const displayLetters = (letter, func) => {
  // "letter" = la lettre passée en argument ("B")
  // "func" = le callback (displaySingleLetter)

  // On appelle le callback func() qui retourne "A"
  // Puis on concatène avec letter ("B")
  let letters = func() + letter; // "A" + "B" = "AB"
  return letters;
};

// --------------------------------------------
// Étape 3 : On appelle displayLetters
// --------------------------------------------
console.log(displayLetters("B", displaySingleLetter));

// --------------------------------------------
// DEROULEMENT DE L'EXECUTION :
// --------------------------------------------
// 1. On appelle displayLetters("B", displaySingleLetter)
//    - letter = "B"
//    - func = displaySingleLetter (la fonction elle-même, pas son résultat !)
//
// 2. Dans displayLetters :
//    - func() appelle displaySingleLetter() qui retourne "A"
//    - letters = "A" + "B" = "AB"
//    - On retourne "AB"
//
// 3. console.log affiche "AB"
// --------------------------------------------
