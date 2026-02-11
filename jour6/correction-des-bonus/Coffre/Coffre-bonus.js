for (let i = 1000000; i <= 9999999; i++) {
  let str = String(i);
  const tab = str.split("");
  const first4NumbersinArray = tab.slice(0, 4);
  const first4NumbersinString = first4NumbersinArray.join("");
  const tens = Number(str[5]);
  const units = Number(str[6]);
  const hundreds = Number(str[4]);
  const firstNumber = Number(str[0]);
  let isDivisibleByTwoAndNine = false;
  let noDuplicates = false;
  let tensEqualsThreeTimesUnits = false;
  let isPrimeNumber = false;
  let first4NumbersAreGrowing = false;
  let firstNumberIs1 = false;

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
    first4NumbersinArray.sort((a, b) => a - b).join("") ===
    first4NumbersinString
  ) {
    first4NumbersAreGrowing = true;
  }

  if (firstNumber === 1) {
    firstNumberIs1 = true;
  }

  if (
    isDivisibleByTwoAndNine &&
    noDuplicates &&
    tensEqualsThreeTimesUnits &&
    isPrimeNumber &&
    first4NumbersAreGrowing &&
    firstNumberIs1
  ) {
    console.log(i);
    break;
  }
}