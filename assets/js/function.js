// 1)

function isWorkingAgePerson(age) {
   return age >= 16 && age <=64;
}

console.log(isWorkingAgePerson(20));

// 2)

/**
 * Перевіряє чи ділится перше число на друге без залишку 
 * @param {number} x - чисельник
 * @param {number} y - знаменник
 * @returns {boolean} резулльтат перевірки
 */
const checkMultiplicity = function(x, y) {
    return x % y === 0;
}

console.log(checkMultiplicity(4, 2));

// 3)


function isTriangle(a, b, c) {
    return a > 0 && b > 0 && c > 0 && a + b > c && 
    b + c > a && a + c > b;
}

console.log(isTriangle(2, 2, 3));

// 4(1))
/*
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
*/

// 4(2))

/**
 * Повертає площу поврехні фігури, параметри та розміри якої задані
 * @param {number} dim - Розмірність фігури: 1 - пласка, 2 - об'ємна.
 * @param {number} type - Тип фігури. Для пласких: 1 - трикутник, 2 - прямокутник. Для об'ємних: 1 - конус, 2 - паралелограм.
 * @param {number} xx - трикутник - 1 сторона; прямокутник - 1 сторона; конус - радіус основи; паралелограм - довжина.
 * @param {number} yy - трикутник - 2 сторона; прямокутник - 2 сторона; конус - висота; паралелограм - ширина.
 * @param {number} zz - трикутник - 3 сторона; квадрат - не використовуємо; конус - не використовуємо; паралелограм - висота.
 * @returns {number} - Площа поверхні фігури. 
 */
const surfaceArea = function(dim, type, xx, yy, zz) {
    let area = 0;
        function tringle(xx, yy, zz) {
            const p = (xx + yy + zz) / 2;
            area = Math.sqrt(p * (p - xx) * (p - yy) * (p - zz));
        }

        function rectangle(xx, yy) {
            area = xx * yy;
        }

        function cone(xx, yy) {
            const pi = Math.PI;
            area = pi * xx * (xx + Math.sqrt(xx * xx + yy * yy));
        }

        function parallelepiped(xx, yy, zz) {
            area = 2 * ( xx * yy + yy * zz + xx * zz);
        }
    if (dim === 1 && type === 1) {
        if (xx > 0 && yy > 0 && zz > 0 && xx + yy > zz && yy + zz > xx && xx + zz > yy) { 
            tringle(xx, yy, zz);
        } else {
            alert('Фігура не є трикутником, перевірте введені параметри');    
        }   
    } else if (dim === 1 && type === 2) {
        if (xx > 0 && yy > 0) {
            rectangle(xx, yy);
        } else {
            alert('Фігура не є прямокутником, перевірте введені параметри');
        }
    } else if (dim === 2 && type === 1) {
        if (xx > 0 && yy > 0) {
            cone(xx, yy);
        } else {
            alert('Фігура не є конусом, перевірте введені параметри');
        }
    } else if (dim === 2 && type === 2) {
        if (xx > 0 && yy > 0 && zz > 0) {
            parallelepiped(xx, yy, zz);
        } else {
            alert('Фігура не є паралелограмом, перевірте введені параметри');
        }    
    } else {
        alert ('Для заданої фігури розрахунок площі не передбачений, перевірте введені параметри');
    }
    return area;  
}

console.log(surfaceArea(2,2,1,1,1));

// 5)

function isSimple(n) {
    let i = 1;
    let k = 0;
    while (i <= n) {
        if (n % i === 0) {
            k++;
        }
        i++;
    } 
    return k === 2;
}

console.log(isSimple(111));

// 6)

function itemCard (name, descrip, price, newPrice, ref="https://cdn-icons-png.flaticon.com/512/1170/1170679.png") {
    
    document.write('<article style="width: 400px; text-align: center; border: 1px solid black; padding: 10px">');
        document.write(`<img src=${ref} alt="фото_товару" style="width: 100%">`);
        document.write(`<h2>${name}</h2>`);
        document.write(`<p>${descrip}</p>`);

        if (price > newPrice) {
            document.write(`<p style="text-decoration: line-through">Стара ціна: ${price}</p>`);
            document.write(`<p>Знижка: ${Math.round(((price - newPrice) / price) * 100)}%</p>`);
            document.write(`<p>Нова ціна: ${newPrice}</p>`);
        } else {
            document.write(`<p>Ціна: ${price}</p>`);
        }
    document.write('</article>');
}

itemCard ("Молоток", "Корисна річ", 100, 23, "https://media.istockphoto.com/id/1410516081/photo/silver-hammer-with-nail-puller-and-rubbery-handle-isolated-black-and-white-photo.jpg?b=1&s=612x612&w=0&k=20&c=K3qfTBrjL7Xz7N3Tfzv3zKQ9RDW9ToiR4gGde3F74gs=");


