const text = document.getElementById('text');
const preview = document.getElementById('preview');

text.addEventListener('input', function () {
  if (text.value === '') {
    preview.textContent = 'Type Something...';
  } else {
    preview.textContent = text.value;
  }
});
