// 1)
/*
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
*/
// 3)

/*
function isTriangle(a, b, c) {
    return a > 0 && b > 0 && c > 0 && a + b > c && 
    b + c > a && a + c > b;
}

const a = prompt('Введіть довжину першої сторони');
const b = prompt('Введіть довжину другої сторони');
const c = prompt('Введіть довжину третьої сторони');
console.log(isTriangle(a, b, c));
*/

function isTriangle(a, b, c) {
    let result = '';
    if (a > 0 && b > 0 && c > 0 && a + b > c && b + c > a && a + c > b) {
        result = 'існує';
    } else result = 'не існує';
    return /*console.log(typeof(a), typeof(b), typeof(c), a + b > c, b + c > a, a + c > b);*/console.log('Трикутник із довжиною сторін', a, b, c, result);
    
}

const a = Number(prompt('Введіть довжину першої сторони'));
const b = Number(prompt('Введіть довжину другої сторони'));
const c = Number(prompt('Введіть довжину третьої сторони'));
isTriangle(a, b, c);