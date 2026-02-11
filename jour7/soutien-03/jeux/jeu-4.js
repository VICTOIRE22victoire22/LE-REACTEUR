// ============================================
// JEU 4 : Callback appelé PLUSIEURS FOIS
// ============================================
// Objectif : Comprendre qu'un callback peut être appelé plusieurs fois
// Résultat attendu : "JOKO"

/*
EXERCICE : Que va afficher ce code ?

Indice : Le callback est appelé 2 fois avec des arguments différents !
*/

// --------------------------------------------
// Le callback est appelé DEUX FOIS
// --------------------------------------------
const displayLetters = (letter1, func) => {
  // "letter1" = "M" (mais attention, il n'est PAS utilisé dans ce code !)
  // "func" = le callback

  // ATTENTION : On appelle func() DEUX FOIS avec des arguments différents !
  // D'abord func("J"), puis func("K")
  let letters = func("J") + func("K");

  // ERREUR COURANTE : penser que c'est func("JK")
  // NON ! D'abord on résout func("J"), puis on résout func("K"), puis on additionne

  return letters;
};

// --------------------------------------------
// Appel de la fonction
// --------------------------------------------
console.log(
  displayLetters("M", (letter2) => {
    // Ce callback sera appelé 2 fois :
    // - 1ère fois : letter2 = "J" => retourne "JO"
    // - 2ème fois : letter2 = "K" => retourne "KO"
    return letter2 + "O";
  })
);

// --------------------------------------------
// DEROULEMENT DE L'EXECUTION :
// --------------------------------------------
// 1. On appelle displayLetters("M", (letter2) => { return letter2 + "O"; })
//    - letter1 = "M" (non utilisé dans cet exemple)
//    - func = (letter2) => { return letter2 + "O"; }
//
// 2. Dans displayLetters, on exécute : func("J") + func("K")
//
//    a) PREMIER appel : func("J")
//       - letter2 = "J"
//       - Retourne "J" + "O" = "JO"
//
//    b) DEUXIEME appel : func("K")
//       - letter2 = "K"
//       - Retourne "K" + "O" = "KO"
//
//    c) Addition des résultats :
//       - "JO" + "KO" = "JOKO"
//
// 3. console.log affiche "JOKO"
// --------------------------------------------

// --------------------------------------------
// POINTS CLES :
// --------------------------------------------
// - Un callback peut être appelé PLUSIEURS FOIS
// - Chaque appel est INDEPENDANT (letter2 a une valeur différente à chaque fois)
// - On résout chaque appel SEPAREMENT avant de combiner les résultats
// - Ici, letter1 ("M") n'est pas utilisé - c'est voulu pour l'exercice !
// --------------------------------------------

// --------------------------------------------
// APPLICATIONS REELLES :
// --------------------------------------------
// Cette technique est utilisée partout en JavaScript :
// - .map() appelle le callback pour CHAQUE élément du tableau
// - .forEach() appelle le callback pour CHAQUE élément
// - Les événements appellent le callback à CHAQUE clic/touche/etc.
// --------------------------------------------
