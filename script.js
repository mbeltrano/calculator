console.log("Hello word!");
let number1;
let number2;
let operator;

function add(num1,num2){
    num1 = Number(num1);
    num2 = Number(num2);
    console.log(num1 + num2);
  return num1 + num2;
}
function subtract(num1,num2){
    num1 = Number(num1);
    num2 = Number(num2);
    console.log(num1 - num2);
  return num1 - num2;
}
function multiply(num1,num2){
    num1 = Number(num1);
    num2 = Number(num2);
    console.log(num1 * num2);
  return num1 * num2;
}
function divide(num1,num2){
    num1 = Number(num1);
    num2 = Number(num2);
    console.log(num1 / num2);
  return num1 / num2;
}

function operate (num1,num2,operator){
    if(operator === "add") add(num1,num2);
    if(operator === "subtract") subtract(num1,num2);
    if(operator === "multiply") multiply(num1,num2);
    if(operator === "divide") divide(num1,num2);
}