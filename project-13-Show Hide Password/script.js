const password = document.getElementById('password');
const show = document.getElementById('show');

show.addEventListener('change', function () {
  if (show.checked) {
    password.type = 'text';
  } else {
    password.type = 'password';
  }
});
