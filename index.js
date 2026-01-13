//Store calculation history
const calculationHistory = [];



//Function to add the history
function addtoHistory(num1, operator, num2, result) {
    const calculation = {
        operand1: num1,
        operator: operator,
        operand2: num2,
        result: result,
    }
    calculationHistory.push(calculation);
}



// Add
function add(num1, num2) {
    const result = num1 + num2;
    addtoHistory(num1, '+', num2, result);
    return result;
}


// Subtract
function subtract(num1, num2) {
    const result = num1 - num2;
    addtoHistory(num1, '-', num2, result);
    return result;
}


// Multiply
function multiply(num1, num2) {
    const result = num1 * num2;
    addtoHistory(num1, '*', num2, result);
    return result;
}
// Divide
function divide(num1, num2) {
    if (num2 === 0) {
        console.log("Error Cannot divide by zero")
        return null;
    }
    const result = num1 / num2;
    addtoHistory(num1, '/', num2, result);
    return result;
}
// Function to display history of Calculator
function displayHistory() {
    if (calculationHistory.length === 0) {
        console.log("No calculations done yet.");
        return;
    }
    console.log("=== Calculation History ===");
    calculationHistory.forEach((calc, index) => {
        console.log(
            `${index + 1}: ${calc.operand1} ${calc.operator} ${calc.operand2} = ${calc.result}`
        );
    })
};

// Tests for functionality 
console.log(add(5, 1433));
console.log(subtract(5234, 435847));
console.log(multiply(3646,128734));
console.log(divide(123123,0));
console.log(divide(13523,3));
displayHistory();
