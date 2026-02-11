// ============================================================
// EXERCICE : Compter les majuscules dans une phrase
// ============================================================
// But : Créer une fonction qui compte combien de lettres majuscules
//       sont présentes dans une phrase donnée.
// ============================================================

// On déclare une fonction fléchée (arrow function) qui prend un paramètre "str" (string = chaîne de caractères)
const majCount = (str) => {
  // ÉTAPE 1 : Initialisation d'un compteur à 0
  // Ce compteur va stocker le nombre de majuscules trouvées
  let counter = 0;

  // ÉTAPE 2 : Parcourir chaque caractère de la chaîne avec une boucle for
  // str.length = longueur de la chaîne (nombre de caractères)
  // Exemple : "Bonjour".length = 7

  for (let i = 0; i < str.length; i++) {
    // À chaque tour de boucle :
    // - i représente l'index (position) du caractère actuel (commence à 0)
    // - str[i] représente le caractère à la position i
    // Exemple : si str = "Bonjour", alors str[0] = "B", str[1] = "o", etc.

    // ÉTAPE 3 : Vérifier si le caractère est une majuscule
    // Astuce : une lettre est en majuscule si elle est égale à elle-même transformée en majuscule
    // Exemple : "B" === "B".toUpperCase() → true (c'est une majuscule)
    //           "o" === "o".toUpperCase() → false (car "o".toUpperCase() = "O")

    if (str[i] === str[i].toUpperCase()) {
      // ATTENTION : Les espaces passent aussi ce test car " ".toUpperCase() === " "
      // Donc on doit exclure les espaces pour ne compter que les vraies lettres majuscules
      if (str[i] !== " ") {
        // C'est une majuscule (et pas un espace) → on incrémente le compteur
        counter++;
      }
    }
  }

  // ÉTAPE 4 : Retourner le résultat sous forme de phrase
  // On utilise un template literal (backticks ` `) pour insérer la variable counter dans la phrase
  return `La phrase contient ${counter} majuscules`;
};

// TEST de la fonction
// "Bonjour Tout Le Monde" contient : B, T, L, M → 4 majuscules
console.log(majCount("Bonjour Tout Le Monde")); // Affiche : "La phrase contient 4 majuscules"
