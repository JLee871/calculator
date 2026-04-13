const operators = new Set(["+", "-", "*", "/"])
let operator, firstNum, secondNum

function add(a, b) {
    return a + b
}

function subtract(a, b) {
    return a - b
}

function multiply(a, b) {
    return a * b
}

function divide(a, b) {
    return a / b
}

function operate(operator, a, b) {
    switch (operator) {
        case "+":
            return add(a, b)
        case "-":
            return subtract(a, b)
        case "*":
            return multiply(a, b)
        case "/":
            return divide(a, b)
        default:
            return "ERROR"
    }
}

const display = document.querySelector(".display")
const numberButtons = document.querySelectorAll(".number")
display.textContent = 0
numberButtons.forEach(button => {
    button.addEventListener("click", () => {
        display.textContent === "0" ? display.textContent = button.textContent : display.textContent += button.textContent;
    })
})