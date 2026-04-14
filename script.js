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
    if ((Number(num) !== 0) && 
        (Math.abs(num) > veryLargeNumber || Math.abs(num) < verySmallNumber)) {
        return sciFormat.format(num)
    }
    return normFormat.format(num)
}

function add(a, b) {
    log.textContent = `${a} + ${b} = ${Number(a) + Number(b)}`
    return Number(a) + Number(b)
}

function subtract(a, b) {
    log.textContent = `${a} - ${b} = ${Number(a) - Number(b)}`
    return Number(a) - Number(b)
}

function multiply(a, b) {
    log.textContent = `${a} * ${b} = ${Number(a) * Number(b)}`
    return Number(a) * Number(b)
}

function divide(a, b) {
    if (Number(b) === 0) {
        return "Div 0 Error"
    }
    log.textContent = `${a} / ${b} = ${Number(a) / Number(b)}`
    return Number(a) / Number(b)
}

function operate(operator, a, b) {
    if (!b) {
        return a.replaceAll(',','')
    }
    if (!a) {
        return b.replaceAll(',','')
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

function reset() {
    display.textContent = 0
    operator = firstNum = secondNum = null
    lastPushedSpecial = false
}

//Stores calculator variables
let operator, firstNum, secondNum
//Boolean for whether the previous button press was an operator or equals
let lastPushedSpecial = false
const display = document.querySelector("span")
const log = document.querySelector(".log")
display.textContent = 0

//Logic for when a number button is pushed
const numberButtons = document.querySelectorAll(".number")
numberButtons.forEach(button => {
    button.addEventListener("click", () => {
        display.textContent === "0" || lastPushedSpecial ? display.textContent = button.textContent : display.textContent += button.textContent;
        lastPushedSpecial = false
    })
})

//Clears the display and saved variables in the calculator
const clearButton = document.querySelector(".clear")
clearButton.addEventListener("click", reset)

//Logic for when operator button is pushed
const operatorButtons = document.querySelectorAll(".operator")
operatorButtons.forEach(button => {
    button.addEventListener("click", () => {
        if (display.textContent === "Div 0 Error") {
            reset()
            return
        }
        //If the last pushed button was an operator then just update the saved operator
        //without performing a calculation
        if (lastPushedSpecial) {
            operator = button.textContent
            firstNum = display.textContent
            return
        }
        //If no num is stored then just store it else perform an operation with the stored
        //num and displayed num
        if (!firstNum) {
            firstNum = display.textContent
        } else {
            result = operate(operator, firstNum, display.textContent)
            //Handling divide by zero returning a string instead of a number
            if (result === "Div 0 Error") {
                display.textContent = result
                firstNum = null          
            } else {                
                firstNum = customFormat(result)
                display.textContent = firstNum  
            }          
        }
        operator = button.textContent
        lastPushedSpecial = true
    })
})

//Logic for when the = button is pushed
const equalButton = document.querySelector(".equals")
equalButton.addEventListener("click", () => {
    if (display.textContent === "Div 0 Error") {
        reset()
        return
    }
    //Pressing equal repeatedly or after an operator clears the memory
    if (lastPushedSpecial) {
        firstNum = operator = null
        return
    }
    result = operate(operator, firstNum, display.textContent)
    //Handling divide by zero returning a string instead of a number
    if (result === "Div 0 Error") {
        display.textContent = result
        lastPushedSpecial = false       
    } else {                
        firstNum = customFormat(result)
        display.textContent = firstNum  
    }
    firstNum = operator = null
    lastPushedSpecial = true
})

//Logic for when the . button is pushed
const decimal = document.querySelector(".decimal")
decimal.addEventListener("click", () => {
    if (lastPushedSpecial) {
        lastPushedSpecial = false
        display.textContent = "0."
        return
    }
    //Already contains a decimal point. Don't allow another.
    if (display.textContent.includes(".")) {
        return
    }

    display.textContent += "."
})

//Logic for when the +/- button is pushed
const negate = document.querySelector(".negate")
negate.addEventListener("click", () => {
    if (display.textContent === "Div 0 Error") {    
        reset()
        return
    }

    //Cancel the saved operation
    if (lastPushedSpecial) {
        operator = firstNum = null
    }

    //Negate the number
    let newNum = 0 - Number(display.textContent.replaceAll(',',''))
    display.textContent = customFormat(newNum)
    lastPushedSpecial = false
})