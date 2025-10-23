"use strict";


// const getWordElem = document.getElementById("word");

// getWordElem.addEventListener("click", function() {
//     this.innerHTML = "<strong>BILKA!</strong>"
// });


// const getWordElem = document.getElementById("word");

// getWordElem.addEventListener("click", function() {

//     if (this.textContent == "Hvem ka"){
//         this.innerHTML = "<strong>BILKA!</strong>";
//     }
//     else {
//         this.innerHTML = "Hvem ka";
//      }
// });


const getWordElem = document.getElementById("word");

getWordElem.addEventListener("click", function() {

    if (this.textContent == "Livet er dyrt"){
        this.innerHTML = "<strong>Gå i Netto.</strong>";
    }
    else {
        this.innerHTML = "Livet er dyrt";
     }
});

const getWord2Elem = document.getElementById("word2");

getWord2Elem.addEventListener("click", function () {
  if (this.textContent == "Just do it") {
    this.innerHTML = "<strong>NIKE</strong>";
  } else {
    this.innerHTML = "Just do it";
  }
});