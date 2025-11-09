
const cards = document.querySelectorAll('.card');

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const caption = document.getElementById('caption');
const closeBtn = document.querySelector('.close');

cards.forEach(card => {
    card.addEventListener('click', (e) => {

      
        if (e.target.classList.contains('inspire-btn') || e.target.classList.contains('quote-toggle')) return;

        const img = card.querySelector('img');
        const name = card.querySelector('h3').innerText;
        const story = card.querySelector('p').innerText;

        lightbox.style.display = 'flex';
        lightboxImg.src = img.src;
        caption.innerHTML = `<h3>${name}</h3><p>${story}</p>`;
    });
});

closeBtn.addEventListener('click', () => {
    lightbox.style.display = 'none';
});

lightbox.addEventListener('click', e => {
    if (e.target === lightbox) lightbox.style.display = 'none';
});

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

