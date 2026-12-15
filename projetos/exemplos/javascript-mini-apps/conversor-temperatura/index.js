//Temperature Converter
const textBox = document.getElementById("textBox");
const toFahrenheit = document.getElementById("toFahrenheit");
const toCelsius = document.getElementById("toCelsius");
const result = document.getElementById("result");

// let temp;

function convertTemperature() {
    const value = parseFloat(textBox.value);
    let convertedValue;

    if (toFahrenheit.checked) {
        convertedValue = (value * 9/5) + 32;
        result.textContent = `${value}°C is equal to ${convertedValue.toFixed(2)}°F`;
    } else if (toCelsius.checked) {
        convertedValue = (value - 32) * 5/9;
        result.textContent = `${value}°F is equal to ${convertedValue.toFixed(2)}°C`;
    } else {
        result.textContent = "Please select a conversion option.";
    }
}


//function convertTemperature() {

//   if (toFahrenheit.checked) {
//      temp = Number(textBox.value);
//      temp = temp * 9 / 5 + 32;
//      result.textContent = temp + "°F";
//} 
//  else if (toCelsius.checked) {
//      temp = Number(textBox.value);
//      temp = (temp - 32) * 5 / 9;
//      result.textContent = temp;
//}
// else{ 
  //    result.textContent = "Please select a conversion option.";  
//}

//}