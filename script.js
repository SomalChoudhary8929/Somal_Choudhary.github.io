// Modern Portfolio JavaScript
document.addEventListener('DOMContentLoaded', function() {
    
    // Initialize all features
    initScrollAnimations();
    initSmoothScrolling();
    initTypingEffect();
    initParticleEffect();
    initThemeToggle();
    initSkillBars();
    initContactForm();
    initScrollToTop();
    
    // Scroll Animations
    function initScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, observerOptions);
        
        // Add fade-in class to sections
        const sections = document.querySelectorAll('section');
        sections.forEach(section => {
            section.classList.add('fade-in');
            observer.observe(section);
        });
        
        // Animate skills on scroll
        const skillItems = document.querySelectorAll('.skills-list li, .cert-list li, .lang-list li');
        skillItems.forEach((item, index) => {
            item.style.animationDelay = `${index * 0.1}s`;
            observer.observe(item);
        });
    }
    
    // Smooth Scrolling for internal links
    function initSmoothScrolling() {
        const links = document.querySelectorAll('a[href^="#"]');
        links.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }
    
    // Typing Effect for Name
    function initTypingEffect() {
        const nameElement = document.querySelector('h1');
        if (!nameElement) return;
        
        const text = nameElement.textContent;
        nameElement.textContent = '';
        nameElement.style.borderRight = '2px solid white';
        
        let i = 0;
        const typeWriter = () => {
            if (i < text.length) {
                nameElement.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            } else {
                setTimeout(() => {
                    nameElement.style.borderRight = 'none';
                }, 1000);
            }
        };
        
        setTimeout(typeWriter, 500);
    }
    
    // Particle Effect Background
    function initParticleEffect() {
        const header = document.querySelector('header');
        if (!header) return;
        
        const canvas = document.createElement('canvas');
        canvas.style.position = 'absolute';
        canvas.style.top = '0';
        canvas.style.left = '0';
        canvas.style.width = '100%';
        canvas.style.height = '100%';
        canvas.style.pointerEvents = 'none';
        canvas.style.zIndex = '0';
        
        header.appendChild(canvas);
        
        const ctx = canvas.getContext('2d');
        let particles = [];
        
        function resizeCanvas() {
            canvas.width = header.offsetWidth;
            canvas.height = header.offsetHeight;
        }
        
        function createParticle() {
            return {
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                size: Math.random() * 2 + 1,
                opacity: Math.random() * 0.5 + 0.2
            };
        }
        
        function initParticles() {
            particles = [];
            for (let i = 0; i < 50; i++) {
                particles.push(createParticle());
            }
        }
        
        function animateParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            particles.forEach(particle => {
                particle.x += particle.vx;
                particle.y += particle.vy;
                
                if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
                if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;
                
                ctx.beginPath();
                ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255, 255, 255, ${particle.opacity})`;
                ctx.fill();
            });
            
            requestAnimationFrame(animateParticles);
        }
        
        resizeCanvas();
        initParticles();
        animateParticles();
        
        window.addEventListener('resize', resizeCanvas);
    }
    
    // Theme Toggle (Dark/Light mode)
    function initThemeToggle() {
        const themeToggle = document.createElement('button');
        themeToggle.innerHTML = '🌙';
        themeToggle.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 1000;
            background: rgba(255, 255, 255, 0.2);
            border: none;
            border-radius: 50%;
            width: 50px;
            height: 50px;
            font-size: 20px;
            cursor: pointer;
            backdrop-filter: blur(10px);
            transition: all 0.3s ease;
        `;
        
        document.body.appendChild(themeToggle);
        
        let isDark = false;
        
        themeToggle.addEventListener('click', () => {
            isDark = !isDark;
            document.body.classList.toggle('dark-theme', isDark);
            themeToggle.innerHTML = isDark ? '☀️' : '🌙';
            
            // Save preference
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
        });
        
        // Load saved theme
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            themeToggle.click();
        }
    }
    
    // Animated Skill Bars
    function initSkillBars() {
        const skills = [
            { name: 'Artificial Intelligence', level: 90 },
            { name: 'Machine Learning', level: 85 },
            { name: 'Cloud Computing', level: 80 },
            { name: 'Deep Learning', level: 75 },
            { name: 'Generative AI', level: 70 }
        ];
        
        const skillsSection = document.querySelector('.skills');
        if (!skillsSection) return;
        
        const skillBarsContainer = document.createElement('div');
        skillBarsContainer.className = 'skill-bars';
        skillBarsContainer.innerHTML = `
            <h3 style="margin-bottom: 1.5rem; color: var(--primary-color);">Technical Proficiency</h3>
            ${skills.map(skill => `
                <div class="skill-bar" style="margin-bottom: 1rem;">
                    <div class="skill-info" style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                        <span style="font-weight: 600; color: var(--text-color);">${skill.name}</span>
                        <span style="color: var(--text-light);">${skill.level}%</span>
                    </div>
                    <div class="skill-progress" style="background: #e2e8f0; border-radius: 10px; height: 8px; overflow: hidden;">
                        <div class="skill-fill" style="background: linear-gradient(90deg, var(--secondary-color), #059669); height: 100%; width: 0%; transition: width 2s ease-in-out; border-radius: 10px;"></div>
                    </div>
                </div>
            `).join('')}
        `;
        
        skillsSection.appendChild(skillBarsContainer);
        
        // Animate skill bars on scroll
        const skillBars = skillBarsContainer.querySelectorAll('.skill-fill');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const skillBar = entry.target;
                    const level = skills[Array.from(skillBars).indexOf(skillBar)].level;
                    skillBar.style.width = `${level}%`;
                }
            });
        });
        
        skillBars.forEach(bar => observer.observe(bar));
    }
    
    // Contact Form Enhancement
    function initContactForm() {
        // Add a contact form if needed
        const contactSection = document.createElement('section');
        contactSection.className = 'contact-form';
        contactSection.innerHTML = `
            <h2>Get In Touch</h2>
            <form id="contactForm" style="max-width: 600px; margin: 0 auto;">
                <div style="margin-bottom: 1rem;">
                    <input type="text" id="name" placeholder="Your Name" required 
                           style="width: 100%; padding: 1rem; border: 2px solid #e2e8f0; border-radius: 8px; font-size: 1rem; transition: border-color 0.3s ease;">
                </div>
                <div style="margin-bottom: 1rem;">
                    <input type="email" id="email" placeholder="Your Email" required 
                           style="width: 100%; padding: 1rem; border: 2px solid #e2e8f0; border-radius: 8px; font-size: 1rem; transition: border-color 0.3s ease;">
                </div>
                <div style="margin-bottom: 1rem;">
                    <textarea id="message" placeholder="Your Message" rows="5" required 
                              style="width: 100%; padding: 1rem; border: 2px solid #e2e8f0; border-radius: 8px; font-size: 1rem; resize: vertical; transition: border-color 0.3s ease;"></textarea>
                </div>
                <button type="submit" style="background: var(--gradient); color: white; border: none; padding: 1rem 2rem; border-radius: 8px; font-size: 1rem; font-weight: 600; cursor: pointer; transition: transform 0.3s ease;">
                    Send Message
                </button>
            </form>
        `;
        
        // Insert before footer
        const footer = document.querySelector('footer');
        footer.parentNode.insertBefore(contactSection, footer);
        
        // Form submission
        const form = document.getElementById('contactForm');
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            // Simulate form submission
            const submitBtn = form.querySelector('button');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                alert(`Thank you, ${name}! Your message has been sent successfully.`);
                form.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 2000);
        });
        
        // Input focus effects
        const inputs = form.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('focus', function() {
                this.style.borderColor = 'var(--secondary-color)';
            });
            input.addEventListener('blur', function() {
                this.style.borderColor = '#e2e8f0';
            });
        });
    }
    
    // Scroll to Top Button
    function initScrollToTop() {
        const scrollBtn = document.createElement('button');
        scrollBtn.innerHTML = '↑';
        scrollBtn.style.cssText = `
            position: fixed;
            bottom: 30px;
            right: 30px;
            z-index: 1000;
            background: var(--gradient);
            color: white;
            border: none;
            border-radius: 50%;
            width: 50px;
            height: 50px;
            font-size: 20px;
            cursor: pointer;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
            box-shadow: var(--shadow-lg);
        `;
        
        document.body.appendChild(scrollBtn);
        
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                scrollBtn.style.opacity = '1';
                scrollBtn.style.visibility = 'visible';
            } else {
                scrollBtn.style.opacity = '0';
                scrollBtn.style.visibility = 'hidden';
            }
        });
        
        scrollBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // Add loading animation
    document.body.classList.add('loading');
    
    // Add some interactive hover effects
    const cards = document.querySelectorAll('section');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Add click effects to buttons
    const buttons = document.querySelectorAll('button, .linkedin-link');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s linear;
                pointer-events: none;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
    
    // Add ripple animation CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        .dark-theme {
            --background: #0f172a;
            --card-background: #1e293b;
            --text-color: #e2e8f0;
            --text-light: #94a3b8;
        }
        
        .dark-theme header {
            background: linear-gradient(135deg, #1e293b 0%, #334155 100%);
        }
    `;
    document.head.appendChild(style);
    
    console.log('Portfolio JavaScript loaded successfully! 🚀');
});
