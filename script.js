// Function to show forgiven message
function showForgivenMessage() {
    const forgivenMessage = document.getElementById('forgivenMessage');
    forgivenMessage.classList.add('show');
    
    // Add extra heart animations when forgiveness is granted
    createExtraHearts();
    
    // Optional: Hide the message after some time
    setTimeout(() => {
        forgivenMessage.addEventListener('click', () => {
            forgivenMessage.classList.remove('show');
        });
    }, 1000);
}

// Create extra hearts animation for celebration
function createExtraHearts() {
    const heartsContainer = document.querySelector('.hearts-container');
    
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'heart celebration-heart';
            heart.textContent = ['💖', '💕', '💗', '💝', '💞'][Math.floor(Math.random() * 5)];
            heart.style.left = Math.random() * 100 + '%';
            heart.style.fontSize = (Math.random() * 10 + 20) + 'px';
            heart.style.animationDuration = (Math.random() * 3 + 2) + 's';
            heart.style.opacity = '0.8';
            
            heartsContainer.appendChild(heart);
            
            // Remove heart after animation
            setTimeout(() => {
                if (heart.parentNode) {
                    heart.parentNode.removeChild(heart);
                }
            }, 5000);
        }, i * 100);
    }
}

// Add CSS for celebration hearts
const celebrationHeartStyle = document.createElement('style');
celebrationHeartStyle.textContent = `
    .celebration-heart {
        animation: celebrationFloat 3s ease-out forwards !important;
    }
    
    @keyframes celebrationFloat {
        0% {
            transform: translateY(100vh) scale(0) rotate(0deg);
            opacity: 0;
        }
        20% {
            opacity: 0.8;
            transform: translateY(80vh) scale(1) rotate(90deg);
        }
        100% {
            transform: translateY(-20vh) scale(0.5) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(celebrationHeartStyle);

// Enhanced floating text animation trigger
function triggerFloatingText() {
    const floatingText = document.getElementById('floatingText');
    floatingText.style.animationPlayState = 'running';
}

// Add mouse movement effect for subtle interactivity
document.addEventListener('mousemove', (e) => {
    const hearts = document.querySelectorAll('.heart');
    const mouseX = e.clientX;
    const mouseY = e.clientY;
    
    hearts.forEach((heart, index) => {
        const heartRect = heart.getBoundingClientRect();
        const heartX = heartRect.left + heartRect.width / 2;
        const heartY = heartRect.top + heartRect.height / 2;
        
        const distanceX = mouseX - heartX;
        const distanceY = mouseY - heartY;
        const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);
        
        if (distance < 100) {
            const moveX = (distanceX / distance) * 20;
            const moveY = (distanceY / distance) * 20;
            heart.style.transform = `translate(${moveX}px, ${moveY}px)`;
        } else {
            heart.style.transform = 'translate(0, 0)';
        }
    });
});

// Add gentle background music visualization (visual only)
function createMusicVisualization() {
    const container = document.querySelector('body');
    
    for (let i = 0; i < 5; i++) {
        const musicNote = document.createElement('div');
        musicNote.textContent = ['♪', '♫', '♬', '♩', '♭'][i];
        musicNote.style.position = 'fixed';
        musicNote.style.fontSize = '20px';
        musicNote.style.color = 'rgba(139, 72, 87, 0.3)';
        musicNote.style.pointerEvents = 'none';
        musicNote.style.zIndex = '1';
        musicNote.style.left = Math.random() * 100 + '%';
        musicNote.style.top = Math.random() * 100 + '%';
        musicNote.style.animation = `musicFloat ${5 + Math.random() * 3}s ease-in-out infinite`;
        musicNote.style.animationDelay = Math.random() * 2 + 's';
        
        container.appendChild(musicNote);
    }
}

// Add CSS for music notes
const musicNotesStyle = document.createElement('style');
musicNotesStyle.textContent = `
    @keyframes musicFloat {
        0%, 100% {
            transform: translateY(0px) rotate(0deg);
            opacity: 0.3;
        }
        50% {
            transform: translateY(-20px) rotate(10deg);
            opacity: 0.6;
        }
    }
`;
document.head.appendChild(musicNotesStyle);

// Initialize music visualization
document.addEventListener('DOMContentLoaded', () => {
    createMusicVisualization();
    
    // Start floating text animation after page load
    setTimeout(() => {
        triggerFloatingText();
    }, 3000);
});

// Add sparkle effect on button hover
document.addEventListener('DOMContentLoaded', () => {
    const forgivenButton = document.querySelector('.forgive-button');
    
    if (forgivenButton) {
        forgivenButton.addEventListener('mouseenter', () => {
            createSparkles(forgivenButton);
        });
    }
});

function createSparkles(element) {
    const rect = element.getBoundingClientRect();
    
    for (let i = 0; i < 6; i++) {
        const sparkle = document.createElement('div');
        sparkle.textContent = '✨';
        sparkle.style.position = 'fixed';
        sparkle.style.left = rect.left + Math.random() * rect.width + 'px';
        sparkle.style.top = rect.top + Math.random() * rect.height + 'px';
        sparkle.style.fontSize = '12px';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.zIndex = '1000';
        sparkle.style.animation = 'sparkleAnimation 1s ease-out forwards';
        
        document.body.appendChild(sparkle);
        
        setTimeout(() => {
            if (sparkle.parentNode) {
                sparkle.parentNode.removeChild(sparkle);
            }
        }, 1000);
    }
}

// Add sparkle animation CSS
const sparkleStyle = document.createElement('style');
sparkleStyle.textContent = `
    @keyframes sparkleAnimation {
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
document.head.appendChild(sparkleStyle);