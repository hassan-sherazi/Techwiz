/**
 * Animations JavaScript for FurShield
 * Handles scroll animations, hover effects, and interactive elements
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all animation components
    initScrollAnimations();
    initHoverEffects();
    initParallaxEffects();
    initTypingEffects();
    initCounters();
});

/**
 * Initialize scroll-triggered animations using Intersection Observer
 */
function initScrollAnimations() {
    // Elements to observe for scroll animations
    const animatedElements = document.querySelectorAll(
        '.animated-text, .animated-image, .feature-card, .step, ' +
        '.testimonial-card, .scroll-animation, .staggered-animation, ' +
        '.fade-in, .fade-in-up, .fade-in-down, .fade-in-left, .fade-in-right'
    );

    // Create intersection observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // For counters, trigger counting animation when visible
                if (entry.target.classList.contains('counter')) {
                    animateCounter(entry.target);
                }
            }
        });
    }, { 
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px' // Slightly before element comes into view
    });

    // Observe all animated elements
    animatedElements.forEach(element => {
        observer.observe(element);
    });

    // Add scroll progress indicator
    addScrollProgressIndicator();
}

/**
 * Add scroll progress indicator to show reading progress
 */
function addScrollProgressIndicator() {
    // Create progress bar if it doesn't exist
    if (!document.querySelector('.scroll-progress')) {
        const scrollProgress = document.createElement('div');
        scrollProgress.className = 'scroll-progress';
        document.body.appendChild(scrollProgress);

        // Update progress on scroll
        window.addEventListener('scroll', () => {
            const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (window.scrollY / windowHeight) * 100;
            scrollProgress.style.width = scrolled + '%';
        });
    }
}

/**
 * Initialize hover effects for interactive elements
 */
function initHoverEffects() {
    // Feature cards hover effect
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.querySelector('.feature-icon i')?.classList.add('pulse');
        });
        
        card.addEventListener('mouseleave', () => {
            card.querySelector('.feature-icon i')?.classList.remove('pulse');
        });
    });

    // Button hover ripple effect
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', (e) => {
            const ripple = document.createElement('span');
            ripple.className = 'btn-ripple';
            button.appendChild(ripple);
            
            const rect = button.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = e.clientX - rect.left - size / 2 + 'px';
            ripple.style.top = e.clientY - rect.top - size / 2 + 'px';
            
            ripple.classList.add('active');
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // Navigation hover effects
    const navLinks = document.querySelectorAll('.nav-menu > li > a');
    navLinks.forEach(link => {
        link.addEventListener('mouseenter', () => {
            link.classList.add('hover-effect');
        });
        
        link.addEventListener('mouseleave', () => {
            link.classList.remove('hover-effect');
        });
    });
}

/**
 * Initialize parallax scrolling effects
 */
function initParallaxEffects() {
    // Hero section parallax
    const heroSection = document.querySelector('.hero');
    const heroImage = document.querySelector('.hero-image img');
    
    if (heroSection && heroImage) {
        window.addEventListener('scroll', () => {
            const scrollPosition = window.scrollY;
            if (scrollPosition < heroSection.offsetHeight) {
                // Move image slightly slower than scroll for parallax effect
                heroImage.style.transform = `translateY(${scrollPosition * 0.2}px)`;
            }
        });
    }

    // Parallax background elements
    const parallaxElements = document.querySelectorAll('.parallax-bg');
    
    if (parallaxElements.length > 0) {
        window.addEventListener('scroll', () => {
            parallaxElements.forEach(element => {
                const scrollPosition = window.scrollY;
                const elementPosition = element.offsetTop;
                const distance = scrollPosition - elementPosition;
                const speed = element.dataset.speed || 0.2;
                
                if (scrollPosition + window.innerHeight > elementPosition && 
                    scrollPosition < elementPosition + element.offsetHeight) {
                    element.style.backgroundPositionY = `${distance * speed}px`;
                }
            });
        });
    }
}

/**
 * Initialize typing animation effects
 */
function initTypingEffects() {
    const typingElements = document.querySelectorAll('.typewriter');
    
    typingElements.forEach(element => {
        const text = element.textContent;
        element.textContent = '';
        element.style.visibility = 'visible';
        
        let charIndex = 0;
        const typingSpeed = parseInt(element.dataset.speed) || 100;
        
        function typeChar() {
            if (charIndex < text.length) {
                element.textContent += text.charAt(charIndex);
                charIndex++;
                setTimeout(typeChar, typingSpeed);
            } else {
                element.classList.add('typing-done');
            }
        }
        
        // Create observer to start typing when element is visible
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && charIndex === 0) {
                    setTimeout(() => {
                        typeChar();
                    }, 500); // Small delay before starting
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(element);
    });
}

/**
 * Animate counter from 0 to target number
 * @param {HTMLElement} counterElement - Element containing the counter
 */
function animateCounter(counterElement) {
    const target = parseInt(counterElement.dataset.target) || 0;
    const duration = parseInt(counterElement.dataset.duration) || 2000;
    const startTime = performance.now();
    let currentNumber = 0;
    
    function updateCounter(currentTime) {
        const elapsedTime = currentTime - startTime;
        const progress = Math.min(elapsedTime / duration, 1);
        
        // Easing function for smoother animation
        const easedProgress = 1 - Math.pow(1 - progress, 3); // Cubic ease out
        
        currentNumber = Math.floor(easedProgress * target);
        counterElement.textContent = currentNumber.toLocaleString();
        
        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        } else {
            counterElement.textContent = target.toLocaleString();
        }
    }
    
    requestAnimationFrame(updateCounter);
}

/**
 * Initialize number counters
 */
function initCounters() {
    const counters = document.querySelectorAll('.counter');
    
    counters.forEach(counter => {
        // Set initial value to 0
        counter.textContent = '0';
    });
}

/**
 * Add floating animation to element
 * @param {HTMLElement} element - Element to animate
 * @param {number} amplitude - Float amplitude in pixels
 * @param {number} period - Animation period in milliseconds
 */
function addFloatingAnimation(element, amplitude = 15, period = 3000) {
    if (!element) return;
    
    let startTime = performance.now();
    let startY = 0;
    
    function animate(currentTime) {
        const elapsed = currentTime - startTime;
        const position = amplitude * Math.sin((elapsed / period) * Math.PI * 2);
        
        element.style.transform = `translateY(${startY + position}px)`;
        
        requestAnimationFrame(animate);
    }
    
    requestAnimationFrame(animate);
}

/**
 * Create particle animation background
 * @param {string} containerId - ID of container element
 * @param {number} particleCount - Number of particles to create
 */
function createParticleBackground(containerId, particleCount = 50) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    // Create canvas element
    const canvas = document.createElement('canvas');
    canvas.className = 'particle-canvas';
    container.appendChild(canvas);
    
    const ctx = canvas.getContext('2d');
    let particles = [];
    
    // Resize canvas to fill container
    function resizeCanvas() {
        canvas.width = container.offsetWidth;
        canvas.height = container.offsetHeight;
    }
    
    // Initialize particles
    function initParticles() {
        particles = [];
        for (let i = 0; i < particleCount; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                radius: Math.random() * 3 + 1,
                color: 'rgba(255, 255, 255, ' + (Math.random() * 0.3 + 0.1) + ')',
                speedX: Math.random() * 1 - 0.5,
                speedY: Math.random() * 1 - 0.5
            });
        }
    }
    
    // Draw particles
    function drawParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
            ctx.fillStyle = particle.color;
            ctx.fill();
            
            // Update position
            particle.x += particle.speedX;
            particle.y += particle.speedY;
            
            // Bounce off edges
            if (particle.x < 0 || particle.x > canvas.width) {
                particle.speedX *= -1;
            }
            
            if (particle.y < 0 || particle.y > canvas.height) {
                particle.speedY *= -1;
            }
        });
        
        requestAnimationFrame(drawParticles);
    }
    
    // Initialize
    resizeCanvas();
    initParticles();
    drawParticles();
    
    // Handle window resize
    window.addEventListener('resize', () => {
        resizeCanvas();
        initParticles();
    });
}

/**
 * Create animated background gradient
 * @param {string} containerId - ID of container element
 */
function createAnimatedGradient(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    // Colors for gradient
    const colors = [
        [139, 90, 43],  // Primary brown
        [74, 74, 74],   // Secondary gray
        [165, 124, 82], // Light brown
        [51, 51, 51]    // Dark gray
    ];
    
    let colorIndex = 0;
    let nextColorIndex = 1;
    let step = 0;
    const maxSteps = 100;
    
    function updateGradient() {
        // Calculate interpolated color
        const r1 = colors[colorIndex][0];
        const g1 = colors[colorIndex][1];
        const b1 = colors[colorIndex][2];
        
        const r2 = colors[nextColorIndex][0];
        const g2 = colors[nextColorIndex][1];
        const b2 = colors[nextColorIndex][2];
        
        const r = Math.round(r1 + (r2 - r1) * (step / maxSteps));
        const g = Math.round(g1 + (g2 - g1) * (step / maxSteps));
        const b = Math.round(b1 + (b2 - b1) * (step / maxSteps));
        
        // Update background
        container.style.background = `linear-gradient(45deg, rgb(${r}, ${g}, ${b}), rgb(${b}, ${r}, ${g}))`;
        
        // Increment step
        step++;
        if (step >= maxSteps) {
            step = 0;
            colorIndex = nextColorIndex;
            nextColorIndex = (nextColorIndex + 1) % colors.length;
        }
        
        requestAnimationFrame(updateGradient);
    }
    
    updateGradient();
}

// Make functions available globally
window.addFloatingAnimation = addFloatingAnimation;
window.createParticleBackground = createParticleBackground;
window.createAnimatedGradient = createAnimatedGradient;