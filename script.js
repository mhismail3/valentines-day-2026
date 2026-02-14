// ========================================
// PHOTO CONFIGURATION
// ========================================
// Add your photos here! Just drop images in the images/ folder
// and add them to this array. They'll automatically scatter across the page.

const PHOTOS = [
    { src: 'images/2021-06-11 17.09.50 My Nikkah 00420.jpg', caption: '' },
    { src: 'images/695beac3-821d-4269-8450-78a58b5dd909.jpg', caption: '' },
    { src: 'images/IMG_0106.JPG', caption: '' },
    { src: 'images/IMG_5531.jpeg', caption: '' },
    { src: 'images/IMG_6186.jpeg', caption: '' },
    { src: 'images/IMG_6781.jpeg', caption: '' },
    { src: 'images/IMG_9803.jpeg', caption: '' },
    // Add more photos by adding lines like:
    // { src: 'images/your-photo.jpg', caption: '' },
];

// ========================================
// SCATTERED POLAROIDS SYSTEM
// ========================================

// Predefined positions for polaroids (responsive and non-overlapping)
const POLAROID_POSITIONS = [
    { top: '15%', left: '5%', rotation: -8 },
    { top: '25%', right: '8%', rotation: 12 },
    { top: '45%', left: '3%', rotation: -5 },
    { top: '60%', right: '6%', rotation: 8 },
    { top: '75%', left: '7%', rotation: -12 },
    { top: '85%', right: '10%', rotation: 6 },
    { top: '35%', left: '8%', rotation: -3 },
    { top: '70%', right: '8%', rotation: 10 },
];

function createScatteredPolaroids() {
    const container = document.getElementById('scatteredPolaroids');
    if (!container) return;

    // Clear existing polaroids
    container.innerHTML = '';

    PHOTOS.forEach((photo, index) => {
        // Use predefined positions, cycling through if more photos than positions
        const position = POLAROID_POSITIONS[index % POLAROID_POSITIONS.length];

        const polaroid = document.createElement('div');
        polaroid.className = 'scattered-polaroid';
        polaroid.style.cssText = `
            ${position.top ? `top: ${position.top};` : ''}
            ${position.bottom ? `bottom: ${position.bottom};` : ''}
            ${position.left ? `left: ${position.left};` : ''}
            ${position.right ? `right: ${position.right};` : ''}
            transform: rotate(${position.rotation}deg);
        `;

        // Check if image exists, otherwise show placeholder
        const img = new Image();
        img.src = photo.src;

        img.onload = function() {
            polaroid.innerHTML = `
                <div class="polaroid-inner">
                    <img src="${photo.src}" alt="${photo.caption}" class="polaroid-photo">
                    ${photo.caption ? `<div class="polaroid-caption">${photo.caption}</div>` : ''}
                </div>
            `;
        };

        img.onerror = function() {
            // Show placeholder if image doesn't exist
            polaroid.innerHTML = `
                <div class="polaroid-inner">
                    <div class="polaroid-photo" style="background: linear-gradient(135deg, #f0e9e4 0%, #e8dfd8 100%); display: flex; align-items: center; justify-content: center; color: var(--burgundy); opacity: 0.6;">
                        <svg viewBox="0 0 24 24" width="48" height="48" fill="currentColor">
                            <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/>
                        </svg>
                    </div>
                    ${photo.caption ? `<div class="polaroid-caption">${photo.caption}</div>` : ''}
                </div>
            `;
        };

        // Click to enlarge
        polaroid.addEventListener('click', function(e) {
            if (this.classList.contains('enlarged')) {
                this.classList.remove('enlarged');
                const backdrop = document.querySelector('.polaroid-backdrop');
                if (backdrop) backdrop.remove();
            } else {
                // Close any other enlarged polaroids
                document.querySelectorAll('.scattered-polaroid.enlarged').forEach(p => {
                    p.classList.remove('enlarged');
                });
                const oldBackdrop = document.querySelector('.polaroid-backdrop');
                if (oldBackdrop) oldBackdrop.remove();

                // Create backdrop FIRST
                const backdrop = document.createElement('div');
                backdrop.className = 'polaroid-backdrop';
                document.body.appendChild(backdrop);

                // Then enlarge the polaroid (so it's on top in DOM order)
                this.classList.add('enlarged');

                // Move polaroid to body to escape parent stacking context
                const parent = this.parentElement;
                const originalIndex = Array.from(parent.children).indexOf(this);
                document.body.appendChild(this);

                backdrop.addEventListener('click', () => {
                    this.classList.remove('enlarged');
                    backdrop.remove();
                    // Move polaroid back to original container
                    if (parent && parent.children[originalIndex]) {
                        parent.insertBefore(this, parent.children[originalIndex]);
                    } else {
                        parent.appendChild(this);
                    }
                });
            }
        });

        container.appendChild(polaroid);
    });
}

// Initialize polaroids when page loads
document.addEventListener('DOMContentLoaded', createScatteredPolaroids);

// ========================================
// FLOATING HEARTS ANIMATION
// ========================================

function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');

    heart.style.left = Math.random() * 100 + '%';
    const duration = 6 + Math.random() * 6;
    heart.style.animationDuration = duration + 's';
    heart.style.animationDelay = Math.random() * 2 + 's';

    const scale = 0.7 + Math.random() * 0.6;
    heart.style.transform = `scale(${scale})`;

    const colors = ['#d88b8e', '#8b2635', '#f4e4e6', '#d4af37'];
    const heartColor = colors[Math.floor(Math.random() * colors.length)];

    const style = document.createElement('style');
    style.textContent = `
        .heart:nth-last-child(1)::before,
        .heart:nth-last-child(1)::after {
            background: ${heartColor};
        }
    `;
    document.head.appendChild(style);

    const heartsContainer = document.getElementById('heartsContainer');
    heartsContainer.appendChild(heart);

    setTimeout(() => heart.remove(), duration * 1000 + 2000);
}

// Create initial hearts
for (let i = 0; i < 15; i++) {
    setTimeout(() => createHeart(), i * 300);
}

// Continuously create new hearts
setInterval(createHeart, 2000);

// ========================================
// SCROLL REVEAL ANIMATION
// ========================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.classList.add('scroll-reveal');
        observer.observe(section);
    });

    const recipeCards = document.querySelectorAll('.recipe-card');
    recipeCards.forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.1}s`;
    });
});

// ========================================
// SMOOTH SCROLLING
// ========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========================================
// RECIPE CARD HOVER EFFECTS
// ========================================

const recipeCards = document.querySelectorAll('.recipe-card');

recipeCards.forEach(card => {
    const icon = card.querySelector('.recipe-icon');

    card.addEventListener('mouseenter', () => {
        if (icon) icon.style.transform = 'scale(1.2) rotate(5deg)';
    });

    card.addEventListener('mouseleave', () => {
        if (icon) icon.style.transform = '';
    });
});

// ========================================
// PARALLAX EFFECT ON SCROLL
// ========================================

let ticking = false;

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            const scrolled = window.pageYOffset;

            // Hero parallax
            const hero = document.querySelector('.hero-content');
            if (hero) {
                hero.style.transform = `translateY(${scrolled * 0.3}px)`;
                hero.style.opacity = 1 - (scrolled / 500);
            }

            ticking = false;
        });

        ticking = true;
    }
});

// ========================================
// CONFETTI BURST ON PAGE LOAD
// ========================================

function createConfetti() {
    const colors = ['#d88b8e', '#8b2635', '#d4af37', '#f4e4e6'];

    for (let i = 0; i < 20; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: fixed;
            width: 8px;
            height: 8px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            top: -10px;
            left: ${Math.random() * 100}%;
            opacity: 0;
            animation: confettiFall ${2 + Math.random() * 2}s ease-out forwards;
            animation-delay: ${Math.random() * 0.5}s;
            z-index: 9999;
            pointer-events: none;
            border-radius: 50%;
        `;

        document.body.appendChild(confetti);
        setTimeout(() => confetti.remove(), 4000);
    }
}

const confettiStyle = document.createElement('style');
confettiStyle.textContent = `
    @keyframes confettiFall {
        0% {
            opacity: 1;
            transform: translateY(0) rotate(0deg);
        }
        100% {
            opacity: 0;
            transform: translateY(100vh) rotate(360deg);
        }
    }
`;
document.head.appendChild(confettiStyle);

window.addEventListener('load', () => {
    setTimeout(createConfetti, 500);
});

// ========================================
// EASTER EGG: CLICK HEART DIVIDER
// ========================================

const heartDivider = document.querySelector('.heart-divider');
if (heartDivider) {
    let clickCount = 0;
    heartDivider.style.cursor = 'pointer';
    heartDivider.title = 'Click me! 💕';

    heartDivider.addEventListener('click', () => {
        clickCount++;

        // Create burst of hearts
        for (let i = 0; i < 10; i++) {
            setTimeout(() => createHeart(), i * 100);
        }

        // Add pulse animation
        heartDivider.style.animation = 'heartPulse 0.5s ease-out';
        setTimeout(() => {
            heartDivider.style.animation = '';
        }, 500);

        if (clickCount === 5) {
            heartDivider.title = 'So many hearts! 💕';
        }
    });
}

const heartPulseStyle = document.createElement('style');
heartPulseStyle.textContent = `
    @keyframes heartPulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.3); }
    }

    .heart-divider {
        transition: transform 0.3s ease;
    }

    .heart-divider:hover {
        transform: scale(1.1);
    }
`;
document.head.appendChild(heartPulseStyle);

// ========================================
// CURSOR TRAIL EFFECT (DESKTOP ONLY)
// ========================================

let cursorTrail = [];
const maxTrailLength = 5;

document.addEventListener('mousemove', (e) => {
    if (window.innerWidth > 1024) {
        const trail = document.createElement('div');
        trail.style.cssText = `
            position: fixed;
            width: 4px;
            height: 4px;
            background: rgba(216, 139, 142, 0.5);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            left: ${e.clientX}px;
            top: ${e.clientY}px;
            animation: trailFade 0.5s ease-out forwards;
        `;

        document.body.appendChild(trail);
        cursorTrail.push(trail);

        if (cursorTrail.length > maxTrailLength) {
            const old = cursorTrail.shift();
            if (old) old.remove();
        }

        setTimeout(() => trail.remove(), 500);
    }
});

const trailStyle = document.createElement('style');
trailStyle.textContent = `
    @keyframes trailFade {
        to {
            opacity: 0;
            transform: scale(0);
        }
    }
`;
document.head.appendChild(trailStyle);

console.log('💕 Happy Valentine\'s Day! Made with love and Ninja Creami recipes 💕');
console.log('📸 To add photos: Add images to images/ folder and update PHOTOS array in script.js');
