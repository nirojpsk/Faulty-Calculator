//make a faulty calculator
//it takes 2 numbers as input from the user
//it perform wrong operations as follows:
// + ---> -
// * ---> +
// - ---> /
// / ---> **
// it performs wrong operation 50% of the times

const addBtn = document.getElementById("add-btn");
const subBtn = document.getElementById("sub-btn");
const divBtn = document.getElementById("divide-btn");
const expoBtn = document.getElementById("expo-btn");
const finalResult = document.getElementById("result");
const resetBtn = document.getElementById("reset-btn");

//using eventListeners
//syntax: element.addEventListener("event", functionName);

addBtn.addEventListener("click", add);
subBtn.addEventListener("click", subtract);
divBtn.addEventListener("click", divide);
expoBtn.addEventListener("click", exponential);
resetBtn.addEventListener("click", reset);

//to get input from the user

function getInputs() {
    const n1 = parseFloat(document.getElementById("num1").value);
    const n2 = parseFloat(document.getElementById("num2").value);
    return { n1, n2 };
}


//to give the faulty output with 50% chance

function isFaulty() {
    return Math.random() < 0.5;
}


//to perform add function

function add() {
    const { n1, n2 } = getInputs();
    let res = isFaulty() ? (n1 - n2) : (n1 + n2);
    finalResult.innerText = "Result: " + res;
}

//to perform subtract function

function subtract() {
    const { n1, n2 } = getInputs();
    let res = isFaulty() ? (n1 / n2) : (n1 - n2);
    finalResult.innerText = "Result: " + res;
}

//to perform division function

function divide() {
    const { n1, n2 } = getInputs();
    let res = isFaulty() ? (n1 ** n2) : (n1 / n2);
    finalResult.innerText = "Result: " + res;
}

//to perform exponential function

function exponential() {
    const { n1, n2 } = getInputs();
    let res = isFaulty() ? (n1 * n2) : (n1 ** n2);
    finalResult.innerText = "Result: " + res; 
}

//to reset the input value

function reset(){
    document.getElementById("num1").value = "";
    document.getElementById("num2").value = "";
    finalResult.innerText = "Result: ";
}