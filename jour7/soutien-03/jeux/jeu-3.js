// ============================================
// JEU 3 : Callback avec PARAMETRE
// ============================================
// Objectif : Comprendre comment passer un argument AU callback
// Résultat attendu : "EHG"

/*
EXERCICE : Que va afficher ce code ?

Indice : Cette fois, le callback reçoit un paramètre !
*/

// --------------------------------------------
// NOUVEAUTE : Le callback reçoit un paramètre
// --------------------------------------------
const displayLetters = (letter1, func) => {
  // "letter1" = "G" (passé lors de l'appel)
  // "func" = le callback qui ATTEND un paramètre

  // ATTENTION : On appelle func("E") en lui PASSANT "E" comme argument !
  // C'est ici que le callback reçoit sa valeur
  let letters = func("E") + letter1; // func("E") retourne "EH", puis + "G"
  return letters;
};

// --------------------------------------------
// Appel avec un callback qui a un PARAMETRE
// --------------------------------------------
console.log(
  displayLetters("G", (letter2) => {
    // "letter2" est le PARAMETRE du callback
    // Il recevra la valeur "E" quand displayLetters appellera func("E")
    return letter2 + "H"; // "E" + "H" = "EH"
  })
);

// --------------------------------------------
// DEROULEMENT DE L'EXECUTION :
// --------------------------------------------
// 1. On appelle displayLetters("G", (letter2) => { return letter2 + "H"; })
//    - letter1 = "G"
//    - func = (letter2) => { return letter2 + "H"; }
//
// 2. Dans displayLetters, on exécute : func("E") + letter1
//    a) func("E") est appelé :
//       - letter2 = "E" (l'argument passé au callback)
//       - Le callback retourne "E" + "H" = "EH"
//
//    b) Puis on fait : "EH" + letter1
//       - "EH" + "G" = "EHG"
//
// 3. console.log affiche "EHG"
// --------------------------------------------

// --------------------------------------------
// POINT CLE :
// --------------------------------------------
// C'est displayLetters qui DECIDE quelle valeur passer au callback
// Le callback définit juste qu'il ATTEND un paramètre (letter2)
// La valeur réelle ("E") est donnée au moment de l'appel func("E")
// --------------------------------------------
