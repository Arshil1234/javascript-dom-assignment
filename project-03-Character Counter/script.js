const text = document.getElementById('text');
const charCount = document.getElementById('charCount');
const wordCount = document.getElementById('wordCount');

text.addEventListener('input', function () {
  const value = text.value;
  charCount.textContent = value.length;

  if (value.trim() === '') {
    wordCount.textContent = 0;
  } else {
    wordCount.textContent = value.trim().split(' ').length;
  }
});
