function calculate(num1, num2, operator) {
    switch (operator) {
        case '+':
            return num1 + num2;
            break
        case '-':
            return num1 - num2;
            break
        case '*':
            return num1 * num2;
            break
        case '/':
            if (num2 === 0) {
                return 'Error: Division by zero';
            }   
            return num1 / num2;
            break
        default:
            return 'Error: Invalid operator';
    }
}
console.log('Result:', calculate(10, 5, '+')); 
console.log('Result:', calculate(10, 0, '-'));
console.log('Result:', calculate(10, 5, '*'));
console.log('Result:', calculate(10, 0, '/'));  
console.log('Result:', calculate(10, 5, '/'));
console.log('Result:', calculate(10, 5, '%'));
console.log('Result:', calculate(10, 3, '%'));