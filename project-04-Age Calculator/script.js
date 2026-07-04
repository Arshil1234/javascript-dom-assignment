const dob = document.getElementById('dob');
const btn = document.getElementById('btn');
const result = document.getElementById('result');

btn.addEventListener('click', function () {
  const birthDate = new Date(dob.value);
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();

  result.textContent = 'Your Age: ' + age + ' Years';
});
