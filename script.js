"use strict";

const gridContainer = document.getElementById("grid-container");

// creating a 16x16 grid
for (let i=0; i<16*16; i++){
    let square = document.createElement("div");
    square.className = "square-div";
    gridContainer.appendChild(square);
}

// manipulating the squares colors on hover
document.querySelectorAll(".square-div").forEach(item => {
  item.addEventListener("mouseover", () => {
    let randomColor = random_rgba();
    item.style.backgroundColor = randomColor;
  });
});
function random_rgba() {
    var o = Math.round, r = Math.random, s = 255;
    return 'rgba(' + o(r()*s) + ',' + o(r()*s) + ',' + o(r()*s) + ',' + r().toFixed(1) + ')';
}