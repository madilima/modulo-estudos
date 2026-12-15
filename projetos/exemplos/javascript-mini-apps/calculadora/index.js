// Calculator

const display = document.getElementById('display');

function appendToDisplay(value) {
    if (display.value === 'Error') {
        display.value = '0';
    }

    // o "0" inicial é substituído pelo primeiro número digitado
    if (display.value === '0' && value !== '.') {
        display.value = value;
    } else {
        display.value += value;
    }
}

function clearDisplay() {
    display.value = '0';
}

function calculate() {
    try {
        display.value = eval(display.value);
    } catch (error) {
        display.value = 'Error';
    }
}

function deleteLast() {
    if (display.value === 'Error') {
        display.value = '0';
        return;
    }

    display.value = display.value.slice(0, -1);

    if (display.value === '') {
        display.value = '0';
    }
}
