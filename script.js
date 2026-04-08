// PROJECT DATA
const projectsData = [
    {
        id: 1,
        number: "01",
        type: "video",
        video: "11.mp4",
        title: "CYBERPUNK EDGE",
        description: "High-energy AMV with intense beat synchronization and cyberpunk aesthetics.",
        tags: ["Action", "Cyberpunk", "Fast-paced"],
        year: "2024",
        role: "Editor & Colorist"
    },
    {
        id: 2,
        number: "02",
        type: "tech",
        title: "FACE RECOGNITION SYSTEM",
        description: "AI-powered attendance system using facial recognition technology with real-time detection.",
        tags: ["Python", "OpenCV", "Machine Learning"],
        year: "2024",
        role: "Lead Developer"
    },
    {
        id: 3,
        number: "03",
        type: "video",
        video: "12.mp4",
        title: "EMOTIONAL ROADS",
        description: "Cinematic storytelling with emotional pacing and atmospheric visuals.",
        tags: ["Drama", "Cinematic", "Slow-paced"],
        year: "2024",
        role: "Editor & Sound Designer"
    }
];

let currentIndex = 1; // Start with center card at index 1
let totalCards = projectsData.length;
let isAnimating = false;

// Create card HTML
function createCardHTML(project, position) {
    const isCenter = position === 'center';
    const positionClass = isCenter ? 'center' : (position === 'left' || position === 'right' ? position : '');
    
    if (project.type === "video") {
        return `
            <div class="carousel-card ${positionClass}" data-id="${project.id}" data-video="videos/${project.video}">
                <div class="card-number">${project.number}</div>
                <div class="card-media">
                    <video class="card-video" muted loop playsinline preload="metadata">
                        <source src="videos/${project.video}" type="video/mp4">
                    </video>
                </div>
                <div class="card-info">
                    <h3 class="card-title">${project.title}</h3>
                    <p class="card-description">${project.description}</p>
                    <div class="card-tags">
                        ${project.tags.map(tag => `<span>${tag}</span>`).join('')}
                    </div>
                    <div class="card-details">
                        <span>📅 ${project.year}</span>
                        <span>🎬 ${project.role}</span>
                    </div>
                </div>
            </div>
        `;
    } else {
        return `
            <div class="carousel-card ${positionClass}" data-id="${project.id}">
                <div class="card-number">${project.number}</div>
                <div class="card-media">
                    <div class="tech-placeholder">
                        <div class="tech-icon">
                            <svg width="45" height="45" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2">
                                <path d="M2 12h2M12 2v2M20 12h2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>
                                <circle cx="12" cy="12" r="4"/>
                            </svg>
                        </div>
                    </div>
                </div>
                <div class="card-info">
                    <h3 class="card-title">${project.title}</h3>
                    <p class="card-description">${project.description}</p>
                    <div class="card-tags">
                        ${project.tags.map(tag => `<span>${tag}</span>`).join('')}
                    </div>
                    <div class="card-details">
                        <span>📅 ${project.year}</span>
                        <span>💻 ${project.role}</span>
                    </div>
                </div>
            </div>
        `;
    }
}

// Update carousel with scale transition effect
function updateCarousel(direction) {
    if (isAnimating) return;
    isAnimating = true;
    
    const track = document.getElementById('carouselTrack');
    const dotsContainer = document.getElementById('carouselDots');
    if (!track) return;
    
    // Calculate indices for infinite loop
    // When scrolling right: center becomes previous right card
    // When scrolling left: center becomes previous left card
    let prevIndex = (currentIndex - 1 + totalCards) % totalCards;
    let nextIndex = (currentIndex + 1) % totalCards;
    
    const prevProject = projectsData[prevIndex];
    const currentProject = projectsData[currentIndex];
    const nextProject = projectsData[nextIndex];
    
    // Create HTML for three cards
    const html = `
        ${createCardHTML(prevProject, 'left')}
        ${createCardHTML(currentProject, 'center')}
        ${createCardHTML(nextProject, 'right')}
    `;
    
    track.innerHTML = html;
    
    // Add animation class for transition effect
    if (direction === 'next') {
        track.style.animation = 'none';
        track.offsetHeight; // Trigger reflow
        track.style.animation = 'slideInFromRight 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
    } else if (direction === 'prev') {
        track.style.animation = 'none';
        track.offsetHeight;
        track.style.animation = 'slideInFromLeft 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
    }
    
    // Update dots
    if (dotsContainer) {
        dotsContainer.innerHTML = projectsData.map((_, idx) => 
            `<div class="carousel-dot ${idx === currentIndex ? 'active' : ''}" data-index="${idx}"></div>`
        ).join('');
        
        document.querySelectorAll('.carousel-dot').forEach(dot => {
            dot.addEventListener('click', (e) => {
                if (isAnimating) return;
                const index = parseInt(e.target.getAttribute('data-index'));
                if (!isNaN(index) && index !== currentIndex) {
                    const newDirection = index > currentIndex ? 'next' : 'prev';
                    currentIndex = index;
                    updateCarousel(newDirection);
                    updateVideoPlayback();
                }
            });
        });
    }
    
    // Add click listeners for video modal
    const cards = document.querySelectorAll('.carousel-card');
    cards.forEach(card => {
        card.addEventListener('click', (e) => {
            if (e.target.closest('.card-tags') || e.target.closest('.card-details')) return;
            const videoSrc = card.getAttribute('data-video');
            if (videoSrc) {
                openVideoModal(videoSrc);
            }
        });
    });
    
    // Remove animation flag after animation completes
    setTimeout(() => {
        isAnimating = false;
    }, 500);
    
    updateVideoPlayback();
}

// Handle video hover play/pause
function updateVideoPlayback() {
    const videos = document.querySelectorAll('.card-video');
    videos.forEach(video => {
        video.addEventListener('mouseenter', () => {
            video.play().catch(e => console.log('Auto-play prevented:', e));
        });
        video.addEventListener('mouseleave', () => {
            video.pause();
            video.currentTime = 0;
        });
    });
}

// Video Modal Functions
function openVideoModal(videoSrc) {
    const modal = document.getElementById('videoModal');
    const modalVideo = document.getElementById('modalVideo');
    
    if (modal && modalVideo) {
        modalVideo.pause();
        modalVideo.src = videoSrc;
        modalVideo.load();
        modalVideo.play().catch(e => console.log('Play prevented:', e));
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeVideoModal() {
    const modal = document.getElementById('videoModal');
    const modalVideo = document.getElementById('modalVideo');
    
    if (modal && modalVideo) {
        modalVideo.pause();
        modalVideo.src = '';
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Navigation Functions with scale transition
function nextCard() {
    if (isAnimating) return;
    currentIndex = (currentIndex + 1) % totalCards;
    updateCarousel('next');
}

function prevCard() {
    if (isAnimating) return;
    currentIndex = (currentIndex - 1 + totalCards) % totalCards;
    updateCarousel('prev');
}

// THREE.JS 3D BACKGROUND
function init3DBackground() {
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x000000);
    scene.fog = new THREE.FogExp2(0x000000, 0.008);
    
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 30;
    
    const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('bgCanvas'), alpha: false });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 2000;
    const posArray = new Float32Array(particlesCount * 3);
    
    for (let i = 0; i < particlesCount * 3; i += 3) {
        posArray[i] = (Math.random() - 0.5) * 200;
        posArray[i + 1] = (Math.random() - 0.5) * 100;
        posArray[i + 2] = (Math.random() - 0.5) * 80;
    }
    
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    
    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.2,
        color: 0xffffff,
        transparent: true,
        opacity: 0.6,
        blending: THREE.AdditiveBlending
    });
    
    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);
    
    const torusKnotGeometry = new THREE.TorusKnotGeometry(8, 2, 200, 32, 3, 4);
    const torusKnotMaterial = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        wireframe: true,
        transparent: true,
        opacity: 0.15,
        emissive: 0x111111
    });
    const torusKnot = new THREE.Mesh(torusKnotGeometry, torusKnotMaterial);
    scene.add(torusKnot);
    
    const cubes = [];
    const cubeColors = [0xffffff, 0xdddddd, 0xaaaaaa, 0x888888];
    
    for (let i = 0; i < 50; i++) {
        const size = Math.random() * 0.5 + 0.2;
        const geometry = new THREE.BoxGeometry(size, size, size);
        const material = new THREE.MeshStandardMaterial({
            color: cubeColors[Math.floor(Math.random() * cubeColors.length)],
            wireframe: Math.random() > 0.7,
            transparent: true,
            opacity: 0.3 + Math.random() * 0.3
        });
        const cube = new THREE.Mesh(geometry, material);
        cube.position.x = (Math.random() - 0.5) * 80;
        cube.position.y = (Math.random() - 0.5) * 50;
        cube.position.z = (Math.random() - 0.5) * 60;
        cube.rotation.x = Math.random() * Math.PI * 2;
        cube.rotation.y = Math.random() * Math.PI * 2;
        cube.userData = {
            speedX: (Math.random() - 0.5) * 0.01,
            speedY: (Math.random() - 0.5) * 0.01,
            speedZ: (Math.random() - 0.5) * 0.01,
            floatSpeed: 0.5 + Math.random() * 1,
            floatOffset: Math.random() * Math.PI * 2
        };
        scene.add(cube);
        cubes.push(cube);
    }
    
    const ambientLight = new THREE.AmbientLight(0x111111);
    scene.add(ambientLight);
    
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(1, 1, 1);
    scene.add(directionalLight);
    
    let targetRotationX = 0;
    let targetRotationY = 0;
    let scrollPercent = 0;
    let mouseX = 0;
    let mouseY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    });
    
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        scrollPercent = maxScroll > 0 ? scrollY / maxScroll : 0;
        
        targetRotationY = scrollPercent * Math.PI * 2;
        targetRotationX = scrollPercent * Math.PI;
        camera.position.z = 30 - scrollPercent * 10;
        particlesMaterial.opacity = 0.6 + scrollPercent * 0.3;
    });
    
    let time = 0;
    
    function animate() {
        requestAnimationFrame(animate);
        time += 0.005;
        
        torusKnot.rotation.x += 0.005;
        torusKnot.rotation.y += 0.007;
        torusKnot.rotation.z += 0.003;
        
        torusKnot.rotation.x += (targetRotationX - torusKnot.rotation.x) * 0.05;
        torusKnot.rotation.y += (targetRotationY - torusKnot.rotation.y) * 0.05;
        
        particlesMesh.rotation.y = time * 0.05;
        particlesMesh.rotation.x = Math.sin(time * 0.2) * 0.2;
        
        cubes.forEach((cube) => {
            cube.rotation.x += cube.userData.speedX;
            cube.rotation.y += cube.userData.speedY;
            cube.rotation.z += cube.userData.speedZ;
            cube.position.y += Math.sin(time * cube.userData.floatSpeed + cube.userData.floatOffset) * 0.003;
            cube.position.x += Math.cos(time * cube.userData.floatSpeed * 0.7) * 0.002;
        });
        
        camera.position.x += (mouseX * 2 - camera.position.x) * 0.05;
        camera.position.y += (-mouseY * 1.5 - camera.position.y) * 0.05;
        camera.lookAt(0, 0, 0);
        
        renderer.render(scene, camera);
    }
    
    animate();
    
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
    
    const themeObserver = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.attributeName === 'class') {
                const isLight = document.body.classList.contains('light-mode');
                if (isLight) {
                    scene.background = new THREE.Color(0xf5f5f0);
                    scene.fog = new THREE.FogExp2(0xf5f5f0, 0.008);
                    particlesMaterial.color.setHex(0x333333);
                    torusKnotMaterial.color.setHex(0x333333);
                } else {
                    scene.background = new THREE.Color(0x000000);
                    scene.fog = new THREE.FogExp2(0x000000, 0.008);
                    particlesMaterial.color.setHex(0xffffff);
                    torusKnotMaterial.color.setHex(0xffffff);
                }
            }
        });
    });
    themeObserver.observe(document.body, { attributes: true });
}

// THEME TOGGLE
function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        body.classList.add('light-mode');
    } else if (savedTheme === 'dark') {
        body.classList.remove('light-mode');
    } else {
        const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
        if (prefersLight) {
            body.classList.add('light-mode');
        }
    }
    
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            body.classList.toggle('light-mode');
            localStorage.setItem('theme', body.classList.contains('light-mode') ? 'light' : 'dark');
        });
    }
}

// TYPEWRITER ANIMATION
function initTypewriter() {
    const phrases = [
        "an AMV Editor.",
        "a Visual Artist.",
        "a Storyteller.",
        "Haikal."
    ];
    
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typewriterElement = document.getElementById('typewriter');
    
    function typeEffect() {
        if (!typewriterElement) return;
        
        const currentPhrase = phrases[phraseIndex];
        
        if (isDeleting) {
            typewriterElement.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typewriterElement.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
        }
        
        if (!isDeleting && charIndex === currentPhrase.length) {
            isDeleting = true;
            setTimeout(typeEffect, 2500);
            return;
        }
        
        if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            setTimeout(typeEffect, 500);
            return;
        }
        
        setTimeout(typeEffect, isDeleting ? 80 : 120);
    }
    
    setTimeout(typeEffect, 500);
}

// CUSTOM CURSOR
function initCustomCursor() {
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');
    
    if (!cursorDot || !cursorOutline) return;
    
    window.addEventListener('mousemove', (e) => {
        cursorDot.style.transform = `translate(${e.clientX - 3}px, ${e.clientY - 3}px)`;
        cursorOutline.style.transform = `translate(${e.clientX - 20}px, ${e.clientY - 20}px)`;
    });
    
    const hoverElements = document.querySelectorAll('a, button, .carousel-card, .hobby-card, .premium-frame');
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorOutline.style.transform = `scale(1.5)`;
            cursorOutline.style.borderColor = 'rgba(255,255,255,0.9)';
        });
        el.addEventListener('mouseleave', () => {
            cursorOutline.style.transform = `scale(1)`;
            cursorOutline.style.borderColor = 'rgba(255,255,255,0.5)';
        });
    });
    
    const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.attributeName === 'class') {
                const isLight = document.body.classList.contains('light-mode');
                cursorDot.style.backgroundColor = isLight ? '#1a1a1a' : '#ffffff';
                cursorOutline.style.borderColor = isLight ? 'rgba(26, 26, 26, 0.5)' : 'rgba(255, 255, 255, 0.5)';
            }
        });
    });
    observer.observe(document.body, { attributes: true });
}

// SCROLL REVEAL ANIMATIONS
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right, .scroll-reveal-delay, .scroll-reveal-stagger');
    
    function checkReveal() {
        const windowHeight = window.innerHeight;
        const revealThreshold = 150;
        
        revealElements.forEach((el, index) => {
            const rect = el.getBoundingClientRect();
            const isVisible = rect.top < windowHeight - revealThreshold && rect.bottom > 0;
            
            if (isVisible && !el.classList.contains('revealed') && !el.classList.contains('revealed-left') && !el.classList.contains('revealed-right') && !el.classList.contains('revealed-delay')) {
                
                if (el.classList.contains('scroll-reveal')) {
                    el.classList.add('revealed');
                } else if (el.classList.contains('scroll-reveal-left')) {
                    el.classList.add('revealed-left');
                } else if (el.classList.contains('scroll-reveal-right')) {
                    el.classList.add('revealed-right');
                } else if (el.classList.contains('scroll-reveal-delay')) {
                    el.classList.add('revealed-delay');
                } else if (el.classList.contains('scroll-reveal-stagger')) {
                    setTimeout(() => {
                        el.classList.add('revealed');
                    }, index * 100);
                }
            }
        });
    }
    
    window.addEventListener('scroll', checkReveal);
    checkReveal();
}

// SMOOTH SCROLL FOR NAVIGATION
function initSmoothScroll() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}

// MOBILE MENU TOGGLE
function initMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            if (navLinks.classList.contains('active')) {
                navLinks.style.display = 'flex';
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '80px';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.backgroundColor = document.body.classList.contains('light-mode') ? '#f5f5f0' : '#000000';
                navLinks.style.padding = '2rem';
                navLinks.style.gap = '1.5rem';
                navLinks.style.alignItems = 'center';
                navLinks.style.borderBottom = document.body.classList.contains('light-mode') ? '1px solid #e0e0e0' : '1px solid #222';
                navLinks.style.zIndex = '999';
            } else {
                navLinks.style.display = '';
            }
        });
    }
}

// PAGE LOAD ANIMATIONS
function initLoadAnimations() {
    const loadElements = document.querySelectorAll('.animate-on-load');
    loadElements.forEach(el => {
        const animType = el.getAttribute('data-anim');
        if (animType === 'fadeUp') el.classList.add('fadeUp');
        else if (animType === 'fadeUpDelay') el.classList.add('fadeUpDelay');
        else if (animType === 'fadeUpDelay2') el.classList.add('fadeUpDelay2');
        else if (animType === 'fadeUpDelay3') el.classList.add('fadeUpDelay3');
        else if (animType === 'fadeRight') el.classList.add('fadeRight');
    });
}

// PARALLAX EFFECT
function initParallax() {
    const heroImage = document.querySelector('.hero-image');
    if (heroImage) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            heroImage.style.transform = `translateY(${scrolled * 0.3}px)`;
        });
    }
}

// DYNAMIC YEAR
function initDynamicYear() {
    const footerYear = document.querySelector('.footer-content p');
    if (footerYear) {
        const currentYear = new Date().getFullYear();
        footerYear.innerHTML = `© ${currentYear} Haikal — Creative Portfolio`;
    }
}

// SCROLL PROGRESS BAR
function initScrollProgress() {
    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
        
        let progressBar = document.querySelector('.scroll-progress');
        if (!progressBar && scrolled > 0) {
            progressBar = document.createElement('div');
            progressBar.className = 'scroll-progress';
            progressBar.style.position = 'fixed';
            progressBar.style.top = '0';
            progressBar.style.left = '0';
            progressBar.style.width = '0%';
            progressBar.style.height = '3px';
            progressBar.style.backgroundColor = '#ffffff';
            progressBar.style.zIndex = '10000';
            document.body.appendChild(progressBar);
        }
        
        if (progressBar) {
            progressBar.style.width = scrolled + '%';
            const isLight = document.body.classList.contains('light-mode');
            progressBar.style.backgroundColor = isLight ? '#1a1a1a' : '#ffffff';
        }
    });
}

// KEYBOARD NAVIGATION
function initKeyboardNav() {
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            prevCard();
        } else if (e.key === 'ArrowRight') {
            nextCard();
        } else if (e.key === 'Escape') {
            closeVideoModal();
        }
    });
}

// Add CSS animations for slide transitions
function addAnimationStyles() {
    const styleSheet = document.createElement("style");
    styleSheet.textContent = `
        @keyframes slideInFromRight {
            from {
                opacity: 0.7;
                transform: translateX(100px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }
        
        @keyframes slideInFromLeft {
            from {
                opacity: 0.7;
                transform: translateX(-100px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }
        
        .carousel-track {
            transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        }
    `;
    document.head.appendChild(styleSheet);
}

// INITIALIZE EVERYTHING
document.addEventListener('DOMContentLoaded', () => {
    addAnimationStyles();
    updateCarousel();
    init3DBackground();
    initThemeToggle();
    initTypewriter();
    initCustomCursor();
    initScrollReveal();
    initSmoothScroll();
    initMobileMenu();
    initLoadAnimations();
    initParallax();
    initDynamicYear();
    initScrollProgress();
    initKeyboardNav();
    
    // Setup navigation buttons
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const modalClose = document.getElementById('modalClose');
    const modalOverlay = document.querySelector('.modal-overlay');
    
    if (prevBtn) prevBtn.addEventListener('click', prevCard);
    if (nextBtn) nextBtn.addEventListener('click', nextCard);
    if (modalClose) modalClose.addEventListener('click', closeVideoModal);
    if (modalOverlay) modalOverlay.addEventListener('click', closeVideoModal);
});

window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});