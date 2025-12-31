//  Напишите программу, которая выводит на экран числа от 100 до 1 с шагом в -5.

function printNumbers(): void {
    for (let i = 100; i >= 1; i -= 5) {
        console.log(i);
    }
}

printNumbers();