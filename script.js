const add = (a, b) => a + b;
const subtract = (a, b) => a - b;
const multiply = (a, b) => a * b;
const divide = (a, b) => a / b;

let num1 = "";
let num2 = "";
let operator = "";

function operate(num1, num2, operator) {
    switch (operator) {
        case "+":
            return add(num1, num2)
        case "−":
            return subtract(num1, num2);
        case "×":
            return multiply(num1, num2);
        case "÷":
            return divide(num1, num2);
    }
}

function handleClick(userInput) {
    const input = checkInput(userInput);

    if (input >= 0 && input <= 9 && operator == "") {
        const inputText = String(input);
        num1 += inputText;
    } else if (input >= 0 && input <= 9 && operator !== "") {
        const inputText = String(input);
        num1 += inputText;
    } else if (input === "+" && operator !== "" || input === "−" && operator !== "" || input === "×" && operator !== "" || input === "÷" && operator !== "") {
        operator = input;
    } else if (input === "+" || input === "−" || input === "×" || input === "÷") {
        num2 = num1;
        num1 = "";
        operator = input;
    } else if (input === "C") {
        num1 = "";
        num2 = "";
        operator = "";
    } else if (input === "⌫") {
        num1 = num1.slice(0, -1);
    } else if (input === "=") {
        num1 = Number(num1);
        num2 = Number(num2);

        const result = operate(num2, num1, operator)
        num1 = String(result);
        num2 = "";
        operator = "";
    }

    updateDisplay()

}

function addEventsToButtons() {
    const buttons = document.querySelectorAll(".button");
    buttons.forEach(button => {
        button.addEventListener("click", (e) => {
            handleClick(e.target.textContent);
        });
    });
}

function checkInput(input) {
    if (!isNaN(input)) {
        return Number(input);
    }
    return input;
}

function updateDisplay() {
    const num1Text = document.querySelector(".num1")
    const num2Text = document.querySelector(".num2")
    const operatorText = document.querySelector(".operator")
    num1Text.textContent = num1;
    num2Text.textContent = num2;
    operatorText.textContent = operator;
}

addEventsToButtons();
