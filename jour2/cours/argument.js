// au moment de la déclaration, on peut ajouter un (ou plusieurs) paramètre(s) à cette fonction :

const sayName = (name) => {
  console.log(name);
};

// au moment de l'appel, si aucun argument n'est précisé, alors le paramètre sera undefined :
sayName("Lucas");
sayName("Tom");
