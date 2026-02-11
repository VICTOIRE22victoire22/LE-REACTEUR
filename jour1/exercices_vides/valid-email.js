// Dans cet exercice, vous devrez vérifier si un email est valide. On considèrera comme valide un email contenant le caractère @.

// Copiez / collez ce code dans le fichier :

const email = "nono@lereacteur.io";
let valid = false

// début de votre code

for (let i = 0; i < email.length; i++) {
    if(email[i] === "@") {
        valid = true;
    }
}

// fin de votre code

console.log(valid);

//Attention !
//Vous ne pouvez écrire du code qu'entre les deux commentaires.

//Résultat attendu dans le terminal (la console) :

//true

//Information
//Pensez à vérifier votre code en enlevant le caractère @ de l'adresse. La console devra alors afficher false.