for (let i = 1000; i <= 9999; i++) {
  let str = String(i);
  const tens = Number(str[2]);
  const units = Number(str[3]);
  const hundreds = Number(str[1]);
  let isDivisibleByTwoAndNine = false;
  let noDuplicates = false;
  let tensEqualsThreeTimesUnits = false;
  let isPrimeNumber = false;

  if (i % 2 === 0 && i % 9 === 0) {
    isDivisibleByTwoAndNine = true;
  }

  if (!/([0-9]).*?\1/.test(str)) {
    noDuplicates = true;
  }

  if (tens === 3 * units) {
    tensEqualsThreeTimesUnits = true;
  }

  if (hundreds === 2 || hundreds === 3 || hundreds === 5) {
    isPrimeNumber = true;
  }

  if (
    isDivisibleByTwoAndNine &&
    noDuplicates &&
    tensEqualsThreeTimesUnits &&
    isPrimeNumber
  ) {
    console.log(i);
    break;
  }
}