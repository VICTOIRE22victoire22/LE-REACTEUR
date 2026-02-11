let teacher = "Alexis";

const tab = teacher.split(""); // va donner un tableau de lettres

console.log(tab); // [ 'A', 'l', 'e', 'x', 'i', 's' ]

tab[3] = "P"; // on peut ré-assigner une nouvelle valeur à n'importe élément d'un tableau

console.log(tab); // [ 'A', 'l', 'e', 'P', 'i', 's' ]

const result = tab.join("xXx"); // AxXxlxXxexXxPxXxixXxs

const result2 = tab.join("");
console.log(result2); // AlePis
