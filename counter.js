const form = document.getElementById('counterForm')
const number = document.getElementById('number')

let count = 0
console.log(number)

// how to make +1 for counter onclick?


document.getElementById("minus").onclick = () => {
    if(count < 1){
        number.textContent = count
    }
    else {
    count--
    number.textContent = count
    }
}

document.getElementById("minus5").onclick = () => {
    if(count < 5){
        number.textContent = count
    }
    else {
    count = count -5;
    number.textContent = count
    }
}

//  how to make +5?