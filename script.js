let display = document.getElementById('result');
let currentInput = '';
let operator = '';
let previousInput = '';

function appendToDisplay(value) {
    if (display.value === '0' && value !== '.') {
        display.value = value;
    } else {
        display.value += value;
    }
    currentInput = display.value;
}

function clearDisplay() {
    display.value = '';
    currentInput = '';
    operator = '';
    previousInput = '';
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
    currentInput = display.value;
}

function calculate() {
    try {
        let result = eval(display.value);
        display.value = result;
        currentInput = result;
        operator = '';
        previousInput = '';
    } catch (error) {
        display.value = 'Error';
    }
}