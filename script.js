const operators = new Set(["+", "-", "*", "/"])
const normFormat = new Intl.NumberFormat('en-US', {
    maximumFractionDigits: 8,
    maximumSignificantDigits: 8,
    roundingPriority: "lessPrecision"
})

const sciFormat = new Intl.NumberFormat('en-US', {
    notation: "scientific"
})

//Format to scientific notation for very small and large numbers
const veryLargeNumber = 10000000
const verySmallNumber = 1/veryLargeNumber
function customFormat(num) {
    if (Math.abs(num) > veryLargeNumber || Math.abs(num) < verySmallNumber) {
        return sciFormat.format(num)
    }
    return normFormat.format(num)
}

function add(a, b) {
    console.log(`${a} + ${b} = ${Number(a) + Number(b)}`)
    return Number(a) + Number(b)
}

function subtract(a, b) {
    console.log(`${a} - ${b} = ${Number(a) - Number(b)}`)
    return Number(a) - Number(b)
}

function multiply(a, b) {
    console.log(`${a} * ${b} = ${Number(a) * Number(b)}`)
    return Number(a) * Number(b)
}

function divide(a, b) {
    if (Number(b) === 0) {
        return "Div 0 Error"
    }
    console.log(`${a} / ${b} = ${Number(a) / Number(b)}`)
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
        //If the last pushed button was an operator then just update the saved operator
        //without performing a calculation
        if (lastPushedSpecial) {
            operator = button.textContent
            return
        }
        //If no num is stored then just store it else perform an operation with the stored
        //num and displayed num
        if (!firstNum) {
            firstNum = display.textContent
        } else {
            result = operate(operator, firstNum, display.textContent)
            if (typeof result === 'number') {
                firstNum = customFormat(operate(operator, firstNum, display.textContent))
                display.textContent = firstNum    
            } else {                
                display.textContent = result
                firstNum = null
            }          
        }
        operator = button.textContent
        lastPushedSpecial = true
    })
})