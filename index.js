// //document.getElementById("counter").innerText=5

// let myAge = 20

// console.log(myAge)

// let myAge = 1
// let humanDogRatio =7
// let myDogAge = myAge * humanDogRatio
// console.log(myDogAge)

// function Number() {
//     console.log(42)
// }

// Number()

// let lap1 = 34
// let lap2 = 33
// let lap3 = 36

// function laps() {
//     console.log(lap1 + lap2 + lap3)
// }

// laps()

// let lapsCompleted = 0

// function incrementLab() {
//     lapsCompleted = lapsCompleted + 1
// }

// incrementLab()
// incrementLab()

// console.log(lapsCompleted)

// let countEl = document.getElementById("counter")

// console.log(countEl)

// let counter = 0

// function counterBtn (){
//     counter = counter + 1
//     countEl.innerText=counter
// }

// function save () {
//     console.log(cou)
// }

// let message = 'you have three new notifications'

// console.log(message)

// let name = "Vincent"

// let greeting = "hi, my name is " 

// let myGreeting = greeting + name

// console.log(myGreeting)

// let welcomeEl = document.getElementById("welcome-el")

// let greeting = "Welcome back"
// let name = "Vincent"

// welcomeEl.innerText = greeting + " " + name

// let welcomeEl = document.getElementById("welcome-el")

// let name = "Vincent"
// let greeting = "welcome back"

// welcomeEl.innerText = greeting + " " + name 


let countEl = document.getElementById("count")
console.log(countEl)
let saveEl = document.getElementById("save-el")
console.log(saveEl)
let count = 0
function increment(){
    count += 1
    countEl.innerText = count
}

function save(){
    let countStr = count + " - "
    saveEl.textContent += countStr
    count = 0
    countEl.innerText = count
}