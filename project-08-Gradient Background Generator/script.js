const body = document.getElementById('body');
const btn = document.getElementById('btn');
const cssCode = document.getElementById('cssCode');

function getRandomColor() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return 'rgb(' + r + ', ' + g + ', ' + b + ')';
}

btn.addEventListener('click', function () {
  const color1 = getRandomColor();
  const color2 = getRandomColor();
  const css = 'background: linear-gradient(to right, ' + color1 + ', ' + color2 + ');';

  body.style.background = 'linear-gradient(to right, ' + color1 + ', ' + color2 + ')';
  cssCode.textContent = css;
});
