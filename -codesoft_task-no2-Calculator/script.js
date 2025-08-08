const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

let currentInput = "";
let resetDisplay = false;

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.dataset.value;

        if (button.id === "clear") {
            currentInput = "";
            display.textContent = "0";
        } 
        else if (button.id === "equals") {
            try {
                currentInput = eval(currentInput).toString();
                display.textContent = currentInput;
            } catch {
                display.textContent = "Error";
                currentInput = "";
            }
        } 
        else {
            if (value) {
                currentInput += value;
                display.textContent = currentInput;
            }
        }
    });
});
