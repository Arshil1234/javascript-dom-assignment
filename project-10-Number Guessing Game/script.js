const secretNumber = Math.floor(Math.random() * 100) + 1;
const guess = document.getElementById('guess');
const btn = document.getElementById('btn');
const message = document.getElementById('message');

btn.addEventListener('click', function () {
  const userGuess = Number(guess.value);

  if (userGuess > secretNumber) {
    message.textContent = 'Too High';
  } else if (userGuess < secretNumber) {
    message.textContent = 'Too Low';
  } else {
    message.textContent = 'Correct Answer';
  }
});
