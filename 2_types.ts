// 2. Напишите программу, которая запрашивает у пользователя число и выводит на экран таблицу умножения для этого числа от 1 до 10.

function multiplicationTable(): void {
    const userInput: string | null = prompt("Введите число:");
    
    const num: number = userInput ? parseFloat(userInput) : NaN;

    if (isNaN(num)) {
        console.log("Ошибка: введите корректное число.");
        return;
    }

    console.log(`Таблица умножения для числа ${num}:`);

    for (let i = 1; i <= 10; i++) {
        console.log(`${num} * ${i} = ${num * i}`);
    }
}

multiplicationTable();