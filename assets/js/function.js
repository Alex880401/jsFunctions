// 1)

function isWorkingAgePerson(age) {
   return age >= 16 && age <=64;
}

const age = prompt ('Введіть вік кандидата');
console.log(isWorkingAgePerson(age));