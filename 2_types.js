// 2. Напишите программу, которая запрашивает у пользователя число и выводит на экран таблицу умножения для этого числа от 1 до 10.
function multiplicationTable() {
    var userInput = prompt("Введите число:");
    var num = userInput ? parseFloat(userInput) : NaN;
    if (isNaN(num)) {
        console.log("Ошибка: введите корректное число.");
        return;
    }
    console.log("\u0422\u0430\u0431\u043B\u0438\u0446\u0430 \u0443\u043C\u043D\u043E\u0436\u0435\u043D\u0438\u044F \u0434\u043B\u044F \u0447\u0438\u0441\u043B\u0430 ".concat(num, ":"));
    for (var i = 1; i <= 10; i++) {
        console.log("".concat(num, " * ").concat(i, " = ").concat(num * i));
    }
}
multiplicationTable();
