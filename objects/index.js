let person = {
    name: "Amna",
    age: 21,
    city: "Jund",
    greet:function(){
        return `Hi, I am ${this.name} from ${this.city}`;
    }

};

person.height = 5.5
person.city = "Kohat"
person.age = 22


for (let i in person){
    if (typeof person[i] != "function"){
        console.log(`${i} of person is ${person[i]}`)
    }
        
}

console.log(person.greet())


function changeBg(){
    document.body.style.backgroundColor = "Red"
}

function changeTextSize(){
    document.body.style.fontSize = "1.5rem"
}

function showTime(){
    let date = new Date()
    document.body.innerHTML = date
}

function changeColor(){
    document.body.style.backgroundColor = "Blue";
    event.target.style.backgroundColor = "yellow";
}