const add = (a, b) => a + b;
const subtract = (a, b) => a - b;
const multiply = (a, b) => a * b;
const divide = (a, b) => a / b;

let num1 = "";
let num2 = "";
let operator = "";
let calculated = false;

addEventsToButtons();

function operate() {
    num1 = Number(num1);
    num2 = Number(num2);
    let result;
    switch (operator) {
        case "+":
            result = add(num2, num1)
            break;
        case "−":
            result = subtract(num2, num1);
            break;
        case "×":
            result = multiply(num2, num1);
            break;
        case "÷":
            if (num1 <= 0) {
                return alert("Sorry, you cant divide by 0");
            };
            result = divide(num2, num1);
            break;
    }
    num1 = String(result);
    num2 = "";
    operator = "";
}

function handleClick(userInput) {
    const input = checkInput(userInput);

    if (calculated) {
        clearEverything();
        calculated = false;
    }

    if (input >= 0 && input <= 9 && operator == "") {
        const inputText = String(input);
        num1 += inputText;
    } else if (input >= 0 && input <= 9 && operator !== "") {
        const inputText = String(input);
        num1 += inputText;
    } else if (input === "+" && operator !== "" || input === "−" && operator !== "" || input === "×" && operator !== "" || input === "÷" && operator !== "") {
        operate();
        operator = input;
        num2 = num1;
        num1 = "";
    } else if (input === "+" || input === "−" || input === "×" || input === "÷") {
        num2 = num1;
        num1 = "";
        operator = input;
    } else if (input === "C") {
        clearEverything()
    } else if (input === "⌫") {
        num1 = num1.slice(0, -1);
    } else if (input === ".") {
        if (num1.includes(".")) return alert("Sorry, you can't do that");
        num1 += "."
    } else if (input === "=") {
        operate();
        calculated = true;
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

function clearEverything() {
    num1 = "";
    num2 = "";
    operator = "";
}