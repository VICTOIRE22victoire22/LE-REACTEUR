// ============================================
// INTRODUCTION AUX CALLBACKS
// ============================================

// --------------------------------------------
// Qu'est-ce qu'un CALLBACK ?
// --------------------------------------------
// Un callback est simplement une FONCTION passée en ARGUMENT à une autre fonction.
// La fonction qui reçoit le callback peut ensuite l'APPELER (l'exécuter).

// --------------------------------------------
// Exemple : faire ses devoirs avec un callback
// --------------------------------------------

// Cette fonction prend 2 paramètres :
// - "subject" : une chaîne de caractères (la matière)
// - "func" : une FONCTION (le callback) qui sera exécutée à la fin
const doHomework = (subject, func) => {
  console.log(`Starting my ${subject} homework.`); // Affiche le début des devoirs
  func(); // On APPELLE le callback (on exécute la fonction passée en paramètre)
};

// --------------------------------------------
// Définition des fonctions callbacks
// --------------------------------------------

// Callback pour indiquer qu'on a fini
const finished = () => {
  console.log("finished my homework");
};

// Callback pour indiquer qu'on a abandonné
const failure = () => {
  console.log("just stopped my homework ..!");
};

// --------------------------------------------
// Appel de la fonction avec un callback
// --------------------------------------------

// On passe "failure" SANS les parenthèses ()
// Car on veut passer la REFERENCE de la fonction, pas l'exécuter tout de suite
doHomework("React", failure);
// Résultat :
// "Starting my React homework."
// "just stopped my homework ..!"

// --------------------------------------------
// ERREUR COURANTE A EVITER !
// --------------------------------------------

// attention à ne pas faire ça ! doHomework("React", failure());
// Avec les parenthèses (), on EXECUTE failure() immédiatement
// et on passe son RESULTAT (undefined) à doHomework, pas la fonction elle-même

// --------------------------------------------
// RESUME :
// - Callback = fonction passée en argument à une autre fonction
// - On passe le NOM de la fonction SANS parenthèses : failure (pas failure())
// - La fonction qui reçoit le callback décide QUAND l'exécuter avec ()
// --------------------------------------------

// finished(); // "finished my homework"
