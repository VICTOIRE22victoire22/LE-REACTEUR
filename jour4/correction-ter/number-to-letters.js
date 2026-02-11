// Dictionnaires de base pour les numéros
const zero2sixteen = [
  "zéro",
  "un",
  "deux",
  "trois",
  "quatre",
  "cinq",
  "six",
  "sept",
  "huit",
  "neuf",
  "dix",
  "onze",
  "douze",
  "treize",
  "quatorze",
  "quinze",
  "seize",
];
const twenty2sixty = ["vingt", "trente", "quarante", "cinquante", "soixante"];
const hundred2thousand = ["cent", "mille"];

// Fonction pour gérer les cas spéciaux "et un" et "et onze" dans les nombres composés
const handleJoiner = (num, currentNum, value) => {
  if (
    num !== 11 &&
    currentNum > 10 &&
    (value === zero2sixteen[1] || value === zero2sixteen[11])
  ) {
    // Pour les nombres comme 21 (vingt-et-un) ou 71 (soixante-et-onze) quand le total dépasse 100
    return "et " + value;
  }

  return value;
};

// Fonction pour gérer les dizaines dans le nombre
const handleTens = (num) => {
  let res = "";

  // Ajoute un espace si nécessaire pour les nombres non ronds (101, 202, etc.)
  if (num % 100 > 0) {
    res += " ";
  }

  let currentNum = num % 100; // Nombres entre 0 et 99
  let tens = Math.floor(currentNum / 10);

  if (tens < 2) {
    if (currentNum > 16) {
      // Pour les nombres comme 17, 18, 19
      res += zero2sixteen[10] + "-" + zero2sixteen[currentNum - 10];
    } else {
      if (currentNum) {
        // Si non nul, utiliser les nombres de base ou les cas spéciaux
        res += handleJoiner(num, currentNum, zero2sixteen[currentNum]);
      }
    }
  } else if (tens >= 2 && tens < 6) {
    res += twenty2sixty[tens - 2]; // Pour les nombres 20-59
    if (currentNum % 10) {
      // Si non rond, ajouter le dernier chiffre avec un trait d'union
      res +=
        (currentNum % 10 === 1 ? " " : "-") +
        handleJoiner(num, currentNum, zero2sixteen[currentNum % 10]);
    }
  } else if (tens >= 6 && tens < 8) {
    res += twenty2sixty[6 - 2]; // Pour 60-79
    if (currentNum - 60 > 16) {
      // Pour 77-79
      res += "-" + zero2sixteen[10] + "-" + zero2sixteen[currentNum - 70];
    } else {
      // Pour 60-76
      res +=
        (currentNum === 61 || currentNum === 71 ? " " : "-") +
        handleJoiner(num, currentNum, zero2sixteen[currentNum - 60]);
    }
  } else if (tens >= 8) {
    res += zero2sixteen[4] + "-" + twenty2sixty[0]; // Pour 80-99
    if (currentNum - 80 > 16) {
      // Pour 97-99
      res += "-" + zero2sixteen[10] + "-" + zero2sixteen[currentNum - 90];
    } else {
      // Pour 80-96
      res += currentNum === 80 ? "s" : "-" + zero2sixteen[currentNum - 80];
    }
  }

  return res;
};

// Fonction pour gérer les centaines dans le nombre
const handleHundreds = (num) => {
  let res = "";

  if (num % 1000 > 0) {
    res += " ";
  }

  let currentNum = num % 1000;
  let hundreds = Math.floor(currentNum / 100);

  if (hundreds) {
    // Si on a des centaines
    res +=
      (hundreds === 1 ? "" : zero2sixteen[hundreds] + " ") +
      hundred2thousand[0];
    res += currentNum % 100 === 0 ? "s" : "";
  }

  return res;
};

// Fonction pour gérer les milliers dans le nombre
const handleThousands = (num) => {
  let thousands = Math.floor(num / 1000);

  if (!thousands) {
    return "";
  }

  return (
    (thousands === 1 ? "" : zero2sixteen[thousands] + " ") + hundred2thousand[1]
  );
};

// Fonction principale pour convertir un nombre en lettres
const numberToLetters = (num) => {
  let res = "";

  // Validation initiale du nombre
  if (num === "" || isNaN(num) || num < 0 || num > 9999 || num % 1 !== 0) {
    res += "Paramètre invalide !";
    return res;
  }

  num = parseInt(num);

  if (num === 0) {
    res += zero2sixteen[0];
    return res;
  }

  // Concaténation des milliers, centaines et dizaines
  res += handleThousands(num) + handleHundreds(num) + handleTens(num);

  // Nettoyage final des espaces
  return res.replace("  ", " ").trim();
};

// Tests
console.log(numberToLetters(1000)); // mille
console.log(numberToLetters(2000)); // deux mille
console.log(numberToLetters(21)); // vingt-et-un
console.log(numberToLetters(80)); // quatre-vingts
console.log(numberToLetters(81)); // quatre-vingt-un
console.log(numberToLetters(90)); // quatre-vingt-dix
console.log(numberToLetters(91)); // quatre-vingt-onze
console.log(numberToLetters(779)); // sept cent soixante-dix-neuf
console.log(numberToLetters(2334)); // deux mille trois cent trente-quatre
console.log(numberToLetters(300)); // trois cents