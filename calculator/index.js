let num1 = parseInt(prompt("Enter first num: "))
let operator = prompt("Enter operator (+, -, *, /):")
let num2 = parseInt(prompt("Enter second num: "))

function calculator(num1, num2, operator){
    if (operator == "+"){
        return num1 + num2
    }
        

    else if (operator == "-"){
        return num1 - num2
    }
        
    else if (operator == "*"){
        return num1 * num2
    }

    else if (operator == "/"){
        return num1 / num2
    }

    else{
        console.log("wrong operator")
    }
}

alert(calculator(num1, num2, operator))