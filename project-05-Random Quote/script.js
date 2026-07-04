const quotes = [
  "The best way to get started is to quit talking and begin doing.",
  "Success is the sum of small efforts repeated day after day.",
  "Dream big. Work hard. Stay focused.",
  "Believe you can and you're halfway there.",
  "Don't watch the clock; do what it does. Keep going.",
  "Every accomplishment starts with the decision to try.",
  "Your only limit is your mind.",
  "Great things never come from comfort zones.",
  "Small steps every day lead to big results.",
  "Difficult roads often lead to beautiful destinations.",
  "Failure is not the opposite of success; it's part of success.",
  "Be stronger than your strongest excuse.",
  "Hard work beats talent when talent doesn't work hard.",
  "Stay positive, work hard, and make it happen.",
  "Success doesn't come to you. You go to it.",
  "Learn something new every single day.",
  "Don't be afraid to start over. It's a chance to build something better.",
  "Patience is the key to achieving great things.",
  "Every day is a new opportunity to improve yourself.",
  "Make today so awesome that yesterday gets jealous.",
  "The future depends on what you do today.",
  "Never stop learning because life never stops teaching.",
  "Discipline is choosing what you want most over what you want now.",
  "Opportunities don't happen. You create them.",
  "A little progress each day adds up to big results.",
  "Stay hungry. Stay foolish.",
  "Success begins at the end of your comfort zone.",
  "Turn your dreams into plans and your plans into reality.",
  "Keep your face toward the sunshine and shadows will fall behind you.",
  "Every expert was once a beginner."
];
const quote = document.getElementById('quote');
const btn = document.getElementById('btn');

btn.addEventListener('click', function () {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  quote.textContent = quotes[randomIndex];
});
