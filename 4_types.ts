// 4. Напишите программу, которая выводит на экран числа от 1 до 100, кратные 3 или 5.

function printMultiples(): void {
    for (let i = 1; i <= 100; i++) {
        if (i % 3 === 0 || i % 5 === 0) {
            console.log(i);
        }
    }
}

printMultiples();