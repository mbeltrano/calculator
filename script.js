console.log("Hello word!");
let number1 = "";
let number2 = "";
let operator;
let result;

function add(num1, num2) {
    num1 = Number(num1);
    num2 = Number(num2);
    console.log(num1 + num2);
    return num1 + num2;
}
function subtract(num1, num2) {
    num1 = Number(num1);
    num2 = Number(num2);
    console.log(num1 - num2);
    return num1 - num2;
}
function multiply(num1, num2) {
    num1 = Number(num1);
    num2 = Number(num2);
    console.log(num1 * num2);
    return num1 * num2;
}
function divide(num1, num2) {
    num1 = Number(num1);
    num2 = Number(num2);
    console.log(num1 / num2);
    return num1 / num2;
}

function operate(num1, num2, operator) {
    if (operator === "add") return add(num1, num2);
    if (operator === "subtract") return subtract(num1, num2);
    if (operator === "multiply") return multiply(num1, num2);
    if (operator === "divide") return divide(num1, num2);
}
const digit = document.querySelectorAll("button[class*= 'digit']");
const operators = document.querySelectorAll("button[class*= 'operator']");
const equal = document.getElementById("equal");
const cancel = document.getElementById("cancel");


const display = document.getElementById("display");
console.log(digit);
if (typeof result === "undefined") {
    digit.forEach(btn => { btn.addEventListener("click", (e) => { if (typeof operator === 'undefined') { number1 += e.target.textContent; console.log(number1); updateDisplay(number1); } else { number2 += e.target.textContent; console.log(number2); updateDisplay(number2); } }) });

    operators.forEach(btn => { btn.addEventListener("click", (e) => { operator = e.target.id; console.log(operator); updateDisplay(number1) }) });

    equal.addEventListener("click", (e) => { if (typeof number1 === "" || typeof number2 === "" || typeof operator === "undefined") return; result = operate(number1, number2, operator); updateDisplay(result); number1 = ""; number2 = ""; operator = undefined;});
}
cancel.addEventListener("click", () => { number1 = ""; number2 = ""; operator = undefined; updateDisplay(0); });

function updateDisplay(value) {
    display.textContent = value;
}