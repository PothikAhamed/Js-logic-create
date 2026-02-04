let number = document.getElementById("number")
let password = document.getElementById("password")
let loginBtn = document.getElementById("loginBtn")
let error = document.getElementById("error")
let loginFirst = document.getElementById("loginFirst")
let secondPart = document.getElementById("secondPart")

let logOut = document.getElementById("logOut")
let count = document.getElementById("count")
let addMoney = document.getElementById("addMoney")
let addMoneyOption = document.getElementById("addMoneyOption")
let cashOutOption = document.getElementById("cashOutOption")
let cashOut = document.getElementById("cashOut")
let addMoneybtn = document.getElementById("addMoneybtn")
let cashOutbtn = document.getElementById("cashOutbtn")


let inputNumberCo = document.getElementById("inputNumberCo")
let inputPintCo = document.getElementById("inputPintCo")
let inputNumber = document.getElementById("inputNumber")
let inputPin = document.getElementById("inputPin")


loginBtn.addEventListener("click", ()=>{
    if(number.value ==="00000" && password.value ==="1234"){
        secondPart.style.display= "block"
        loginFirst.style.display= "none"
    }
    else if(number.value =="" || password.value ==""){
        error.style.display="block"
    }
})

 logOut.addEventListener("click", ()=> {
    if(logOut){
        loginFirst.style.display= "block"
        secondPart.style.display= "none"
    }
 })

 
 
 addMoney.addEventListener("click", ()=> {
    
        item.style.display = "none"
        cashOutOption.style.display = "none"
        addMoneyOption.style.display = "block"
 })

 cashOut.addEventListener("click", ()=> {
        item.style.display = "none"
        addMoneyOption.style.display = "none"
        cashOutOption.style.display = "block"
})

let dddd = 45000

addMoneybtn.addEventListener('click', ()=> {
    if (inputNumber.value !==""){
        dddd + Number(inputNumber.value)
        count.innerText = dddd + Number(inputNumber.value)
    }
})
addMoneybtn.addEventListener("click", ()=> {
    if(inputNumber.value ==="" || inputPin.value ==="1234"){
        error.style.display = "block"
        addMoney.style.display ="none"
    }
})


cashOutbtn.addEventListener('click', ()=> {
    if (inputNumberCo.value !==""){
        dddd - Number(inputNumber.value)
        count.innerText = dddd - Number(inputNumberCo.value)
    }else{

    }
})