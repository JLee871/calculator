const operators = new Set(["+", "-", "*", "/"])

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

let operator, firstNum, secondNum
let lastPushedEqual = false
const display = document.querySelector(".display")
display.textContent = 0
firstNum = 0
operator = null

//Update display when pressing a number button
const numberButtons = document.querySelectorAll(".number")
numberButtons.forEach(button => {
    button.addEventListener("click", () => {
        display.textContent === "0" || operator !== null || lastPushedEqual ? display.textContent = button.textContent : display.textContent += button.textContent;
    })
})

//Clears the display and saved variables in the calculator
const clearButton = document.querySelector(".clear")
clearButton.addEventListener("click", () => {
    display.textContent = 0
    operator = firstNum = secondNum = null
})