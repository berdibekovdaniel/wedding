/**
 * Kyrgyz Wedding Invitation - Main JavaScript
 * With falling petals, countdown, parallax, scroll animations, 2GIS map
 */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // FALLING PETALS
    // ==========================================

    const canvas = document.getElementById('petalsCanvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let width = window.innerWidth;
        let height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;

        const petalColors = [
            'rgba(255, 182, 193, 0.7)',   // light pink
            'rgba(255, 192, 203, 0.6)',   // pink
            'rgba(255, 218, 185, 0.6)',   // peach
            'rgba(250, 235, 215, 0.5)',   // antique white
            'rgba(255, 228, 225, 0.6)',   // misty rose
            'rgba(255, 160, 122, 0.5)',   // light salmon
            'rgba(201, 169, 110, 0.4)',   // gold
        ];

        class Petal {
            constructor() {
                this.reset();
                this.y = Math.random() * height;
            }

            reset() {
                this.x = Math.random() * width;
                this.y = -20;
                this.size = Math.random() * 8 + 5;
                this.speedY = Math.random() * 1.2 + 0.4;
                this.speedX = Math.random() * 1.5 - 0.75;
                this.rotation = Math.random() * Math.PI * 2;
                this.rotationSpeed = (Math.random() - 0.5) * 0.03;
                this.sway = Math.random() * 0.02 + 0.01;
                this.swayOffset = Math.random() * Math.PI * 2;
                this.color = petalColors[Math.floor(Math.random() * petalColors.length)];
                this.opacity = Math.random() * 0.4 + 0.4;
            }

            update() {
                this.y += this.speedY;
                this.x += this.speedX + Math.sin(this.y * this.sway + this.swayOffset) * 0.5;
                this.rotation += this.rotationSpeed;

                if (this.y > height + 20) {
                    this.reset();
                }
            }

            draw() {
                ctx.save();
                ctx.translate(this.x, this.y);
                ctx.rotate(this.rotation);
                ctx.globalAlpha = this.opacity;
                ctx.fillStyle = this.color;
                ctx.beginPath();
                ctx.moveTo(0, -this.size);
                ctx.bezierCurveTo(
                    this.size * 0.6, -this.size * 0.6,
                    this.size * 0.6, this.size * 0.6,
                    0, this.size
                );
                ctx.bezierCurveTo(
                    -this.size * 0.6, this.size * 0.6,
                    -this.size * 0.6, -this.size * 0.6,
                    0, -this.size
                );
                ctx.fill();
                ctx.restore();
            }
        }

        const petals = [];
        const petalCount = Math.min(40, Math.floor(width / 30));
        for (let i = 0; i < petalCount; i++) {
            petals.push(new Petal());
        }

        let animationId;
        let lastTime = 0;
        function animate(currentTime) {
            if (currentTime - lastTime < 33) {
                animationId = requestAnimationFrame(animate);
                return;
            }
            lastTime = currentTime;

            ctx.clearRect(0, 0, width, height);
            petals.forEach(petal => {
                petal.update();
                petal.draw();
            });
            animationId = requestAnimationFrame(animate);
        }

        animate(0);

        window.addEventListener('resize', () => {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width;
            canvas.height = height;
        });

        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                cancelAnimationFrame(animationId);
            } else {
                animate(0);
            }
        });
    }

    // ==========================================
    // COUNTDOWN TIMER
    // ==========================================

    const weddingDate = new Date('2026-08-01T17:00:00').getTime();

    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    function updateCountdown() {
        if (!daysEl || !hoursEl || !minutesEl || !secondsEl) {
            return;
        }

        const now = Date.now();
        const distance = weddingDate - now;

        if (distance <= 0) {
            daysEl.textContent = '00';
            hoursEl.textContent = '00';
            minutesEl.textContent = '00';
            secondsEl.textContent = '00';
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        daysEl.textContent = String(days).padStart(2, '0');
        hoursEl.textContent = String(hours).padStart(2, '0');
        minutesEl.textContent = String(minutes).padStart(2, '0');
        secondsEl.textContent = String(seconds).padStart(2, '0');
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);

    // ==========================================
    // SCROLL ANIMATION (Enhanced)
    // ==========================================

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
    );

    document.querySelectorAll('section').forEach(section => {
        section.classList.add('fade-section');
        observer.observe(section);
    });

    // ==========================================
    // PARALLAX HERO
    // ==========================================

    const heroContent = document.querySelector('.hero-content');
    let ticking = false;

    function updateParallax() {
        const scrolled = window.scrollY;
        if (heroContent && scrolled < window.innerHeight) {
            heroContent.style.transform = 'translateY(' + (scrolled * 0.2) + 'px)';
        }
        ticking = false;
    }

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(updateParallax);
            ticking = true;
        }
    });

    // ==========================================
    // SMOOTH SCROLL FOR ANCHORS
    // ==========================================

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

});