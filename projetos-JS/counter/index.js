// Counter Program

const decreaseBtn = document.getElementById('decrease');
const increaseBtn = document.getElementById('increase');
const resetBtn = document.getElementById('reset');
const counter = document.getElementById('counter');

let count = 0;

decreaseBtn.addEventListener('click', () => {
  count--;
  updateCounter();
});

increaseBtn.addEventListener('click', () => {
  count++;
  updateCounter();
});

resetBtn.addEventListener('click', () => {
  count = 0;
  updateCounter();
});

function updateCounter() {
  counter.textContent = count;
}

// increaseBtn.onClick = function() {
//   count++;
//   updateCounter();
// };

// decreaseBtn.onClick = function() {
//   count--;
//   updateCounter();
// };

// resetBtn.onClick = function() {
//   count = 0;
//   updateCounter();
// };
