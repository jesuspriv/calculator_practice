    let numero1 = "";
    let numero2 = "";
    let operador = "";


    const display = document.querySelector("#display");
    const numbers = document.querySelectorAll(".number");
    const operators = document.querySelectorAll(".operator");
    const equals = document.querySelector(".equals");
    const clears = document.querySelector(".clear");

    numbers.forEach(btn => {
    btn.addEventListener("click", () => {
        const digito = btn.textContent;

        if (operador === "") {
        if (digito === "." && numero1.includes(".")) {
            // no hacer nada
        } else {
            numero1 = numero1 + digito;
        }
        } else {
        if (digito === "." && numero2.includes(".")) {
            // no hacer nada
        } else {
            numero2 = numero2 + digito;
        }
        }

        if (operador === "") {
        display.textContent = numero1;
        } else {
        display.textContent = numero2;
        }
    });
    });
    operators.forEach(btn => {
        btn.addEventListener("click", () => {
        const digito = btn.textContent;
        handleOperator(digito);
            display.textContent = numero1.toFixed(2);
        });
    });

    equals.addEventListener("click", () => {
        handleEquals()
        display.textContent = numero1.toFixed(2);
    });

    clears.addEventListener("click", () => {
        clear();
        display.textContent = "0";
    });



    function add(a, b){
        return a + b;
    }
    function subtract(a, b){
        return a - b;
    }
    function multiply(a, b){
        return a * b;
    }

    function divide(a, b){
        if(b === 0){
            return "En serio quieres dividir eso, no fuiste a primaria?"
        }
            return a / b;
    }

    function operate(operator, num1, num2){
        if(operator === "+"){
            return add(num1, num2);
        }else if(operator === "-"){
            return subtract(num1, num2)
        }else if(operator === "*"){
            return multiply(num1, num2)
        }else if(operator === "/"){
            return divide(num1, num2)
        }else {
            return "Digite un operador correcto"
        }

    }

    function handleOperator(nuevoOperador){
        if(numero1 !== "" && numero2 !== "" && operador !== ""){
            const resultado = operate(operador, Number(numero1), Number(numero1));
            numero1 = resultado;
            numero2 = "";
        }
        operador = nuevoOperador;
    }
    function handleEquals(){
            if(numero1 !== "" && numero2 !== "" && operador !== ""){
            const resultado = operate(operador, Number(numero1), Number(numero2));
            numero1 = resultado;
            operador = "";
            numero2 = "";
        }

    }
    function clear(){
            numero1 = "";
            operador = "";
            numero2 = "";
    }