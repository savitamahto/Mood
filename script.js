const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
const moodButtons = document.querySelectorAll('.mood-button');
const moodContentDisplay = document.getElementById('mood-content-display');
const moodMedia = document.getElementById('mood-media');
const moodQuote = document.getElementById('mood-quote');
const moodSongPlayer = document.getElementById('mood-song-player');
const moodSongText = document.getElementById('mood-song-text');

const moodData = {
  happy: {
    color: '#FFD700',
    emoji: '😊',
    gif: 'https://media.giphy.com/media/kKYuL8lJq5i0Q/giphy.gif',
    quote: 'Happiness is not by chance, but by choice.',
    youtubeId: 'y6Sxv-sUYtM'
  },
  sad: {
    color: '#87CEEB',
    emoji: '😢',
    gif: 'https://media.giphy.com/media/M0t0m46U22oG0/giphy.gif',
    quote: 'The darkest nights produce the brightest stars.',
    youtubeId: 'hLQl3WcQwkU'
  },
  angry: {
    color: '#FF6347',
    emoji: '😠',
    gif: 'https://media.giphy.com/media/oXo3g8s6s4D0b95V8R/giphy.gif',
    quote: 'Control your anger, or it will control you.',
    youtubeId: 'N9wsjroVWE8'
  },
  tired: {
    color: '#B0C4DE',
    emoji: '😴',
    gif: 'https://media.giphy.com/media/tXLhX74hGf7zXfHjXh/giphy.gif',
    quote: 'Rest when you\'re weary. Refresh and renew yourself.',
    youtubeId: '5qap5aO4i9A'
  },
  excited: {
    color: '#ADFF2F',
    emoji: '😍',
    gif: 'https://media.giphy.com/media/l3mZlE1Nl8g5p0Pdu/giphy.gif',
    quote: 'The only way to do great work is to love what you do.',
    youtubeId: 'mkFm9b6Gz-E'
  }
};

function setTheme(isDarkMode) {
  if (isDarkMode) {
    body.classList.add('dark-mode');
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    localStorage.setItem('theme', 'dark');
  } else {
    body.classList.remove('dark-mode');
    themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    localStorage.setItem('theme', 'light');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    setTheme(savedTheme === 'dark');
  } else {
    setTheme(window.matchMedia('(prefers-color-scheme: dark)').matches);
  }
});

themeToggle.addEventListener('click', () => {
  setTheme(!body.classList.contains('dark-mode'));
});

moodButtons.forEach(button => {
  button.addEventListener('click', () => {
    const moodType = button.dataset.mood;
    const selectedMood = moodData[moodType];

    if (selectedMood) {
      document.body.style.backgroundColor = selectedMood.color;
      moodMedia.innerHTML = `<img src="${selectedMood.gif}" alt="${moodType} gif" class="w-full h-full object-cover"/>`;
      moodQuote.textContent = selectedMood.quote;
      moodSongPlayer.innerHTML = `
        <iframe src="https://www.youtube.com/embed/${selectedMood.youtubeId}?autoplay=0&mute=0&loop=1&playlist=${selectedMood.youtubeId}"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen></iframe>
      `;
      moodSongPlayer.classList.remove('hidden');
      moodSongText.textContent = '🎵 Enjoy this song!';
      moodContentDisplay.classList.add('visible');
    }
  });
});
