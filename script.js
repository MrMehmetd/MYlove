const heartBtn = document.getElementById('heartBtn');
const music = document.getElementById('bgMusic');
const musicStatus = document.getElementById('musicStatus');
const container = document.querySelector('.container');

// Placeholder quotes array - User will provide 80 sentences later
// I'm initializing it with some empty strings or generic love phrases for testing
// 18 words * 3 repeats = 54 total words (approx based on user count)
const baseQuotes = [
    "seni seviyorum",
    "Seni çooook seviyoruuum",
    "Benim tatlı prensesimm.",
    "Güzel gözlümm.",
    "Huzur bulduğumm.",
    "Seni seviyorum İlayda.",
    "Balıımmmm",
    "Prensesimm",
    "Canımm",
    "Aşk bahçemm",
    "Seni çok seviyor bu eşekk",
    "kışımı bahara döndürenimm",
    "güzelimm",
    "Papatyamm",
    "seni koocaaamaaan seviyoruum",
    "😘",
    "😍",
    "🙃"
];
let masterQuoteList = [];
for (let i = 0; i < 3; i++) {
    masterQuoteList = masterQuoteList.concat(baseQuotes);
}

// "Deck of cards" logic: Pick from here until empty, then refill
let availableQuotes = [...masterQuoteList];

function getNextQuote() {
    if (availableQuotes.length === 0) {
        // Refill if empty (cycling loop)
        availableQuotes = [...masterQuoteList];
    }

    // Pick a random index from the available ones
    const randomIndex = Math.floor(Math.random() * availableQuotes.length);
    const quote = availableQuotes[randomIndex];

    // Remove it from the list so it doesn't repeat immediately
    availableQuotes.splice(randomIndex, 1);

    return quote;
}

// Audio Handling
let isPlaying = false;

function toggleMusic() {
    if (!isPlaying) {
        music.play().then(() => {
            isPlaying = true;
            musicStatus.textContent = "Çalıyor: Love Story";
            musicStatus.style.opacity = "0.7";
        }).catch(err => {
            console.log("Autoplay prevented:", err);
            musicStatus.textContent = "Müzik için tekrar dokun";
        });
    }
}

// Particle/Confetti Effect
function createParticlesBurst(x, y) {
    const particleCount = 15;
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');

        // Random destination
        const angle = Math.random() * Math.PI * 2;
        const velocity = 50 + Math.random() * 100;
        const tx = Math.cos(angle) * velocity + 'px';
        const ty = Math.sin(angle) * velocity + 'px';

        particle.style.setProperty('--tx', tx);
        particle.style.setProperty('--ty', ty);

        // Start position centered on heart
        // Ideally we use mouse coordinates if available, or center of heart
        particle.style.left = '50%';
        particle.style.top = '50%';

        // Random colors (pinks and reds)
        const colors = ['#ff4d6d', '#ff758f', '#ffb3c1', '#c9184a'];
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];

        container.appendChild(particle);

        // Remove after animation
        setTimeout(() => {
            particle.remove();
        }, 1000);
    }
}

// Floating Phrase Effect
function createPhrase() {
    const phrase = document.createElement('div');
    phrase.classList.add('floating-phrase');

    // Get unique random quote from our deck
    const text = getNextQuote();
    phrase.textContent = text;

    // Random position around the center
    // We want them to appear slightly scattered around the heart
    const randomX = (Math.random() - 0.5) * 200; // -100 to 100px offset X
    const randomY = (Math.random() - 0.5) * 100; // -50 to 50px offset Y

    phrase.style.left = `calc(50% + ${randomX}px)`;
    phrase.style.top = `calc(50% + ${randomY}px)`;

    // Random slight rotation
    const rotation = (Math.random() - 0.5) * 20;
    phrase.style.transform = `translate(-50%, 0) rotate(${rotation}deg)`;

    container.appendChild(phrase);

    // Cleanup
    setTimeout(() => {
        phrase.remove();
    }, 4000);
}

// Main Interaction
heartBtn.addEventListener('click', (e) => {
    // 1. Play Music if not playing
    toggleMusic();

    // 2. Add visual click feedback
    heartBtn.classList.add('clicked');
    setTimeout(() => heartBtn.classList.remove('clicked'), 150);

    // 3. Create effects
    createParticlesBurst();
    createPhrase();
});

// Auto-attempt play on load (often blocked, but worth a try)
window.addEventListener('load', () => {
    music.volume = 0.5; // Starts at 50%
});
