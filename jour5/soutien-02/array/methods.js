// ============================================================
// LES MÉTHODES DES TABLEAUX (Array Methods)
// ============================================================
// Ce fichier présente les méthodes essentielles pour manipuler
// les tableaux en JavaScript.
// ============================================================

const tab = ["a", "b", "c"];
// État initial du tableau : ["a", "b", "c"]

// -------------------- AJOUTER À LA FIN : push() --------------------
// push() ajoute un ou plusieurs éléments à la FIN du tableau
tab.push("d");
// Résultat : ["a", "b", "c", "d"]
// Mnémotechnique : on "pousse" l'élément à la fin

// -------------------- RETIRER À LA FIN : pop() --------------------
// pop() retire le DERNIER élément du tableau ET le renvoie
const last = tab.pop();
// last = "d" (l'élément retiré)
// tab = ["a", "b", "c"] (le tableau sans son dernier élément)
// Mnémotechnique : comme un bouchon qui "pop" (saute)

// console.log("last", last);

// -------------------- AJOUTER AU DÉBUT : unshift() --------------------
// unshift() ajoute un ou plusieurs éléments au DÉBUT du tableau
tab.unshift("z");
// Résultat : ["z", "a", "b", "c"]
// Tous les autres éléments sont décalés vers la droite

// -------------------- RETIRER AU DÉBUT : shift() --------------------
// shift() retire le PREMIER élément du tableau ET le renvoie
const first = tab.shift();
// first = "z" (l'élément retiré)
// tab = ["a", "b", "c"] (le tableau sans son premier élément)
// Tous les autres éléments sont décalés vers la gauche

// console.log("first", first);

// -------------------- TROUVER UN ÉLÉMENT : indexOf() --------------------
// indexOf() cherche un élément et renvoie son INDEX (position)
// Si l'élément n'existe pas, renvoie -1

const position = tab.indexOf("p");
// position = -1 (car "p" n'est pas dans le tableau ["a", "b", "c"])

console.log(position); // Affiche : -1

// Exemple si l'élément existe :
// tab.indexOf("b") retournerait 1 (car "b" est à l'index 1)

// -------------------- RÉSUMÉ DES MÉTHODES --------------------
// | Méthode   | Action                    | Retourne           |
// |-----------|---------------------------|--------------------|
// | push()    | Ajoute à la fin           | Nouvelle longueur  |
// | pop()     | Retire à la fin           | Élément retiré     |
// | unshift() | Ajoute au début           | Nouvelle longueur  |
// | shift()   | Retire au début           | Élément retiré     |
// | indexOf() | Cherche la position       | Index ou -1        |

// console.log("tab", tab);
