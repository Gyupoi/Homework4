let hello = 1;

while (hello <= 2) {
    console.log('Привет');
    hello++
}



let z = 1 ;

while (z <= 5) {
    console.log(z);
    z++
}



let y = 7;

while (y >= 7) {
    if (y == 23) {
        break;
    }
    console.log(y)
    y++
}



const obj = {
    "Коля": '200',
    "Вася": '300',
    "Петя": '400'
}

for (const key in obj) {
    console.log(`${key}: ${obj[key] + '$'}`);
}



let n = 1000;

let num = 0;

while (n >= 50) {
    n = n / 2;
    num++;
}

console.log("Результат:", n);
console.log("Количество итераций:", num);