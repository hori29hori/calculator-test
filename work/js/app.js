const display = document.getElementById("display");
const numbers = document.querySelectorAll(".number");
const operators = document.querySelectorAll(".operator");
const clear = document.querySelector(".clear");
const equals = document.querySelector(".equals");

numbers.forEach(button => {
  button.addEventListener("click", () => {
    display.value += button.dataset.number;
  });
});
operators.forEach(button => {
  button.addEventListener("click", () => {
    display.value += button.dataset.operator;
  });
});

clear.addEventListener("click", () => {
  display.value = "";
});

equals.addEventListener("click", () => {
  try {
    display.value = eval(display.value);
  } catch {
    display.value = "Error";
  }
});