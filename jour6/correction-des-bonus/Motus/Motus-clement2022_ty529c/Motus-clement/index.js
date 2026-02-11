/* IMPORT LIBS */
const Prompt = require("prompt-base");
const _ = require("lodash");
const clc = require("cli-color");

/* CONFIG FILE */
const config = require("./config");

/* WORDS FILE */
const words = require("./words.json");

/* HELPERS FUNCTIONS */
const { play, analyzeWord, showLettersOneByOne } = require("./helpers");

/* GAME PARAMS */
let counter;
let randomWord;

const startGame = () => {
  console.log(config.motus);
  counter = 6;

  /* RANDOM POSITION IN DICTIONNARY ARRAY */
  const randomPosition = _.random(dictionnary.length + 1);
  randomWord = formatSpecialChars(
    dictionnary[randomPosition]
  ).toLocaleUpperCase();
  //randomWord = "ABCCD";
  //randomWord = "CONVERSATION";
  /* DEBUG PROGRAM */
  let stars = "";

  for (let i = 0; i < randomWord.length - 1; i++) {
    stars += "*";
  }

  console.log(
    config.debug
      ? "[DEBUG MODE] LE MOT À TROUVER EST : " + randomWord + "\n"
      : "TROUVEZ LE MOT SUIVANT : " + randomWord[0] + stars + "\n"
  );

  askWord();
};

/* CREATE A DICTIONNARY */
const dictionnary = [];

/* FORMAT SPECIAL CHARS */
const formatSpecialChars = (str) => {
  str = str.toLowerCase();
  str = str.replace(/à/g, "a");
  str = str.replace(/â/g, "a");
  str = str.replace(/ç/g, "c");
  str = str.replace(/è/g, "e");
  str = str.replace(/é/g, "e");
  str = str.replace(/ê/g, "e");
  str = str.replace(/î/g, "i");
  str = str.replace(/ï/g, "i");
  str = str.replace(/ô/g, "o");
  str = str.replace(/ù/g, "u");
  str = str.replace(/û/g, "u");

  return str.toLocaleUpperCase();
};

/* ITERATE THROUGH JSON FILE AND KEEP ONLY 4 OR MORE LETTERS WORDS */
for (let i = 0; i < words.length; i++) {
  if (words[i].label.length == config.wordLength) {
    dictionnary.push(words[i].label);
  }
}

/* IN CASE USER LOST */
const youLoose = (message) => {
  askWordPrompt.mute();
  askWordPrompt.end();

  console.log("\r\n" + message + "\n");

  play("loose");
};

/* IN CASE USER WON */
const youWin = (message) => {
  askWordPrompt.mute();
  askWordPrompt.end();

  console.log("\r\n" + message + "\n");

  play("applause");
};

/* COUNTER LEFT */
const sayCounterleft = () => {
  console.log("-- IL VOUS RESTE " + counter + " COUPS...");
};

const askWordPrompt = new Prompt({
  name: "word",
  message: "Proposez un mot de " + config.wordLength + " lettres :",
});

const askWord = () => {
  sayCounterleft();
  /* USER HAS NOT GIVEN ANSWER YET */
  let hasGivenAnswer = false;
  /* TIMER */
  const tictac = setTimeout(() => {
    if (!hasGivenAnswer) {
      youLoose("TROP TARD ! IL FALLAIT DEVINER : " + randomWord);
    } else {
      /* USER HAS GIVEN ANSWER, SO CANCEL TICTAC */
      clearTimeout(tictac);
    }
  }, config.time);
  /* PROMPT */
  askWordPrompt.ask((word) => {
    /* USER HAS GIVEN ANSWER, SO CANCEL TICTAC */
    clearTimeout(tictac);

    const result = analyzeWord(word.toLocaleUpperCase(), randomWord);

    if (result.score === randomWord.length) {
      showLettersOneByOne(true, result.arr, (playAgain) => {
        //animateWord(randomWord);
        youWin("VOUS AVEZ GAGNÉ !");
      });
    } else if (counter == 0) {
      youLoose("VOUS AVEZ PERDU ! IL FALLAIT DEVINER : " + randomWord);
    } else if (word.length != randomWord.length) {
      youLoose(
        "VOUS AVEZ PERDU (NOMBRE DE LETTRES) ! IL FALLAIT DEVINER : " +
          randomWord
      );
    } else {
      showLettersOneByOne(false, result.arr, (playAgain) => {
        askWord();
      });
    }
    counter--;
  });
};

startGame();
