NumberToLetters
En utilisant le langage JavaScript, vous devrez écrire une fonction numberToLetters(num) qui récupérera en argument un nombre compris entre 0 et 9999 inclus, et le retournera en lettres. Pour tous les paramètres non valides, la fonction retournera Paramètre invalide.

Fichier à créer : number-to-letters.js

Exemples
numberToLetters(15) doit retourner quinze
numberToLetters(35) doit retourner trente-cinq
numberToLetters(1000) doit retourner mille
numberToLetters(2000) doit retourner deux mille
numberToLetters(21) doit retourner vingt-et-un
numberToLetters(80) doit retourner quatre-vingts
numberToLetters(81) doit retourner quatre-vingt-un
numberToLetters(90) doit retourner quatre-vingt-dix
numberToLetters(91) doit retourner quatre-vingt-onze
numberToLetters(779) doit retourner sept cent soixante-dix-neuf
numberToLetters(2334) doit retourner deux mille trois cent trente-quatre
numberToLetters(300) doit retourner trois cents
numberToLetters(80_000_081) doit retourner quatre-vingts millions quatre-vingt-un
numberToLetters(80081) doit retourner quatre-vingt mille quatre-vingt-un
Orthographe des nombres
Nous utiliserons la recommandation orthographique d'après 1990.
Voir http://leconjugueur.lefigaro.fr/frlesnombres.php

Attention !
Attention néanmoins, il y a plusieurs orthographes acceptées dans certains cas, notamment pour les cas contenant "-et-". Vous pourrez tester vos combinaisons via ce site : www.chiffre-en-lettre.fr.

Aide
Combien y a-t-il de milliers (prononcés) dans 5130 ?

JavaScript
let num = 5130;
console.log(Math.floor(num / 1000)); // 5

Combien y a-t-il de centaines (prononcées) dans 2330 ?

JavaScript
let num = 2330;
console.log(Math.floor((num % 1000) / 100)); // 3

Bonus
Supporter les nombres jusqu'à 999 999 999 999
Supporter les nombres négatifs
Supporter les nombres décimaux