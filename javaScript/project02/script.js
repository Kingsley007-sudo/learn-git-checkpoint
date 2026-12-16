const display = document.getElementById("display");

function appendValue(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = "";
}

function calculate() {
  try {
    if (display.value === "") return;
    display.value = new Function("return " + display.value)();
  } catch (error) {
    display.value = "Error";
  }
}
