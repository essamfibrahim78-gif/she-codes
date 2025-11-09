const signinBtn = document.getElementById('signin-toggle');
const signinBox = document.getElementById('signinBox');
const signinForm = document.getElementById('signinForm');
const welcomeMsg = document.getElementById('welcomeMsg');

signinBtn.addEventListener('click', (e) => {
  e.preventDefault();
  signinBox.classList.toggle('open');
});

document.addEventListener('click', (e) => {
  if (!signinBox.contains(e.target) && e.target !== signinBtn) {
    signinBox.classList.remove('open');
  }
});

signinForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();

  signinBox.classList.remove('open');
  signinForm.reset();

  welcomeMsg.textContent = `Welcome, ${name || 'Guest'}!`;
  welcomeMsg.classList.add('show');

  setTimeout(() => {
    welcomeMsg.classList.remove('show');
  }, 5000);
});
