"Une variable" est une boîte dans laquelle on assigne (rentre) une valeur.

//// Différence entre null et undefined ////

"Null" signifie qu'il n'y a rien.

"Undefined" signifie que la valeur n'est pas définie pour une variable.

"Un scope" est une portée. Il désigne l'endroit où une variable, une fonction ou une donnée est accessible dans le code.

"Une boucle" sert à répéter une instruction.

"Un template" est un fichier qui comprend un texte à trou à remplir.

"Le modulo" est une opération qui renvoie le reste d'une division entière.

//// Différence entre const et let ////

"const" déclare une variable non réassignable.

"let" déclare une variable modifiable.

"Un index" est la position numérique d’un élément dans une structure de données comme un tableau (Array) ou une chaîne de caractères (String).

"Une fonction" permet de réutiliser un bloc de code à l'endroit où l'on veut. Elle se compose d'une déclaration et d'un appel. Les paramètres prendront des valeurs au moment de l'appel.
Pour créer une fonction, on la stocke dans une variable et dans cette variable, on met une fonction.

"Une fonction fléchée" se reconnaît grâce à son symbole caractéristique : =>, appelé opérateur "flèche".

"La POO" ou Programmation Orientée Objet, est un paradigme de programmation qui repose sur le concept d’objets. Ces objets sont des structures qui regroupent des données (appelées attributs ou propriétés) et des fonctions (appelées méthodes) qui agissent sur ces données.

"Une classe" est un modèle ou un "plan" pour créer des objets.

//// Différence entre un tableau et un objet ////

"Un tableau" est un élément dans lequel on peut stocker des éléments dans l'ordre.

"Un objet" est un élément dans lequel on peut stocker des éléments. Il n'y a pas de notion d'ordre.

"Des attributs" sont des données stockées dans l’objet.

"Une encapsulation" permet de regrouper les données et leur logique dans un même objet.

"Un héritage" signifie qu'une classe peut hériter les caractéristiques d’une autre.

"Le polymorphisme" signifie qu'une même méthode peut se comporter différemment selon le contexte.

"Le code en dur" signifie que l'affichage ne dépend pas d'une variable.

"Une itération" est une répétition intentionnelle d’un processus, souvent pour faire évoluer quelque chose, tester ou améliorer.

//// Différence entre les paramètres et les arguments ////

"Les paramètres" sont des variables qui apparaissent dans la déclaration.

"Les arguments" sont des valeurs réelles que l'on passe à une fonction lorsqu'elle est appelée. Elles remplacent les paramètres lors de l'exécution de la fonction.

"return" est un mot-clé utilisé pour renvoyer une valeur depuis une fonction vers l’endroit où elle a été appelée. On peut donc réutiliser la valeur.

//// Différence entre incrémenter et décrémenter ////

"Incrémenter" est le fait d'augmenter une valeur.

"Décrémenter" est le fait de diminuer une valeur.

//// Différence entre la concaténation et l'interpolation ////

"La concaténation" est le fait de joindre plusieurs chaînes de caractères entre elles, souvent avec l’opérateur +.

"L'interpolation" est le fait de mettre une variable directement dans une chaîne.

"La boucle mère" est la boucle principale, celle qui contient une autre boucle.

"La boucle fille" est la boucle à l’intérieur de la boucle mère, exécutée à chaque itération de la boucle mère.

 //// Différence entre les méthodes et les fonctions ////

"Les méthodes" est une fonction qui est une propriété d’un objet. Elle est appelée via cet objet.

"Les fonctions" est un bloc de code défini indépendamment, en dehors d’un objet.

"Les points unicode" signifie que chaque numéro, lettre ou signe à un code.

"Le typeScript" est un langage de programmation open source développé par Microsoft. Il ajoute des fonctionnalités à JavaScript tout en restant compatible avec lui.

"Un tableau" (array) est une structure de données qui permet de stocker plusieurs valeurs (nombres, chaînes, objets, etc.) dans une seule variable et sont organisées en une liste ordonnée.

"Une callback" (fonction de rappel) est une fonction passée en argument à une autre fonction, qui sera appelée plus tard, souvent après qu'une opération est terminée.

"Les fonctions" sont du code réutilisable à n'importe quel endroit. Elles sont dynamiques car elles s'adaptent aux données qu'on lui donne.

//// Différence entre falsy et truthy ////

"falsy" comprend 6 valeurs : 0, undefined, null, "", false, NAN (Not A Number).

"truthy" comprend toutes les valeurs y compris : 0, false, null, [] (tableau vide), {} (objet vide).

//// A partir de quels critères évalue t'on un code de qualité ? ////

Lisible, compréhensible, structure, maintenable.

/// A quoi sert une callback ? ////

Elle permet de ddéclencher une action après un traitement.
Elle se déclenchera quand on aura la réponse du serveur.

//// Qu'est-ce que le console.log d'un appel d'une fonction ? ////

C'est la valeur de retour.
Elle doit avoir un return.
La valeur de retour, on l'obtient en l'appelant.

Le console.log(); est bien pour le débugage.

"La fonction setTimeout" 

"Un objet" est une entité composée d'attributs.
Il est composé de propriétés (aussi appelées attributs), qui s'organisent en paires : clef / valeur.
Les paires clef/valeur sont séparées par ",".
Les clefs sont séparées des valeurs par des ":".
La clef peut renvoyer un objet {}, un tableau ou bien un booléen.

//// Pour créer une nouvelle propriété (paire clef/valeur) dans un objet, il y a 3 notations possibles : ////

1- La notation pointée : 
user.hobbies = "Vidéos Games";
console.log(user);

2- La notation qui sert à bosser avec des animaux :
user["dateOfBirth"] = "15/11/86";
console.log(user);

3- La notation dite "des clefs dynamiques" :
const key = "Languages";
user[key] = ["French", "English", "Spanish", "Japanese"];
console.log(user);

//// Quel est l'intérêt pour chacune des notations ? ////

1- La notation pointée : elle est pratique car rapide.
2- Bosser avec des animaux : elle est pratique car les animaux mettent des espaces dans les mots.
3- La notation des clefs dynamiques : elle permet de parcourir les objets.


"Une variable primitive" est 

"La méthode Object.keys" retournera un tableau contenant toutes les clefs de l'objet.

"La méthode Object.values" retournera un tableau contenant toutes les valeurs de l'objet.

"La méthode Object.entries" retournera un tableau contenant des tableaux, dans chacun desquels le premier élément sera la clef et le deuxième élément sera la valeur associée à cette clef.
Elle est idéale pour faire une boucle dans une boucle.

"Le format json" = Javascript Object Notation. C'est un format de données utilisé pour stocker et échanger des données.
Les clefs des objets doivent être entre guillements.







