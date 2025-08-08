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

const a = Number(prompt('Введіть довжину першої сторони'));
const b = Number(prompt('Введіть довжину другої сторони'));
const c = Number(prompt('Введіть довжину третьої сторони'));
console.log(isTriangle(a, b, c));
*/
/*
function isTriangle(a, b, c) {
    let result = '';
    if (a > 0 && b > 0 && c > 0 && a + b > c && b + c > a && a + c > b) {
        result = 'існує';
    } else result = 'не існує';
    return console.log('Трикутник із довжиною сторін', a, b, c, result);
    
}

const a = Number(prompt('Введіть довжину першої сторони'));
const b = Number(prompt('Введіть довжину другої сторони'));
const c = Number(prompt('Введіть довжину третьої сторони'));
isTriangle(a, b, c); */

// 4)

const surfaceArea = function(dim) {
    let area = 0;
    if(dim === 1) {
        let form1 = Number(prompt('Зазначте тип фігури: 1 - трикутник, 2 - прямокутник'));
        if(form1 === 1) {
            const aTr = Number(prompt('Введіть довжину першої сторони'));
            const bTr = Number(prompt('Введіть довжину другої сторони'));
            const cTr = Number(prompt('Введіть довжину третьої сторони'));
            const p = (aTr + bTr + cTr)/2;
            area = Math.sqrt(p * (p - aTr) * (p - bTr) * (p - cTr));
        } else {
            const aRe = Number(prompt('Введіть довжину першої сторони'));
            const bRe = Number(prompt('Введіть довжину другої сторони'));
            area = aRe * bRe;
        } 
    } else if(dim === 2) {
        let form2 = Number(prompt('Зазначте тип фігури: 1 - конус, 2 - паралелепіпед'));
        if (form2 === 1) { 
            const r = Number(prompt('Введіть радіус основи конуса'));
            const h = Number(prompt('Введіть висоту конуса'));
            const pi = Math.PI;
            area = pi * r * (r + Math.sqrt(r * r + h * h));
        } else {
            const length = Number(prompt('Введіть довжину паралелограма'));
            const widht = Number(prompt('Введіть ширину паралелограма')); 
            const height = Number(prompt('Введіть висоту паралелограма'));
            area = 2 * ( length * widht + widht * height + length * height)
        }
    }    
    return area;
}
const dim = Number(prompt("Введітть тип фігури: 1 - пласка, 2 - об'ємна"));
console.log(surfaceArea(dim));