const hoursToLetters = (hour, minutes) => {
  let wordHour;
  let tab = [
    "midnight",
    "one",
    "two",
    "three",
    "four",
    "five",
    "six",
    "seven",
    "height",
    "nine",
    "ten",
    "eleven",
    "midday"
  ];
  
  if (0 <= minutes && minutes <= 30) {
    wordHour = tab[hour];
  } else {
    if (hour < 12) {
      wordHour = tab[hour + 1];
    } else {
      wordHour = tab[0];
    }
  }

  return wordHour;
};

const minutesToLetters = minutes => {
  let wordMinutes;
  let tab = [
    "one",
    "two",
    "three",
    "four",
    "five",
    "six",
    "seven",
    "height",
    "nine",
    "ten",
    "eleven",
    "twelve",
    "thirteen",
    "fourteen",
    "quarter",
    "sixteen",
    "seventeen",
    "eighteen",
    "nineteen",
    "twenty",
    "twenty one",
    "twenty two",
    "twenty three",
    "twenty four",
    "twenty five",
    "twenty six",
    "twenty seven",
    "twenty eight",
    "twenty nine",
    "half"
  ];

  if (0 < minutes && minutes < 30 && minutes !== 15) {
    if (minutes === 1) {
      wordMinutes = tab[minutes - 1] + " minute past ";
    } else {
      wordMinutes = tab[minutes - 1] + " minutes past ";
    }
  } else if (minutes === 15 || minutes === 30) {
    wordMinutes = tab[minutes - 1] + " past ";
  } else if (minutes === 45) {
    wordMinutes = tab[60 - minutes - 1] + " to ";
  } else if (minutes === 0) {
    wordMinutes = " o' clock";
  } else {
    wordMinutes = tab[60 - minutes - 1] + " minutes to ";
  }

  return wordMinutes;
};

function talkingClock(str) {
  let tab = str.split(":");
  let hour = Number(tab[0]);
  let minutes = Number(tab[1]);
  let result = "";

  if (minutes === 0) {
    result = result + hoursToLetters(hour, minutes) + minutesToLetters(minutes);
  } else {
    result = result + minutesToLetters(minutes) + hoursToLetters(hour, minutes);
  }

  return result;
}

console.log(talkingClock("00:30")); // devra afficher `half past midnight`
console.log(talkingClock("03:00")); // devra afficher `three o' clock`
console.log(talkingClock("01:44")); // devra afficher `sixteen minutes to two`
console.log(talkingClock("11:55")); // devra afficher `five minutes to midday`
console.log(talkingClock("9:45")); // devra afficher `quarter to ten`
console.log(talkingClock("3:15")); // devra afficher `quarter past three`
console.log(talkingClock("8:30")); // devra afficher `half past height`
console.log(talkingClock("6:50")); // devra afficher `ten minutes to seven`
console.log(talkingClock("11:59")); // devra afficher `one minutes to midday`