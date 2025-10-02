let display = document.getElementById("display");

function appendValue(val) {
  display.value += val;
}

function calculate() {
  try {
    display.value = eval(display.value);
  } catch {
    display.value = "Error";
  }
}

function clearDisplay() {
  display.value = "";
}

function toggleSign() {
  if (display.value) {
    display.value = String(-parseFloat(display.value));
  }
}

function percent() {
  if (display.value) {
    display.value = String(parseFloat(display.value) / 100);
  }
}
