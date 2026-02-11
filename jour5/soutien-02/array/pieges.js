// ============================================================
// LES PIÈGES COURANTS AVEC LES TABLEAUX ET STRINGS
// ============================================================
// Ce fichier montre les erreurs fréquentes que font les débutants.
// Comprendre ces pièges vous évitera beaucoup de bugs !
// ============================================================

// -------------------- PIÈGE 1 : Index vs Longueur --------------------

const nombres = [2, 24, 17];
// Longueur du tableau : 3 (il y a 3 éléments)
// MAIS les index vont de 0 à 2 (pas de 0 à 3 !)
//
// Visualisation :
// Élément :   2     24    17
// Index   :   0      1     2
//
// Règle d'or : dernier index = longueur - 1

// -------------------- PIÈGE 2 : Accéder à un index inexistant --------------------

// Si on essaie d'accéder à un index qui n'existe pas, on obtient "undefined"
// console.log(nombres[3]); // undefined (car l'index 3 n'existe pas)
// console.log(nombres[100]); // undefined aussi

// Ce n'est pas une erreur, JavaScript renvoie simplement "undefined"
// C'est un piège car le code continue de s'exécuter sans erreur visible !

// -------------------- PIÈGE 3 : Modifier une string (IMPOSSIBLE !) --------------------

const mot = "Patate";
// Les strings sont IMMUABLES en JavaScript
// Cela signifie qu'on ne peut PAS modifier un caractère directement

mot[2] = "z"; // ❌ CECI NE FONCTIONNE PAS !
// On essaie de changer le "t" en "z" pour avoir "Pazate"
// Mais JavaScript ignore simplement cette instruction

// console.log(mot); // Affiche toujours "Patate" (pas de changement)

// Pour modifier une string, il faut en créer une nouvelle :
// const nouveauMot = mot.slice(0, 2) + "z" + mot.slice(3);
// Ou utiliser d'autres méthodes comme replace()

// -------------------- DIFFÉRENCE : Les tableaux SONT modifiables --------------------

const tab = [12, "carotte", "Bernard"];
// Contrairement aux strings, on PEUT modifier les éléments d'un tableau

tab[0] = "Xavier"; // ✅ CECI FONCTIONNE !
// On remplace 12 par "Xavier"

console.log(tab); // Affiche : ["Xavier", "carotte", "Bernard"]

// -------------------- RÉSUMÉ DES PIÈGES --------------------
// 1. L'index maximum = longueur - 1 (pas longueur !)
// 2. Accéder à un index inexistant renvoie undefined (pas d'erreur)
// 3. Les strings sont IMMUABLES (on ne peut pas modifier un caractère)
// 4. Les tableaux sont MUTABLES (on peut modifier leurs éléments)
