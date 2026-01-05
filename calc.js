
function sum() {
    let num1 = document.getElementById("num1").value;
    let num2 = document.getElementById("num2").value;

    let result = Number(num1) + Number(num2);

    document.getElementById("result").innerHTML = "result: " + result;
}


function sub() {
    let num1 = document.getElementById("num1").value;
    let num2 = document.getElementById("num2").value;

    let result = Number(num1) - Number(num2);

    document.getElementById("result").innerHTML = "result: " + result;
}


function mult() {
    let num1 = document.getElementById("num1").value;
    let num2 = document.getElementById("num2").value;

    let result = Number(num1) * Number(num2);

    document.getElementById("result").innerHTML = "result: " + result;
}

function div() {
    let num1 = document.getElementById("num1").value;
    let num2 = document.getElementById("num2").value;

    let result = Number(num1) / Number(num2);

    document.getElementById("result").innerHTML = "result: " + result;
}