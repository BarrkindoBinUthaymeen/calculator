// GET all the buttons from html
const numberButtons = document.querySelectorAll('.number');
const operatorButtons = document.querySelectorAll('.operator');
const equalsButton = document.getElementById('equals');
const clearButton = document.getElementById('clear');
const display = document.getElementById('display');

// SET initial variables
let num1 = null;
let num2 = null;
let sign = null;
let currentInput = "";

// Function to update display
function updateDisplay() {
    if (currentInput === "") {
        display.textContent = "0";
    } else {
        display.textContent = currentInput;
    }
}

// WHEN a number button is clicked
numberButtons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.getAttribute('data-number');

        // Prevent multiple decimal points
        if (value === '.' && currentInput.includes('.')) {
            return;
        }

        // APPEND the button value to currentInput
        currentInput += value;

        // SHOW currentInput on the display
        updateDisplay();
    });
});

// WHEN an operator (+, -, *, /) button is clicked
operatorButtons.forEach(button => {
    button.addEventListener('click', () => {
        if (currentInput === "") return;

        // SET num1 = CONVERT currentInput TO number
        num1 = parseFloat(currentInput);

        // SET sign = the operator clicked
        sign = button.getAttribute('data-operator');

        // RESET currentInput to empty string
        currentInput = "";
    });
});

// WHEN the equals (=) button is clicked
equalsButton.addEventListener('click', () => {
    if (num1 === null || sign === null || currentInput === "") {
        return;
    }

    // SET num2 = CONVERT currentInput TO number
    num2 = parseFloat(currentInput);

    let result;

    // Calculate based on the sign
    if (sign === "+") {
        result = add(num1, num2);
    } else if (sign === "-") {
        result = subtract(num1, num2);
    } else if (sign === "*") {
        result = multiply(num1, num2);
    } else if (sign === "/") {
        if (num2 === 0) {
            display.textContent = "Error";
            resetCalculator();
            return;
        }
        result = divide(num1, num2);
    }

    // SHOW result on display
    display.textContent = result;

    // RESET variables
    currentInput = result.toString();
    num1 = null;
    num2 = null;
    sign = null;
});
// WHEN the clear (C) button is clicked
clearButton.addEventListener('click', () => {
    resetCalculator();
    updateDisplay();
});

// Helper function to reset calculator
function resetCalculator() {
    num1 = null;
    num2 = null;
    sign = null;
    currentInput = "";
}

// Function Definitions
function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    return a / b;
}

// Initialize display
updateDisplay();


