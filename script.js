// ----------------------------------------
// CUSTOM CURSOR LOGIC
// ----------------------------------------
const cursorDot = document.querySelector('[data-cursor-dot]');
const cursorOutline = document.querySelector('[data-cursor-outline]');

window.addEventListener('mousemove', (e) => {
    const posX = e.clientX;
    const posY = e.clientY;

    // Dot strictly follows cursor
    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;

    // Outline follows with slight delay for smoothness
    cursorOutline.animate({
        left: `${posX}px`,
        top: `${posY}px`
    }, { duration: 500, fill: "forwards" });
});

// Cursor Hover Effects for Links/Buttons
const interactables = document.querySelectorAll('a, button, .glass-card, .project-card, .lightbox-close');

interactables.forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursorOutline.classList.add('cursor-hover');
    });
    el.addEventListener('mouseleave', () => {
        cursorOutline.classList.remove('cursor-hover');
    });
});

// ----------------------------------------
// SCROLL ANIMATIONS (Intersection Observer)
// ----------------------------------------
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            // Stop observing once animated
            observer.unobserve(entry.target); 
        }
    });
}, observerOptions);

const hiddenElements = document.querySelectorAll('.hidden');
hiddenElements.forEach(el => observer.observe(el));

// ----------------------------------------
// DYNAMIC TYPING EFFECT (Hero Section)
// ----------------------------------------
const typedTextSpan = document.querySelector(".typing-text");
const cursorSpan = document.querySelector(".cursor");

const textArray = ["Intelligent Systems", "Machine Learning Models", "Backend Architectures", "Full-Stack Platforms"];
const typingDelay = 100;
const erasingDelay = 50;
const newTextDelay = 2000; // Delay between current and next text
let textArrayIndex = 0;
let charIndex = 0;

function type() {
    if (charIndex < textArray[textArrayIndex].length) {
        if(!cursorSpan.classList.contains("typing")) cursorSpan.classList.add("typing");
        typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
        charIndex++;
        setTimeout(type, typingDelay);
    } 
    else {
        cursorSpan.classList.remove("typing");
        setTimeout(erase, newTextDelay);
    }
}

function erase() {
    if (charIndex > 0) {
        if(!cursorSpan.classList.contains("typing")) cursorSpan.classList.add("typing");
        typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex-1);
        charIndex--;
        setTimeout(erase, erasingDelay);
    } 
    else {
        cursorSpan.classList.remove("typing");
        textArrayIndex++;
        if(textArrayIndex >= textArray.length) textArrayIndex = 0;
        setTimeout(type, typingDelay + 1100);
    }
}

document.addEventListener("DOMContentLoaded", function() { // On DOM Load initiate the effect
    if(textArray.length) setTimeout(type, newTextDelay + 250);
});

// ----------------------------------------
// NAVBAR SCROLL EFFECT
// ----------------------------------------
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.padding = '1rem 0';
        navbar.style.background = 'rgba(15, 15, 15, 0.9)';
    } else {
        navbar.style.padding = '1.5rem 0';
        navbar.style.background = 'rgba(15, 15, 15, 0.7)';
    }
});

// ----------------------------------------
// 3D TILT EFFECT (VanillaTilt)
// ----------------------------------------
if (typeof VanillaTilt !== 'undefined') {
    VanillaTilt.init(document.querySelectorAll(".glass-card, .image-wrapper"), {
        max: 5,
        speed: 400,
        glare: true,
        "max-glare": 0.1,
    });
}

// ----------------------------------------
// MAGNETIC BUTTONS
// ----------------------------------------
const magneticElements = document.querySelectorAll('.btn, .social-btn, .project-links a');

magneticElements.forEach((el) => {
    el.addEventListener('mousemove', (e) => {
        const position = el.getBoundingClientRect();
        // Calculate distance from center
        const x = e.clientX - position.left - position.width / 2;
        const y = e.clientY - position.top - position.height / 2;
        
        // Move element slightly towards cursor
        el.style.transform = `translate(${x * 0.3}px, ${y * 0.5}px)`;
    });

    el.addEventListener('mouseleave', () => {
        // Reset position
        el.style.transform = '';
    });
});

// ----------------------------------------
// PARALLAX BACKGROUND SHAPES
// ----------------------------------------
const bgShapes = document.querySelectorAll('.bg-shape');

window.addEventListener('mousemove', (e) => {
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;

    bgShapes.forEach((shape, index) => {
        // Different speed for different shapes to create depth
        const speed = (index + 1) * 30;
        const moveX = (x * speed) - (speed / 2);
        const moveY = (y * speed) - (speed / 2);
        
        shape.animate({
            transform: `translate(${moveX}px, ${moveY}px)`
        }, { duration: 3000, fill: "forwards", easing: "ease-out" });
    });
});

// ----------------------------------------
// CARD GLOW EFFECT
// ----------------------------------------
const cards = document.querySelectorAll(".glass-card");
window.addEventListener("mousemove", (e) => {
    for(const card of cards) {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty("--mouse-x", `${x}px`);
        card.style.setProperty("--mouse-y", `${y}px`);
    }
});

// ----------------------------------------
// SCROLL PROGRESS BAR
// ----------------------------------------
const progressBar = document.getElementById('scroll-progress');
window.addEventListener('scroll', () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    progressBar.style.width = scrolled + "%";
});

// ----------------------------------------
// LIGHTBOX GALLERY LOGIC
// ----------------------------------------
const galleries = {
    'sih': [
        {src: 'sih.png', caption: 'Smart India Hackathon (SIH) 2025'}
    ],
    'datanyx': [
        {src: 'Datanyx_hackathoon_1.png', caption: 'DATANYX 2025 - Image 1'},
        {src: 'Datanyx_achievement_2.jpeg', caption: 'DATANYX 2025 - Image 2'},
        {src: 'Datanyx_hackathoon_3.png', caption: 'DATANYX 2025 - Image 3'},
        {src: 'Datanyx_hackathoon_4.png', caption: 'DATANYX 2025 - Image 4'}
    ],
    'zenith': [
        {src: 'Zenith_hackathon_1.png', caption: 'ZENITH 2025 - Image 1'},
        {src: 'Zenith_hackathon_2.jpg', caption: 'ZENITH 2025 - Image 2'},
        {src: 'Zenith_hackathon_3.png', caption: 'ZENITH 2025 - Image 3'},
        {src: 'Zenith_hackathon_4.png', caption: 'ZENITH 2025 - Image 4'}
    ]
};

let currentGallery = [];
let currentIndex = 0;

function openLightbox(galleryId) {
    // If the gallery was opened from a slider, synchronize the index
    if(inlineSliders[galleryId]) {
        currentIndex = inlineSliders[galleryId].currentIndex;
    } else {
        currentIndex = 0;
    }
    
    currentGallery = galleries[galleryId];
    updateLightboxContent();
    document.getElementById('lightbox').classList.add('active');
}

function closeLightbox() {
    document.getElementById('lightbox').classList.remove('active');
}

function changeLightboxImage(direction) {
    currentIndex += direction;
    if (currentIndex >= currentGallery.length) currentIndex = 0;
    if (currentIndex < 0) currentIndex = currentGallery.length - 1;
    updateLightboxContent();
}

function updateLightboxContent() {
    const img = document.getElementById('lightbox-img');
    const caption = document.getElementById('lightbox-caption');
    const prevBtn = document.querySelector('.lightbox-prev');
    const nextBtn = document.querySelector('.lightbox-next');
    
    img.src = currentGallery[currentIndex].src;
    caption.textContent = currentGallery[currentIndex].caption;
    
    if (currentGallery.length > 1) {
        prevBtn.style.display = 'block';
        nextBtn.style.display = 'block';
    } else {
        prevBtn.style.display = 'none';
        nextBtn.style.display = 'none';
    }
}

// ----------------------------------------
// INLINE SLIDERS LOGIC
// ----------------------------------------
const inlineSliders = {
    'datanyx': {
        currentIndex: 0,
        images: ['Datanyx_hackathoon_1.png', 'Datanyx_achievement_2.jpeg', 'Datanyx_hackathoon_3.png', 'Datanyx_hackathoon_4.png']
    },
    'zenith': {
        currentIndex: 0,
        images: ['Zenith_hackathon_1.png', 'Zenith_hackathon_2.jpg', 'Zenith_hackathon_3.png', 'Zenith_hackathon_4.png']
    }
};

function moveSlider(sliderId, direction, event) {
    // Prevent the click from bubbling up (e.g. to open the lightbox)
    if(event) event.stopPropagation();
    
    let slider = inlineSliders[sliderId];
    slider.currentIndex += direction;
    
    if (slider.currentIndex >= slider.images.length) slider.currentIndex = 0;
    if (slider.currentIndex < 0) slider.currentIndex = slider.images.length - 1;
    
    updateInlineSlider(sliderId);
}

function updateInlineSlider(sliderId) {
    let slider = inlineSliders[sliderId];
    let container = document.getElementById('slider-' + sliderId);
    let dotsContainer = document.getElementById('dots-' + sliderId);
    
    // Update images
    let imgs = container.getElementsByTagName('img');
    for (let i = 0; i < imgs.length; i++) {
        imgs[i].style.display = (i === slider.currentIndex) ? 'block' : 'none';
    }
    
    // Update dots
    if (dotsContainer) {
        let dots = dotsContainer.getElementsByClassName('dot');
        for (let i = 0; i < dots.length; i++) {
            dots[i].className = dots[i].className.replace(' active', '');
            if (i === slider.currentIndex) {
                dots[i].className += ' active';
            }
        }
    }
}
