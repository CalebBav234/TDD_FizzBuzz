import { generateFizzBuzzSequence } from './fizzbuzz.js';

window.runFizzBuzz = function () {
  const input = document.getElementById('limit').value;
  const output = document.getElementById('output');
  output.innerHTML = '';

  const limit = parseInt(input, 10);
  if (isNaN(limit) || limit < 1) {
    output.innerHTML = '<li>Enter a valid positive number.</li>';
    return;
  }

  const sequence = generateFizzBuzzSequence(limit);
  sequence.forEach(item => {
    const li = document.createElement('li');
    li.textContent = item;
    output.appendChild(li);
  });
};
