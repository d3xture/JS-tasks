let temp = parseInt(prompt("Enter the temperature in Celsius: "))

function celsiusToFahrenheit(temp){
    let formula = parseInt(temp * 9/5 + 32)
    return formula
}

alert(celsiusToFahrenheit(temp))