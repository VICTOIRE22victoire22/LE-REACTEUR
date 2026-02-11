// ============================================================
// RAPPELS : Les bases des Strings et des Arrays
// ============================================================
// Ce fichier explique comment accéder aux éléments d'une string
// et d'un tableau (array) en JavaScript.
// ============================================================

// -------------------- LES STRINGS (chaînes de caractères) --------------------

const str = "Hello";
// Chaque caractère a une position appelée "index"
// Les index commencent toujours à 0 (pas à 1 !)
//
// Visualisation :
// Caractère :  H    e    l    l    o
// Index     :  0    1    2    3    4
//
// str.length = 5 (il y a 5 caractères)
// ATTENTION : le dernier index est toujours length - 1 (ici 4, pas 5)

// -------------------- LES ARRAYS (tableaux) --------------------

const fruit = ["pomme", "poire", 22];
// Un tableau peut contenir différents types de données (strings, numbers, etc.)
//
// Visualisation :
// Élément :  "pomme"   "poire"    22
// Index   :     0         1        2
//
// fruit.length = 3 (il y a 3 éléments)
// Dernier index = 2 (toujours length - 1)

// -------------------- ACCÉDER AUX ÉLÉMENTS --------------------

// Pour accéder à un élément, on utilise les crochets [] avec l'index

// Accéder à un caractère d'une string :
const letter = str[1]; // "e" (le caractère à l'index 1)

// Accéder à un élément d'un tableau :
const elem = fruit[1]; // "poire" (l'élément à l'index 1)

// -------------------- ACCÈS EN CHAÎNE --------------------

// On peut combiner les accès !
// elem = "poire", et "poire" est aussi une string
//
// Visualisation de "poire" :
// Caractère :  p    o    i    r    e
// Index     :  0    1    2    3    4

const letterI = elem[2]; // "i" (le 3ème caractère de "poire")

// C'est équivalent à écrire : fruit[1][2]
// fruit[1] = "poire", puis "poire"[2] = "i"
