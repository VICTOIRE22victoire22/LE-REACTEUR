let ingredient1 = "oeuf";
let ingredient2 = "farine";
let ingredient3 = "sucre";

const ingredients = ["oeuf", "farine", "sucre"];

console.log(ingredients); // [ 'oeuf', 'farine', 'sucre' ]

console.log(ingredients[1]); // farine       ATTENTION : pas de charAt ! (réservé aux strings)

console.log(ingredients[1].charAt(2)); // r

console.log(ingredients[1][2]); // r

const tab = ["Alexis", 39, null, undefined, true, false];

// les valeurs stockées dans un tableaux sont appelées ELEMENTS : il y a autant d'éléments que de valeurs dans chaque tableau
