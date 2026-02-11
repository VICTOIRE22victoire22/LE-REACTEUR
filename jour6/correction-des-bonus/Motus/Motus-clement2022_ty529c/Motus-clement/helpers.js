const _ = require("lodash");
const clc = require("cli-color");
const player = require("play-sound")((opts = {}));
const log = require("single-line-log").stdout;

const play = (sound) => {
  player.play("./sounds/" + sound + ".wav", (err) => {
    if (err) throw err;
  });
};

const analyzeWord = (word, randomWord) => {
  let score = 0;
  const arr = [];

  /* RED LETTERS */
  const redLetters = [];

  for (let i = 0; i < word.length; i++) {
    const letter = word[i];

    if (word[i] == randomWord[i]) {
      redLetters.push(letter);
    }
  }
  /* YELLOW LETTERS */
  const yellowLetters = [];

  for (let i = 0; i < word.length; i++) {
    const letter = word[i];
    const index = _.indexOf(redLetters, letter);

    if (word[i] !== randomWord[i] && index == -1) {
      _.remove(redLetters, index);
      yellowLetters.push(letter);
    }
  }

  for (let i = 0; i < word.length; i++) {
    const letter = word[i];
    const obj = {};

    if (word[i] === randomWord[i]) {
      obj.letter = letter;
      obj.color = 1;
      randomWord[i] = "*";
      score++;
    } else if (_.indexOf(randomWord, letter) > -1) {
      const index = _.indexOf(redLetters, letter);

      if (index > -1) {
        _.remove(redLetters, index);
        obj.letter = letter;
        obj.color = 0;
      } else {
        obj.letter = letter;
        obj.color = 2;
      }
    } else {
      obj.letter = letter;
      obj.color = 0;
    }
    arr.push(obj);
  }

  return { arr, score };
};

const showLettersOneByOne = (win, word, playAgain) => {
  const progressiveWord = [];

  for (let i = 0; i < word.length; i++) {
    const obj = {};

    if (word[i].color == 1) {
      obj.letter = clc.bgRed(word[i].letter);
      obj.sound = "letterOk";
      progressiveWord.push(obj);
    } else if (word[i].color == 2) {
      obj.letter = clc.black.bgYellow(word[i].letter);
      obj.sound = "letterAlmostOk";
      progressiveWord.push(obj);
    } else {
      obj.letter = clc.black.bgWhite(word[i].letter);
      obj.sound = "letterNotOk";
      progressiveWord.push(obj);
    }
  }

  printWord(progressiveWord, win, playAgain);
};

const printWord = (progressiveWord, win, playAgain) => {
  let i = 0;
  let word = "";

  const loop = setInterval(() => {
    word += progressiveWord[i].letter;

    log(word);
    play(progressiveWord[i].sound);

    i++;

    if (i == progressiveWord.length) {
      log((word += "\n"));
      if (win) {
        playAgain(false);
      } else {
        playAgain(true);
      }
      clearInterval(loop);
    }
  }, 400);
};

/* function animateWord(word, bravo) {
  var animCounter = 20;
  for 
  var loop = setInterval(function() {
    if (animCounter) {
      clearInterval(loop);
    }
  }, 100);
} */

module.exports = { play, analyzeWord, showLettersOneByOne /* , animateWord */ };
