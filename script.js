const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");
const resultBtn = document.querySelector(".result-btn");
const clearBtn = document.querySelector(".close-btn");
const clickSound = document.getElementById("clickSound");

// Add click sound
function playSound() {
    clickSound.currentTime = 0;
    clickSound.play();
}

// Add numbers & operators
buttons.forEach(button => {
    button.addEventListener("click", () => {
        display.value += button.textContent;
        playSound();
    });
});

// Calculate result
resultBtn.addEventListener("click", () => {
    try {
        display.value = eval(display.value);
        playSound();
    } catch {
        display.value = "Error";
    }
});

// Clear display
clearBtn.addEventListener("click", () => {
    display.value = "";
    playSound();
});