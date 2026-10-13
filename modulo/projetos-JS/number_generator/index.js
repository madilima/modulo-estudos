// Random Number Generator

const generateBtn = document.getElementById('generateBtn');
const result = document.getElementById('result');

const randomNumber = () => {
  let min = 1;
  let max = 100;
  let number = Math.floor(Math.random() * (max - min + 1)) + min;
  return number;
}

generateBtn.addEventListener('click', () => {
  const number = randomNumber();
  result.textContent = `Random Number: ${number}`;
});


//const min = 1;
//const max = 100;

//let randomNum;

//generateBtn.onclick = function() {
  //randomNum = Math.floor(Math.random() * (max - min + 1)) + min;
  //generateBtn.textContent = ramdomNum;
//}