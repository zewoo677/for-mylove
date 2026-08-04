const calendarSection = document.getElementById('calendarSection');
const envelopeSection = document.getElementById('envelopeSection');
const specialDate = document.getElementById('specialDate');

const envelope = document.getElementById('envelope');
const letterModal = document.getElementById('letterModal');
const closeBtn = document.getElementById('closeBtn');
const music = document.getElementById('bg-music');

const page1 = document.getElementById('page1');
const page2 = document.getElementById('page2');
const toPage2Btn = document.getElementById('toPage2');
const toPage1Btn = document.getElementById('toPage1');

// Daftar emoji yang jatuh
const emojis = ['🥳', '🤩', '❤️', '🎉', '✨'];

// Fungsi untuk memutar musik
function playAudio() {
  if (music) {
    music.play().then(() => {
      // Jika berhasil putar, hapus event listener interaksi
      document.removeEventListener('click', playAudio);
      document.removeEventListener('touchstart', playAudio);
    }).catch(err => {
      console.log("Autoplay diblokir browser, menunggu sentuhan pertama...");
    });
  }
}

// Jalankan musik & hujan emoji saat web dimuat
window.addEventListener('DOMContentLoaded', () => {
  createFallingEmojis();
  
  // Coba putar musik langsung pas buka link
  playAudio();
  
  // Cadangan: Jika browser memblokir autoplay, musik langsung menyala pada sentuhan pertama di layar
  document.addEventListener('click', playAudio);
  document.addEventListener('touchstart', playAudio);
});

function createFallingEmojis() {
  for (let i = 0; i < 30; i++) {
    setTimeout(() => {
      const emoji = document.createElement('div');
      emoji.classList.add('falling-emoji');
      emoji.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];
      emoji.style.left = Math.random() * 100 + 'vw';
      emoji.style.animationDuration = (Math.random() * 2 + 3) + 's';
      document.body.appendChild(emoji);

      setTimeout(() => emoji.remove(), 5000);
    }, i * 150);
  }
}

// Pindah dari Kalender ke Amplop
specialDate.addEventListener('click', () => {
  calendarSection.classList.add('hidden');
  envelopeSection.classList.remove('hidden');
  createFallingEmojis();
});

// Buka Amplop
envelope.addEventListener('click', () => {
  envelope.classList.add('open');
  createFallingEmojis();

  setTimeout(() => {
    letterModal.classList.add('active');
  }, 300);
});

// Tutup Modal Surat
closeBtn.addEventListener('click', () => {
  letterModal.classList.remove('active');
  envelope.classList.remove('open');
  
  setTimeout(() => {
    page1.classList.add('active');
    page2.classList.remove('active');
  }, 400);
});

// Navigasi Halaman Surat
toPage2Btn.addEventListener('click', () => {
  page1.classList.remove('active');
  page2.classList.add('active');
  createFallingEmojis();
});

toPage1Btn.addEventListener('click', () => {
  page2.classList.remove('active');
  page1.classList.add('active');
});
