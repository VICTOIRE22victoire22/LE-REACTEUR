// ============================================
// JEU 2 : Callback avec fonction anonyme
// ============================================
// Objectif : Comprendre les fonctions anonymes comme callback
// Résultat attendu : "DC"

/*
EXERCICE : Que va afficher ce code ?

Indice : La fonction anonyme remplace la fonction nommée du jeu 1
*/

// --------------------------------------------
// La fonction displayLetters (même structure que jeu-1)
// --------------------------------------------
const displayLetters = (letter, func) => {
  // "letter" = la lettre passée en argument ("C")
  // "func" = le callback (cette fois, une fonction anonyme)

  let letters = func() + letter; // func() retourne "D", puis on ajoute "C"
  return letters;
};

// --------------------------------------------
// Appel avec une fonction ANONYME comme callback
// --------------------------------------------
console.log(
  displayLetters("C", () => {
    // Cette fonction anonyme est passée directement comme 2ème argument
    // Elle n'a pas de nom, elle est définie "sur place"
    return "D";
  })
);

// --------------------------------------------
// DEROULEMENT DE L'EXECUTION :
// --------------------------------------------
// 1. On appelle displayLetters avec 2 arguments :
//    - "C" (la lettre)
//    - () => { return "D"; } (la fonction anonyme)
//
// 2. Dans displayLetters :
//    - letter = "C"
//    - func = () => { return "D"; }
//
// 3. On exécute : func() + letter
//    - func() appelle la fonction anonyme qui retourne "D"
//    - "D" + "C" = "DC"
//
// 4. console.log affiche "DC"
// --------------------------------------------

// --------------------------------------------
// COMPARAISON AVEC JEU-1 :
// --------------------------------------------
// Jeu-1 : On passe une fonction NOMMEE (displaySingleLetter)
// Jeu-2 : On passe une fonction ANONYME (() => { return "D"; })
// Le résultat est le même : le callback est exécuté et sa valeur est utilisée
// --------------------------------------------
