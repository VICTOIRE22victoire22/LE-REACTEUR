// 1 - déclaration (définition) d'une fonction
//
// Ici on crée une fonction appelée "func".
// Une fonction, c'est un bloc de code que l'on pourra réutiliser plus tard,
// simplement en l'appelant par son nom.
const func = () => {
  // Tout le code de la fonction est ici, entre les accolades `{}`.
  // Quand on va appeler la fonction, tout ce code va s'exécuter.
  console.log("patate");
};

// 2 - appel (utilisation) de la fonction
//
// Pour utiliser / exécuter la fonction, on écrit son nom suivi de "()".
// À ce moment-là, le code entre "{}" est exécuté.
// func();

// 3 - le return (ce que la fonction "renvoie")
//
// Une fonction peut RENVOYER une valeur grâce au mot-clé `return`.
// Ici, la fonction `juice` renverrait toujours la chaîne de caractères "orange".
// const juice = () => {
//   return "orange";
// };
//
// const glass = juice();
// ↑ ici :
// - on APPELLE la fonction juice()
// - on récupère ce qu'elle retourne
// - on le stocke dans la variable "glass"
//
// console.log(glass);

// 4 - arguments (les infos qu'on donne à la fonction)
//
// On peut rendre une fonction plus flexible en lui passant des "arguments".
// Ce sont des valeurs qu'on lui donne au moment de l'appel, pour qu'elle
// puisse travailler avec.
const juice = (fruit) => {
  // Ici, "fruit" est un paramètre (le nom qu'on donne à l'argument à l'intérieur de la fonction).
  // On construit une phrase à partir de ce paramètre.
  const sentence = "Ceci est un jus de " + fruit;

  // La fonction retourne la phrase.
  return sentence;
};

// On appelle la fonction en lui passant un argument concret : "banane".
const glass = juice("banane");

// On affiche ce que la fonction a renvoyé.
console.log(glass);
