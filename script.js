const operators = new Set(["+", "-", "*", "/"])
const formatter = new Intl.NumberFormat('en-US', {
    maximumFractionDigits: 8,
    maximumSignificantDigits: 8
})

function add(a, b) {
    return Number(a) + Number(b)
}

function subtract(a, b) {
    return Number(a) - Number(b)
}

function multiply(a, b) {
    return Number(a) * Number(b)
}

function divide(a, b) {
    return Number(a) / Number(b)
}

function operate(operator, a, b) {
    if (!b) {
        return a
    }

    //Formatter adds commas that need to be removed before parsing
    a = a.replaceAll(',','')
    b = b.replaceAll(',','')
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
            return a
    }
}

//Stores calculator variables
let operator, firstNum, secondNum
//Boolean for whether the previous button press was an operator or equals
let lastPushedSpecial = false
const display = document.querySelector("span")
display.textContent = 0

//Update display when pressing a number button
const numberButtons = document.querySelectorAll(".number")
numberButtons.forEach(button => {
    button.addEventListener("click", () => {
        display.textContent === "0" || lastPushedSpecial ? display.textContent = button.textContent : display.textContent += button.textContent;
        lastPushedSpecial = false
    })
})

//Clears the display and saved variables in the calculator
const clearButton = document.querySelector(".clear")
clearButton.addEventListener("click", () => {
    display.textContent = 0
    operator = firstNum = secondNum = null
    lastPushedSpecial = false
})

//Logic for when operator button is pushed
const operatorButtons = document.querySelectorAll(".operator")
operatorButtons.forEach(button => {
    button.addEventListener("click", () => {
        //If the last pushed button was an operator then just update without doing a calculation
        if (lastPushedSpecial) {
            operator = button.textContent
            return
        }
        if (!firstNum) {
            firstNum = display.textContent
            console.log(firstNum)
        } else {
            firstNum = formatter.format(operate(operator, firstNum, display.textContent))
            console.log(firstNum)
            display.textContent = firstNum          
        }
        operator = button.textContent
        console.log(operator)
        lastPushedSpecial = true
    })
})