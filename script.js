// Survey to Valentine's Surprise JavaScript

// Handle image uploads
function handleImageUpload(input, previewId) {
    const file = input.files[0];
    const preview = document.getElementById(previewId);
    
    if (file && file.type.startsWith('image/')) {
        const reader = new FileReader();
        
        reader.onload = function(e) {
            preview.innerHTML = `<img src="${e.target.result}" alt="Uploaded picture">`;
            
            // Create celebration effect
            createHeartBurst(preview.parentElement);
            
            // Save to localStorage for persistence
            localStorage.setItem(previewId, e.target.result);
        };
        
        reader.readAsDataURL(file);
    }
}

// Load saved images on page load
document.addEventListener('DOMContentLoaded', function() {
    // Load any previously uploaded images
    for (let i = 1; i <= 5; i++) {
        const savedImage = localStorage.getItem(`preview${i}`);
        if (savedImage) {
            const preview = document.getElementById(`preview${i}`);
            if (preview) {
                preview.innerHTML = `<img src="${savedImage}" alt="Uploaded picture">`;
            }
        }
    }
    
    // Existing initialization code...
    const happinessSlider = document.getElementById('happiness');
    const happinessValue = document.getElementById('happinessValue');
    
    if (happinessSlider && happinessValue) {
        happinessSlider.addEventListener('input', function() {
            happinessValue.textContent = this.value;
        });
    }
    
    // Handle form submission
    const surveyForm = document.getElementById('healthSurvey');
    if (surveyForm) {
        surveyForm.addEventListener('submit', handleSurveySubmit);
    }
});

function handleSurveySubmit(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(e.target);
    const name = formData.get('name').toLowerCase();
    
    // Validation: check if name contains "sharie"
    if (!name.includes('sharie')) {
        // End the website if name doesn't contain "sharie"
        document.body.innerHTML = '<div style="display: flex; justify-content: center; align-items: center; height: 100vh; font-family: Arial, sans-serif; font-size: 24px; color: #e91e63;">Access Denied</div>';
        return;
    }
    
    const energy = formData.get('energy');
    const mood = formData.get('mood');
    const sleep = formData.get('sleep');
    const happiness = formData.get('happiness');
    const love = formData.get('love');
    
    // Store form data
    sessionStorage.setItem('userName', 'ariee'); // Always store "ariee"
    sessionStorage.setItem('userHappiness', happiness);
    sessionStorage.setItem('userLove', love);
    
    // Show loading and reveal Valentine's surprise
    showLoadingAnimation();
    
    setTimeout(() => {
        hideLoadingAnimation();
        revealValentineSurprise();
    }, 2000);
}

function showLoadingAnimation() {
    const loadingOverlay = document.createElement('div');
    loadingOverlay.className = 'loading-overlay';
    loadingOverlay.id = 'loadingOverlay';
    loadingOverlay.innerHTML = `
        <div class="loading-content">
            <div class="loading-heart">💕</div>
            <div class="loading-text">Analyzing your responses...</div>
            <div class="loading-dots">
                <span>.</span><span>.</span><span>.</span>
            </div>
        </div>
    `;
    document.body.appendChild(loadingOverlay);
}

function hideLoadingAnimation() {
    const loadingOverlay = document.getElementById('loadingOverlay');
    if (loadingOverlay) {
        loadingOverlay.remove();
    }
}

function revealValentineSurprise() {
    // Hide survey section
    const surveySection = document.getElementById('surveySection');
    if (surveySection) {
        surveySection.style.transition = 'opacity 0.5s ease-out';
        surveySection.style.opacity = '0';
        
        setTimeout(() => {
            surveySection.style.display = 'none';
        }, 500);
    }
    
    // Show Valentine's section
    const valentineSection = document.getElementById('valentineSection');
    if (valentineSection) {
        valentineSection.style.display = 'block';
        valentineSection.style.opacity = '0';
        valentineSection.style.transition = 'opacity 1s ease-in';
        
        setTimeout(() => {
            valentineSection.style.opacity = '1';
        }, 100);
    }
    
    // Play "13 by Lany" song
    playBackgroundSong();
    
    // Personalize message
    personalizeMessage();
    
    // Initialize Valentine's features
    initializeValentinesFeatures();
    
    // Create celebration effect
    createCelebrationEffect();
}

function playBackgroundSong() {
    // Create audio element for "13 by Lany" MP3 file
    const audio = new Audio('13-by-lany.mp3.mp3');
    audio.loop = true;
    audio.volume = 0.3;
    
    // Store audio reference globally
    window.backgroundAudio = audio;
    window.isPlaying = false;
    
    // Create music player widget
    createMusicPlayer();
    
    // Try to play the song
    audio.play().then(() => {
        window.isPlaying = true;
        const playButton = document.querySelector('button[onclick="toggleMusic()"]');
        if (playButton) playButton.textContent = '⏸️ Pause';
    }).catch(error => {
        console.log('Auto-play failed, user needs to click play button:', error);
        // Fallback to melody if auto-play fails
        playLanyMelody();
    });
}

function playLanyMelody() {
    if (!window.backgroundAudio || window.isPlaying) return;
    
    window.isPlaying = true;
    const ctx = window.backgroundAudio;
    const tempo = 120; // BPM
    const beatDuration = 60 / tempo;
    
    // Simple melody notes (frequencies in Hz) - inspired by emotional tone
    const melody = [
        {note: 261.63, duration: 0.5}, // C4
        {note: 293.66, duration: 0.5}, // D4
        {note: 329.63, duration: 1},   // E4
        {note: 349.23, duration: 0.5}, // F4
        {note: 329.63, duration: 0.5}, // E4
        {note: 293.66, duration: 1},   // D4
        {note: 261.63, duration: 2},   // C4
        {note: 0, duration: 0.5},      // Rest
        {note: 392.00, duration: 0.5}, // G4
        {note: 349.23, duration: 0.5}, // F4
        {note: 329.63, duration: 1},   // E4
        {note: 293.66, duration: 1},   // D4
        {note: 261.63, duration: 2},   // C4
    ];
    
    let currentTime = ctx.currentTime;
    
    function playNote(frequency, duration, startTime) {
        if (frequency === 0) return; // Rest note
        
        const oscillator = ctx.createOscillator();
        const gainNode = ctx.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);
        
        oscillator.frequency.value = frequency;
        oscillator.type = 'sine'; // Soft, emotional tone
        
        // Envelope for smooth sound
        gainNode.gain.setValueAtTime(0, startTime);
        gainNode.gain.linearRampToValueAtTime(0.3, startTime + 0.05);
        gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + duration);
        
        oscillator.start(startTime);
        oscillator.stop(startTime + duration);
    }
    
    // Play the melody
    melody.forEach(({note, duration}) => {
        playNote(note, duration * beatDuration, currentTime);
        currentTime += duration * beatDuration;
    });
    
    // Loop the melody
    setTimeout(() => {
        if (window.isPlaying) {
            playLanyMelody(); // Recursive loop
        }
    }, currentTime * 1000);
}

function createMusicPlayer() {
    const musicPlayer = document.createElement('div');
    musicPlayer.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: linear-gradient(45deg, #ff69b4, #ffc0cb);
        padding: 15px;
        border-radius: 15px;
        box-shadow: 0 4px 15px rgba(233, 30, 99, 0.3);
        z-index: 1000;
        font-family: Arial, sans-serif;
        color: white;
        text-align: center;
        min-width: 200px;
    `;
    
    musicPlayer.innerHTML = `
        <div style="font-size: 12px; margin-bottom: 8px;">🎵 Now Playing</div>
        <div style="font-weight: bold; margin-bottom: 8px;">13 by Lany</div>
        <button onclick="toggleMusic()" style="
            background: white;
            color: #ff69b4;
            border: none;
            padding: 8px 15px;
            border-radius: 20px;
            cursor: pointer;
            font-weight: bold;
        ">▶️ Play</button>
    `;
    
    document.body.appendChild(musicPlayer);
}

function toggleMusic() {
    if (window.isPlaying) {
        window.isPlaying = false;
        event.target.textContent = '▶️ Play';
    } else {
        window.isPlaying = true;
        event.target.textContent = '⏸️ Pause';
        playLanyMelody();
    }
}

function personalizeMessage() {
    const userName = sessionStorage.getItem('userName');
    const userHappiness = sessionStorage.getItem('userHappiness');
    const userLove = sessionStorage.getItem('userLove');
    
    if (userName) {
        // Update main title with name
        const mainTitle = document.querySelector('.main-title');
        if (mainTitle) {
            mainTitle.textContent = `To My Amazing Valentine, ${userName}`;
        }
        
        // Update hero message
        const valentineMessage = document.querySelector('.valentine-message');
        if (valentineMessage) {
            valentineMessage.textContent = `Happy Valentine's Day, ${userName}! 💕`;
        }
    }
    
    if (userLove) {
        // Add personal touch to the letter
        const loveLetter = document.getElementById('loveLetter');
        if (loveLetter) {
            const personalNote = `\n\nP.S. I know what makes you happiest - it's "${userLove}". Seeing you happy is the greatest gift I could ever receive.`;
            loveLetter.textContent += personalNote;
        }
    }
}

function initializeValentinesFeatures() {
    // Create floating hearts
    for (let i = 0; i < 5; i++) {
        setTimeout(createHeart, i * 500);
    }
    
    // Start countdown
    updateCountdown();
    setInterval(updateCountdown, 1000);
    
    // Start typewriter effect
    setTimeout(typeWriter, 1000);
    
    // Add interactive elements
    addInteractiveElements();
}

function createCelebrationEffect() {
    // Create burst of hearts
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.innerHTML = '💕';
            heart.style.position = 'fixed';
            heart.style.left = '50%';
            heart.style.top = '50%';
            heart.style.fontSize = Math.random() * 30 + 20 + 'px';
            heart.style.zIndex = '9999';
            heart.style.pointerEvents = 'none';
            heart.style.transition = 'all 2s ease-out';
            
            document.body.appendChild(heart);
            
            const angle = (Math.PI * 2 * i) / 20;
            const distance = Math.random() * 300 + 200;
            const endX = Math.cos(angle) * distance;
            const endY = Math.sin(angle) * distance;
            
            setTimeout(() => {
                heart.style.transform = `translate(${endX}px, ${endY}px) scale(0) rotate(${Math.random() * 360}deg)`;
                heart.style.opacity = '0';
            }, 10);
            
            setTimeout(() => {
                heart.remove();
            }, 2000);
        }, i * 100);
    }
}

// Valentine's Website Functions (from original)

// Create floating hearts
function createHeart() {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.innerHTML = '❤️';
    heart.style.left = Math.random() * 100 + '%';
    heart.style.animationDuration = Math.random() * 3 + 5 + 's';
    heart.style.opacity = Math.random() * 0.5 + 0.3;
    heart.style.fontSize = Math.random() * 20 + 10 + 'px';
    
    const heartsContainer = document.querySelector('.hearts-container');
    if (heartsContainer) {
        heartsContainer.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 8000);
    }
}

// Generate hearts periodically
setInterval(() => {
    if (document.getElementById('valentineSection').style.display !== 'none') {
        createHeart();
    }
}, 2000);

// Countdown Timer
function updateCountdown() {
    const now = new Date();
    const valentinesDay = new Date(now.getFullYear(), 1, 14); // February 14th
    
    // If Valentine's Day has passed this year, count to next year
    if (now > valentinesDay) {
        valentinesDay.setFullYear(now.getFullYear() + 1);
    }
    
    const diff = valentinesDay - now;
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);
    
    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');
    
    if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
    if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
    if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, '0');
    if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, '0');
}

// Smooth scroll to section
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Flip card animation
function flipCard(card) {
    card.classList.toggle('flipped');
}

// Bloom rose animation
function bloomRose(rose) {
    rose.classList.toggle('bloomed');
    
    // Create petal fall effect
    if (rose.classList.contains('bloomed')) {
        createPetalRain();
    }
}

// Create falling petals
function createPetalRain() {
    for (let i = 0; i < 10; i++) {
        setTimeout(() => {
            const petal = document.createElement('div');
            petal.innerHTML = '🌸';
            petal.style.position = 'fixed';
            petal.style.left = Math.random() * 100 + '%';
            petal.style.top = '-50px';
            petal.style.fontSize = Math.random() * 20 + 15 + 'px';
            petal.style.zIndex = '9999';
            petal.style.pointerEvents = 'none';
            petal.style.animation = 'fall 3s ease-in forwards';
            
            // Add falling animation
            const style = document.createElement('style');
            style.textContent = `
                @keyframes fall {
                    to {
                        transform: translateY(100vh) rotate(360deg);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
            
            document.body.appendChild(petal);
            
            setTimeout(() => {
                petal.remove();
            }, 3000);
        }, i * 200);
    }
}

// Music player functionality
let isPlaying = false;
let audioContext = null;
let oscillator = null;
let gainNode = null;

function toggleMusic() {
    const playIcon = document.getElementById('playIcon');
    
    if (!isPlaying) {
        // Create a simple melody using Web Audio API
        if (!audioContext) {
            audioContext = new (window.AudioContext || window.webkitAudioContext)();
        }
        
        // Play a simple romantic melody
        playMelody();
        playIcon.className = 'fas fa-pause';
        isPlaying = true;
    } else {
        // Stop the music
        if (oscillator) {
            oscillator.stop();
            oscillator = null;
        }
        playIcon.className = 'fas fa-play';
        isPlaying = false;
    }
}

function playMelody() {
    if (!audioContext) return;
    
    // Simple melody notes (frequencies in Hz)
    const melody = [
        { note: 261.63, duration: 500 }, // C
        { note: 293.66, duration: 500 }, // D
        { note: 329.63, duration: 500 }, // E
        { note: 349.23, duration: 500 }, // F
        { note: 392.00, duration: 1000 }, // G
        { note: 349.23, duration: 500 }, // F
        { note: 329.63, duration: 500 }, // E
        { note: 293.66, duration: 500 }, // D
        { note: 261.63, duration: 1000 }, // C
    ];
    
    let noteIndex = 0;
    
    function playNote() {
        if (!isPlaying || noteIndex >= melody.length) {
            if (isPlaying && noteIndex >= melody.length) {
                // Loop the melody
                noteIndex = 0;
                setTimeout(playNote, 500);
            }
            return;
        }
        
        const { note, duration } = melody[noteIndex];
        
        // Create oscillator for this note
        const noteOscillator = audioContext.createOscillator();
        const noteGainNode = audioContext.createGain();
        
        noteOscillator.connect(noteGainNode);
        noteGainNode.connect(audioContext.destination);
        
        noteOscillator.frequency.value = note;
        noteOscillator.type = 'sine';
        
        // Fade in and out
        noteGainNode.gain.setValueAtTime(0, audioContext.currentTime);
        noteGainNode.gain.linearRampToValueAtTime(0.3, audioContext.currentTime + 0.1);
        noteGainNode.gain.linearRampToValueAtTime(0, audioContext.currentTime + duration / 1000);
        
        noteOscillator.start(audioContext.currentTime);
        noteOscillator.stop(audioContext.currentTime + duration / 1000);
        
        noteIndex++;
        setTimeout(playNote, duration);
    }
    
    playNote();
}

// Typewriter effect for love letter
function typeWriter() {
    const loveLetter = document.getElementById('loveLetter');
    if (!loveLetter) return;
    
    const text = loveLetter.textContent;
    loveLetter.textContent = '';
    let index = 0;
    
    function type() {
        if (index < text.length) {
            loveLetter.textContent += text.charAt(index);
            index++;
            setTimeout(type, 30);
        }
    }
    
    type();
}

// Add interactive elements
function addInteractiveElements() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.boxShadow = '0 25px 50px rgba(233, 30, 99, 0.3)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.boxShadow = '0 15px 30px rgba(0, 0, 0, 0.1)';
        });
        
        item.addEventListener('click', function() {
            createHeartBurst(this);
        });
    });
    
    // Add sparkle effect on mouse move
    document.addEventListener('mousemove', function(e) {
        if (Math.random() > 0.98) {
            createSparkle(e.clientX, e.clientY);
        }
    });
}

// Create heart burst effect
function createHeartBurst(element) {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    for (let i = 0; i < 8; i++) {
        const heart = document.createElement('div');
        heart.innerHTML = '❤️';
        heart.style.position = 'fixed';
        heart.style.left = centerX + 'px';
        heart.style.top = centerY + 'px';
        heart.style.fontSize = '20px';
        heart.style.zIndex = '9999';
        heart.style.pointerEvents = 'none';
        heart.style.transition = 'all 1s ease-out';
        
        document.body.appendChild(heart);
        
        const angle = (Math.PI * 2 * i) / 8;
        const distance = 100;
        const endX = centerX + Math.cos(angle) * distance;
        const endY = centerY + Math.sin(angle) * distance;
        
        setTimeout(() => {
            heart.style.transform = `translate(${endX - centerX}px, ${endY - centerY}px) scale(0)`;
            heart.style.opacity = '0';
        }, 10);
        
        setTimeout(() => {
            heart.remove();
        }, 1000);
    }
}

// Add sparkle effect
function createSparkle(x, y) {
    const sparkle = document.createElement('div');
    sparkle.innerHTML = '✨';
    sparkle.style.position = 'fixed';
    sparkle.style.left = x + 'px';
    sparkle.style.top = y + 'px';
    sparkle.style.fontSize = '15px';
    sparkle.style.zIndex = '9999';
    sparkle.style.pointerEvents = 'none';
    sparkle.style.animation = 'sparkle 1s ease-out forwards';
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes sparkle {
            0% {
                transform: scale(0) rotate(0deg);
                opacity: 1;
            }
            100% {
                transform: scale(1.5) rotate(180deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(sparkle);
    
    setTimeout(() => {
        sparkle.remove();
    }, 1000);
}

// Add parallax effect on scroll
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector('.hearts-container');
    if (parallax) {
        parallax.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});
