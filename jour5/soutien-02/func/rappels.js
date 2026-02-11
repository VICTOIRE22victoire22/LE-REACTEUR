// ============================================================
// RAPPELS : Les Fonctions en JavaScript
// ============================================================
// Ce fichier explique comment créer et utiliser une fonction
// avec la syntaxe "arrow function" (fonction fléchée).
// ============================================================

// -------------------- CRÉATION D'UNE FONCTION --------------------

// Syntaxe d'une arrow function :
// const nomDeLaFonction = (paramètre1, paramètre2, ...) => {
//   // code à exécuter
//   return résultat;
// };

const addition = (a, b) => {
  // "a" et "b" sont des PARAMÈTRES
  // Ce sont des "boîtes vides" qui seront remplies quand on appelle la fonction

  // ÉTAPE 1 : On effectue le calcul
  const result = a + b;

  // ÉTAPE 2 : On crée une phrase avec le résultat
  // On utilise les backticks (`) pour faire un "template literal"
  // ${result} permet d'insérer la valeur de la variable dans la chaîne
  const str = `Le resultat de cette opération est : ${result}`;

  // ÉTAPE 3 : On RETOURNE le résultat
  // Sans "return", la fonction ne renvoie rien (undefined)
  return str;
};

// -------------------- APPEL D'UNE FONCTION --------------------

// Pour utiliser une fonction, on l'"appelle" avec des ARGUMENTS
// Les arguments sont les valeurs réelles qu'on passe à la fonction

// Exemple 1 : Stocker le résultat dans une variable
// const response = addition(16, 12);
// Ici, 16 remplace "a" et 12 remplace "b"
// response contiendra : "Le resultat de cette opération est : 28"

// console.log(response);

// Exemple 2 : Afficher directement le résultat
console.log(addition(12, 23));
// Affiche : "Le resultat de cette opération est : 35"

// -------------------- COMPRENDRE LE FLUX --------------------

// Quand on appelle addition(12, 23), voici ce qui se passe :
// 1. JavaScript entre dans la fonction
// 2. a = 12, b = 23 (les paramètres reçoivent leurs valeurs)
// 3. result = 12 + 23 = 35
// 4. str = "Le resultat de cette opération est : 35"
// 5. return str → la fonction renvoie cette chaîne
// 6. console.log() affiche ce qui a été renvoyé

// -------------------- VOCABULAIRE IMPORTANT --------------------
// | Terme      | Définition                                        |
// |------------|---------------------------------------------------|
// | Paramètre  | Variable déclarée dans la définition de la fonction (a, b) |
// | Argument   | Valeur passée lors de l'appel de la fonction (12, 23)      |
// | return     | Mot-clé qui renvoie une valeur et termine la fonction      |
// | Appel      | Action d'exécuter une fonction avec des parenthèses ()     |
