const container = document.querySelector("#container");

const colour = document.querySelector("#colour");
let colourMode = "black";
colour.addEventListener("click", function() {
    if (colourMode === "black") {
        colourMode = "multicolour";
    }
    else {
        colourMode = "black";
    }
});

let opacityMode = false;
const opacity = document.querySelector("#opacity");
opacity.addEventListener("click", function() {
    opacityMode = !opacityMode;
});

function createGrid(gridsize) {
    for (let i = 0; i < gridsize * gridsize; i++) {
        const div = document.createElement("div");
        container.appendChild(div);
        let opacityLevel = 0;
        div.addEventListener("mouseenter", function() {
            let red, green, blue;
            if (colourMode === "black") {
                red = 0;
                green = 0;
                blue = 0;
            }
            else {
                red = Math.floor(Math.random() * 256);
                green = Math.floor(Math.random() * 256);
                blue = Math.floor(Math.random() * 256);
            }
            let alpha = 1;
            if (opacityMode) {
                if (opacityLevel < 10) {
                    opacityLevel++;
                }
                alpha = opacityLevel / 10;
            }
            div.style.backgroundColor = `rgba(${red}, ${green}, ${blue}, ${alpha})`;
        });
        let size = 100 / gridsize;
        div.style.width = size + "%";
    }
}

const resize = document.querySelector("#resize");

resize.addEventListener("click", function() {
    let answer = prompt("How many squares do you want per side?");
    if (answer === null) {
        return;
    }
    let gridsize = Number(answer);
    while (!Number.isInteger(gridsize) || gridsize < 1 || gridsize > 100) {
        alert("Invalid input. Enter a whole number between 1 and 100.");
        answer = prompt("How many squares do you want per side?");
        if (answer === null) {
            return;
        }
        gridsize = Number(answer);
    }
    container.innerHTML = "";
    createGrid(gridsize);
});

createGrid(16);