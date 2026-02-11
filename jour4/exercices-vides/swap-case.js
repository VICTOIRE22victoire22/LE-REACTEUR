//Créez une fonction swapCase(str) qui permutera la casse de chaque chaîne de caractères (si le caractère est en minuscule, il devra passer en majuscule, et inversement). Vous devrez laisser les chiffres et les symboles tels qu'ils sont.
//La valeur de retour sera de type String.

//Exemple

console.log(swapCase("Hello")); // Affichera : "hELLO"
console.log(swapCase("Le Reacteur")); // Affichera : "lE rEACTEUR"

//Attention !
//Les majuscules peuvent se trouver n'importe où dans le mot ! (pas seulement au 1er caractère de chaque mot)

//✨ Bonus
//Créez une deuxième fonction swapCasev2(tab) qui fera la même chose que la première mais recevra un tableau de chaînes de caractères en argument.
//La valeur de retour sera de type Array.

console.log(swapCasev2(["Hello", "Le Reacteur"])); // Affichera : ["hELLO", "lE rEACTEUR"]