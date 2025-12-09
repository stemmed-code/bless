let saveEl = document.getElementById("save-el")
let countEl = document.getElementById("count-el")
let count = 0

console.log(save-el)

function increment() {
    count = count + 1
    countEl.innerText = count
}  
function save() { 
    let countStr = count + " - "
    saveEl.textContent += countStr 
    countEl.textContent = 0
    count = 0
    console.log(count)
}
function reset() {      
    count -= count
    countEl.innerText = count
    console.log("count")
}    
function undo() {
    count = count - 1
    countEl.innerText = count
    console.log(count)
}
