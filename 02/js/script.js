"use strict"


const nightColorBtn = document.getElementById("nightColorBtn");
const lightColorBtn = document.getElementById("lightColorBtn");
const pinkColorBtn = document.getElementById("pinkColorBtn");
const body = document.body;


nightColorBtn.addEventListener("click", () => {
    body.style = "background: #121212";
})

lightColorBtn.addEventListener("click", () => {
   body.style = "background: #FFFFFF"; 
})

pinkColorBtn.addEventListener("click", () => {
  body.style = "background: #e9a8d6ff";
});

function greeting(){
    console.log("hej med dig");
}

greetings();

function addNumbers(x, y){
    const sum =x+y;
    return sum;
}

const result = addNumbers(14,49)

console.log(result);



