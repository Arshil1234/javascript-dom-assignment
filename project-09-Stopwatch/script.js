let seconds = 0;
let timer = null;

const time = document.getElementById('time');

document.getElementById('start').addEventListener('click', function () {
  if (timer === null) {
    timer = setInterval(function () {
      seconds++;
      time.textContent = seconds;
    }, 1000);
  }
});

document.getElementById('stop').addEventListener('click', function () {
  clearInterval(timer);
  timer = null;
});

document.getElementById('reset').addEventListener('click', function () {
  clearInterval(timer);
  timer = null;
  seconds = 0;
  time.textContent = seconds;
});
