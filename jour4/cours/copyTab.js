const tab = ["Alexis"];

const tab2 = tab;

tab.push("Lucas");

console.log(tab2);

console.log(tab === tab2); // true

const tab3 = ["Tom"];
const tab4 = ["Tom"];

console.log(tab3 === tab4); // false
