const createAccount = (name, func) => {
  // simulons la création d'un compte
  console.log("Le compte de " + name + " est en cours de création... .. .");
  // les données de l'utilisateur sont envoyées au serveur
  // la base de données les traite
  // répond au serveur
  // qui nous répond
  const serverResponse = "failed";

  // et si tout s'est bien passé ou pas, le compte est créé ou pas

  // la fonction func est appelée sur la ligne ci-dessous
  // dans notre exemple, il s'agira de afterCreation
  // elle aura donc besoin de 2 arguments : la valeur de  firstName (name) et la valeur de response (serverResponse)
  return func(name, serverResponse);
};

const afterCreation = (firstName, response) => {
  if (response === "success") {
    return "Le compte de " + firstName + " a bien été créé.";
  } else {
    return "Un problème est survenu";
  }
};

console.log(createAccount("Xavier", afterCreation));
