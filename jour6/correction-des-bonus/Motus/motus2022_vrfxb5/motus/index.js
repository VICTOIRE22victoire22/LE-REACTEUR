console.log(" _  _   __  ____  _  _  ____");
console.log("( \\/ ) /  \\(_  _)/ )( \\/ ___)");
console.log("/ \\/ \\(  O ) )(  ) \\/ (\\___ \\");
console.log("\\_)(_/ \\__/ (__) \\____/(____/");

const prompt = require("prompt");
const words = require("./words.json");
const _ = require("lodash");
const colors = require("colors");
const player = require("play-sound")();
let counter = 6;
let currWord = 0;
const wordLength = parseInt(process.argv[2]);
const guessWord = [];
let win = false;
const patt = /^([a-zA-Z]+)$/;

prompt.delimiter = "";
prompt.message = "";

const replaceSpec = (str) => {
  str = str.toLowerCase();
  str = str.replace(/[éèêë]/g, "e");
  str = str.replace(/[àâä]/g, "a");
  str = str.replace(/[îï]/g, "i");
  str = str.replace(/[ôö]/g, "o");
  str = str.replace(/[ùûü]/g, "u");
  str = str.replace(/[ç]/g, "c");
  str = str.toUpperCase();

  return str;
};

const wait = (ms) => {
  const start = new Date().getTime();
  let end = start;

  while (end < start + ms) {
    end = new Date().getTime();
  }
};

const count = (char, string) => {
  let count = 0;

  for (let i = 0; i < string.length; i++) {
    if (char === string[i]) {
      count++;
    }
  }

  return count;
};

const wordsArr = [];

for (let key in words) {
  const entry = words[key].label;

  if (entry.length === wordLength) {
    if (
      entry.indexOf("'") === -1 &&
      entry.indexOf(" ") === -1 &&
      entry.indexOf("-") === -1
    ) {
      wordsArr.push(words[key].label);
    }
  }
}

const mysWord = replaceSpec(wordsArr[_.random(0, wordsArr.length - 1)]);
const guesses = [];

for (let i = 0; i < wordLength; i++) {
  if (i === 0) {
    guessWord.push(mysWord[i]);
  } else {
    guessWord.push("*");
  }
}

const motus = () => {
  console.log("\nMot mystère: " + guessWord.join(""));

  if (win === true) {
    console.log("\nC'est gagné!");

    player.play("./sounds/win.wav", (err) => {
      if (err) {
        throw err;
      }
    });
  } else if (counter === 0) {
    console.log("C'est perdu...");
    console.log("Le mot mystère était: " + mysWord + "...");

    player.play("./sounds/lose.wav", (err) => {
      if (err) {
        throw err;
      }
    });
  } else {
    console.log("\nIl vous reste " + counter + " essais.\n");

    prompt.start();

    prompt.get(
      {
        properties: {
          input: {
            description:
              "Veuillez entrer un mot de " + wordLength + " lettres:",
          },
        },
      },
      (err, user) => {
        const input = replaceSpec(user.input);
        if (input.length !== mysWord.length) {
          console.log(
            "\nVotre mot comporte " +
              input.length +
              " lettres au lieu de " +
              mysWord.length +
              "."
          );
          console.log("\nRéessayez!");

          motus();
        } else {
          let numCheck = false;

          for (let j = 0; j < input.length; j++) {
            if (isNaN(input[j]) === false) {
              numCheck = true;
            }
          }
          if (numCheck === true) {
            console.log(
              "\nVotre proposition ne peut pas comporter de chiffres."
            );
            console.log("\nRéessayez!");

            motus();
          } else if (patt.test(input) === false) {
            console.log(
              "\nVotre proposition ne peut pas comporter de caractères spéciaux."
            );
            console.log("\nRéessayez!");
            motus();
          } else {
            const colorArray = [];
            guesses[currWord] = [];

            for (let i = 0; i < input.length; i++) {
              if (input[i] === mysWord[i]) {
                guesses[currWord][i] = input[i].red.bold;
                guessWord[i] = input[i];
                colorArray[i] = "red";
              }
            }
            for (let m = 0; m < input.length; m++) {
              if (
                guesses[currWord][m] === undefined &&
                count(input[m].yellow.bold, guesses[currWord]) +
                  count(input[m].red.bold, guesses[currWord]) <
                  count(input[m], mysWord) &&
                count(input[m], mysWord) > 0
              ) {
                guesses[currWord][m] = input[m].yellow.bold;
                colorArray[m] = "yellow";
              } else if (guesses[currWord][m] === undefined) {
                guesses[currWord][m] = input[m];
                colorArray[m] = "white";
              }
            }
            console.log("");

            for (let l = 0; l < guesses.length - 1; l++) {
              console.log(guesses[l]);
            }
            for (let k = 0; k < guesses[currWord].length; k++) {
              // animation et sons
              process.stdout.write(guesses[currWord][k]); // permet d'afficher les caractères sur la même ligne
              if (colorArray[k] === "red") {
                const audio1 = player.play("./sounds/valid.wav", (err) => {});
                wait(250);
                audio1.kill();
              } else if (colorArray[k] === "yellow") {
                const audio2 = player.play(
                  "./sounds/misplaced.wav",
                  (err) => {}
                );
                wait(250);
                audio2.kill();
              } else {
                const audio3 = player.play("./sounds/wrong.wav", (err) => {});
                wait(250);
                audio3.kill();
              }
            }

            guesses[currWord] = guesses[currWord].join("");

            if (input === mysWord) {
              win = true;
            }

            console.log("");

            counter--;
            currWord++;

            motus();
          }
        }
      }
    );
  }
};

motus();
