const envelope = document.getElementById('envelope');
const letterModal = document.getElementById('letterModal');
const closeBtn = document.getElementById('closeBtn');
const music = document.getElementById('bg-music');

envelope.addEventListener('click', () => {
  envelope.classList.add('open');
  
  // Putar musik
  music.play().catch(err => console.log("Audio play blocked"));

  // Efek Hati Terbang
  createHearts();

  // Buka Surat setelah animasi lipatan amplop selesai (300ms)
  setTimeout(() => {
    letterModal.classList.add('active');
  }, 300);
});

closeBtn.addEventListener('click', () => {
  letterModal.classList.remove('active');
  envelope.classList.remove('open');
  music.pause();
});

function createHearts() {
  for (let i = 0; i < 20; i++) {
    setTimeout(() => {
      const heart = document.createElement('div');
      heart.classList.add('heart-particle');
      heart.innerHTML = '❤️';
      heart.style.left = Math.random() * 100 + 'vw';
      heart.style.top = '100vh';
      heart.style.animationDuration = (Math.random() * 2 + 2) + 's';
      document.body.appendChild(heart);

      setTimeout(() => heart.remove(), 3000);
    }, i * 150);
  }
}
