// 1)

function isWorkingAgePerson(age) {
   return age >= 16 && age <=64;
}

const age = prompt ('Введіть вік кандидата');
console.log(isWorkingAgePerson(age));

// 2)

const checkMultiplicity = function(x, y) {
    let rem = x % y;
    return rem === 0;
}

const x = prompt('Введіть чисельник');
const y = prompt('Ведіть знаменник');
console.log(checkMultiplicity(x, y));