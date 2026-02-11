// Exercice 3 : removeSpacesAndUpperCase
// Énoncé : Écrivez une fonction appelée removeSpacesAndUpperCase qui prend une chaîne de caractères en argument, supprime tous les espaces de cette chaîne et la convertit en lettres majuscules.

// Exemple :

// Chaîne de caractères
const str = "Hello, world! How are you?";

// Fonction qui supprime les espaces d'une chaîne de caractères et la met en majuscules
const removeSpacesAndUpperCase = () => {

    const removeSpace= str.replace(/\s+/g, "");

    const finalText = removeSpace.toUpperCase();

    return finalText;
}

// Affichage du résultat dans la console
console.log(removeSpacesAndUpperCase(str)); // Résultat attendu : "HELLO,WORLD!HOWAREYOU?"

