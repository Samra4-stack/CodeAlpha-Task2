const buttons = document.querySelectorAll(".btn");
const prevDisplay = document.getElementById("previous-operand");
const currDisplay = document.getElementById("current-operand");

let currentOperand = "";
let previousOperand = "";
let operation = null;

function updateDisplay() {
  currDisplay.textContent = currentOperand;
  prevDisplay.textContent = operation ? `${previousOperand} ${operation}` : "";
}

// Clear all
function clear() {
  currentOperand = "";
  previousOperand = "";
  operation = null;
  updateDisplay();
}

// Delete last character
function del() {
  currentOperand = currentOperand.toString().slice(0, -1);
  updateDisplay();
}

// Choose operator
function chooseOperation(op) {
  if (currentOperand === "") return;
  if (previousOperand !== "") compute();
  operation = op;
  previousOperand = currentOperand;
  currentOperand = "";
}

// Compute result
function compute() {
  let result;
  const prev = parseFloat(previousOperand);
  const curr = parseFloat(currentOperand);
  if (isNaN(prev) || isNaN(curr)) return;

  switch (operation) {
    case "+":
      result = prev + curr;
      break;
    case "−":
      result = prev - curr;
      break;
    case "×":
      result = prev * curr;
      break;
    case "÷":
      result = curr === 0 ? "Error" : prev / curr;
      break;
    default:
      return;
  }

  currentOperand = result.toString();
  operation = null;
  previousOperand = "";
  updateDisplay();
}

// Handle number/decimal input
function appendNumber(num) {
  if (num === "." && currentOperand.includes(".")) return;
  currentOperand += num.toString();
  updateDisplay();
}

// Button clicks
buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    if (!isNaN(value) || value === ".") appendNumber(value);
    else if (["+", "−", "×", "÷"].includes(value)) chooseOperation(value);
    else if (value === "=") compute();
    else if (button.id === "clear") clear();
    else if (button.id === "delete") del();
  });
});

// Keyboard support
window.addEventListener("keydown", (e) => {
  if (!isNaN(e.key) || e.key === ".") appendNumber(e.key);
  if (["+", "-", "*", "/"].includes(e.key)) {
    const map = { "+": "+", "-": "−", "*": "×", "/": "÷" };
    chooseOperation(map[e.key]);
  }
  if (e.key === "Enter" || e.key === "=") compute();
  if (e.key === "Backspace") del();
  if (e.key === "Escape") clear();
});

// Initial state
updateDisplay();
