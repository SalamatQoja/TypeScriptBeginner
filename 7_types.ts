// . Напишите функцию, которая принимает число и возвращает его факториал.

function factorial(n: number): number {
    if (n < 0) {
        throw new Error("Факториал отрицательного числа не определен.");
    }
    return n === 0 ? 1 : n * factorial(n - 1);
}

console.log(factorial(5));
console.log(factorial(0)); 