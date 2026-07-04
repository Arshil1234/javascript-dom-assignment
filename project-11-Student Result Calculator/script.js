const btn = document.getElementById('btn');

btn.addEventListener('click', function () {
  const bangla = Number(document.getElementById('bangla').value);
  const english = Number(document.getElementById('english').value);
  const math = Number(document.getElementById('math').value);

  const total = bangla + english + math;
  const average = total / 3;
  let grade;

  if (average >= 80) {
    grade = 'A+';
  } else if (average >= 70) {
    grade = 'A';
  } else if (average >= 60) {
    grade = 'A-';
  } else if (average >= 50) {
    grade = 'B';
  } else if (average >= 33) {
    grade = 'C';
  } else {
    grade = 'F';
  }

  document.getElementById('total').textContent = 'Total Marks: ' + total;
  document.getElementById('average').textContent = 'Average Marks: ' + average;
  document.getElementById('grade').textContent = 'Grade: ' + grade;
});
