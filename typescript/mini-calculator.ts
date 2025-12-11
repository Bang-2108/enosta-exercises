type operaters = '+' | '-' | '*' | '/';
function calculate(num1: number, num2: number, operator: operaters): number | null {
    switch (operator) {
        case '+':
            return num1 + num2;
        case '-':
            return num1 - num2;
        case '*':
            return num1 * num2;
        case '/':
            if (num2 === 0) {
                console.error("Error: Division by zero");
                return null;
            }
            return num1 / num2;
        default:
            return null;
    }
}
console.log(calculate(10, 5, '+')); 
console.log(calculate(10, 5, '-'));
console.log(calculate(10, 5, '*'));
console.log(calculate(10, 0, '/'));