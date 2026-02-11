const alienNumerals = (num) => {
  const codex = { ð: 1000, Æ: 500, þ: 100, Ŧ: 50, ŧ: 10, Ð: 5, ŋ: 1 };
  let newNum = "";

  for (let i = num; i > 0; i--) {
    const codexKeys = Object.keys(codex);

    for (let j = 0; j < codexKeys.length; j++) {
      const codexKey = codexKeys[j];
      const codexValue = codex[codexKey];

      if (codexValue <= num) {
        newNum += codexKey;
        num -= codexValue;
        j = codexKeys.length;
      }
    }
  }

  return newNum;
};

console.log(alienNumerals(33));
// Must returns "ŧŧŧŋŋŋ"

console.log(alienNumerals(404));
// Must returns "þþþþŋŋŋŋ"

console.log(alienNumerals(555));
// Must returns "ÆŦÐ"

console.log(alienNumerals(696));
// Must returns "ÆþŦŧŧŧŧÐŋ"

console.log(alienNumerals(1337));
// Must returns "ðþþþŧŧŧÐŋŋ"

console.log(alienNumerals(2345));
// Must returns "ððþþþŧŧŧŧÐ"

console.log(alienNumerals(3500));
// Must returns "ðððÆ"