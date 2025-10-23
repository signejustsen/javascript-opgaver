"use strict"


const body = document.body;


function updateBackground() {
    // innerwidth på browser vindue(browserens invendige bredde) gemmes i variablen width
const width = window.innerWidth;
    if (width < 480){
        body.style.background = "black";
    }
    else if (width < 760){
        body.style.background = "beige";
    }
    else if (width < 960){
        body.style.background = "orange"; 
    }
    else if (width < 1024){
        body.style.background = "brown"; 
    }
     else if (width < 1200){
        body.style.background = "pink"; 
    }
    else {
        body.style.background = "lightgray"; 
    }
}
// Kør ved load
updateBackground();

// Kør igen når vinduet ændres
window.addEventListener("resize", updateBackground);
