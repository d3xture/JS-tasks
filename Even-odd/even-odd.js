let number = parseInt(prompt("Enter the number: "))

function evenOdd(number){
    if (number % 2 == 0){
        return "even"
    }
    else{
        return "odd"
    }
}

alert(evenOdd(number))