let myString = "Hello";
let myNumber = 42;
let myUndefined;

console.log(undefined);
console.log(false);
console.log(true);
console.log(NaN);
console.log(myNumber);
console.log(myString);

let sum = prompt("Введите сумму покупки:");

sum = Number(sum);

if (isNaN(sum) || sum < 0) {
    console.log("Ошибка: введите корректное число");
} else {
    let discount = 0;

    if (sum < 100) {
        discount = 0;
    } else if (sum >= 100 && sum <= 500) {
        discount = 0.05;
    } else if (sum > 500 && sum <= 1000) {
        discount = 0.10;
    } else {
        discount = 0.15;
    }

    let finalPrice = sum - sum * discount;

    finalPrice = finalPrice.toFixed(2);

    console.log("Скидка:", discount * 100 + "%");
    console.log("Итоговая сумма:", finalPrice);
}