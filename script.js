let num1 = document.getElementById("num1")
let num2 = document.getElementById("num2")
let btn1 = document.getElementById("btn1")
let btn2 = document.getElementById("btn2")
let btn3 = document.getElementById("btn3")
let btn4 = document.getElementById("btn4")




let answer = document.getElementById("answer")



btn1.addEventListener("click" , function(){



console.log(num1.value)
console.log(num2.value)

let result = Number(num1.value) + Number(num2.value);


answer.innerText= result;



})

btn2.addEventListener("click" , function(){



console.log(num1.value)
console.log(num2.value)

let result = Number(num1.value) - Number(num2.value);


answer.innerText= result;



})


btn3.addEventListener("click" , function(){



console.log(num1.value)
console.log(num2.value)

let result = Number(num1.value) * Number(num2.value);


answer.innerText= result;



})
btn4.addEventListener("click" , function(){



console.log(num1.value)
console.log(num2.value)

let result = Number(num1.value) / Number(num2.value);


answer.innerText= result;



})

