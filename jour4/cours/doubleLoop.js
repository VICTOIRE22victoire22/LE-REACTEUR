const teachers = ["Tom", "Lucas", "Gwendoline", "Alexis"];

for (let i = 0; i < teachers.length; i++) {
  console.log(teachers[i]); // Tom, puis Lucas, etc...
  let currentTeacher = teachers[i];
  for (let j = 0; j < currentTeacher.length; j++) {
    console.log(currentTeacher[j]);
  }
}
