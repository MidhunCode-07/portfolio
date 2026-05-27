// ===== Particle Background =====
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');
let particles = [];
let mouseX = 0;
let mouseY = 0;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
    constructor() {
        this.reset();
    }
    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.3;
        this.speedY = (Math.random() - 0.5) * 0.3;
        this.opacity = Math.random() * 0.5 + 0.1;
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) {
            this.reset();
        }
    }
    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(99, 102, 241, ${this.opacity})`;
        ctx.fill();
    }
}

function initParticles() {
    particles = [];
    const count = Math.min(60, Math.floor(window.innerWidth / 20));
    for (let i = 0; i < count; i++) {
        particles.push(new Particle());
    }
}
initParticles();

function connectParticles() {
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 150) {
                ctx.beginPath();
                ctx.strokeStyle = `rgba(99, 102, 241, ${0.05 * (1 - dist / 150)})`;
                ctx.lineWidth = 0.5;
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.stroke();
            }
        }
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    connectParticles();
    requestAnimationFrame(animateParticles);
}
animateParticles();

// ===== Cursor Glow =====
const cursorGlow = document.getElementById('cursorGlow');
document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorGlow.style.left = e.clientX + 'px';
    cursorGlow.style.top = e.clientY + 'px';
});

// ===== Navbar Scroll =====
const navbar = document.getElementById('navbar');
const sections = document.querySelectorAll('.section');
const navLinks = document.querySelectorAll('.nav-link:not(.nav-cta)');

window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    // Navbar background
    navbar.classList.toggle('scrolled', scrollY > 50);

    // Active section
    sections.forEach(section => {
        const top = section.offsetTop - 200;
        const bottom = top + section.offsetHeight;
        const id = section.getAttribute('id');
        if (scrollY >= top && scrollY < bottom) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${id}`) {
                    link.classList.add('active');
                }
            });
        }
    });
});

// ===== Mobile Nav Toggle =====
const navToggle = document.getElementById('navToggle');
const navLinksContainer = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinksContainer.classList.toggle('active');
});

navLinksContainer.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navLinksContainer.classList.remove('active');
    });
});

// ===== Typing Effect =====
const typingElement = document.getElementById('typingText');
const titles = [
    'Developer & Problem Solver',
    'AI Tools Enthusiast',
    'BTech CS Student',
    'Python Programmer',
    'Future Innovator'
];
let titleIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 80;

function typeEffect() {
    const currentTitle = titles[titleIndex];

    if (isDeleting) {
        typingElement.textContent = currentTitle.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 40;
    } else {
        typingElement.textContent = currentTitle.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 80;
    }

    if (!isDeleting && charIndex === currentTitle.length) {
        isDeleting = true;
        typingSpeed = 2000; // Pause at end
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        titleIndex = (titleIndex + 1) % titles.length;
        typingSpeed = 500; // Pause before new word
    }

    setTimeout(typeEffect, typingSpeed);
}
typeEffect();

// ===== Scroll Animations =====
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const delay = entry.target.getAttribute('data-delay') || 0;
            setTimeout(() => {
                entry.target.classList.add('visible');
            }, parseInt(delay));

            // Animate skill bars
            if (entry.target.closest('.skills')) {
                entry.target.querySelectorAll('.skill-fill').forEach(bar => {
                    const width = bar.getAttribute('data-width');
                    setTimeout(() => {
                        bar.style.width = width + '%';
                    }, 300);
                });
            }
        }
    });
}, observerOptions);

document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));

// ===== Counter Animation =====
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number[data-count]');
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-count'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const update = () => {
            current += step;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(update);
            } else {
                counter.textContent = target;
            }
        };
        update();
    });
}

// Trigger counters when hero is visible
const heroObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            heroObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) heroObserver.observe(heroStats);

// ===== Contact Form =====
function handleFormSubmit(event) {
    event.preventDefault();
    const btn = document.getElementById('formSubmitBtn');
    const originalContent = btn.innerHTML;

    btn.innerHTML = `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="20 6 9 17 4 12"/>
        </svg>
        <span>Message Sent!</span>
    `;
    btn.style.background = 'linear-gradient(135deg, #34d399, #10b981)';

    setTimeout(() => {
        btn.innerHTML = originalContent;
        btn.style.background = '';
        document.getElementById('contactForm').reset();
    }, 3000);
}

// ===== Resume PDF Generation =====
function generateResumePDF() {
    const btn = document.getElementById('downloadResumeBtn');
    btn.innerHTML = `<span>Generating...</span>`;

    setTimeout(() => {
        // Create a printable resume in a new window
        const printWindow = window.open('', '_blank');
        printWindow.document.write(`
<!DOCTYPE html>
<html>
<head>
    <title>Resume - Vykuntam Midhun Naidu</title>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
            font-family: 'Inter', sans-serif;
            color: #1a1a2e;
            line-height: 1.6;
            padding: 40px;
            max-width: 800px;
            margin: 0 auto;
            background: white;
        }
        .resume-header {
            text-align: center;
            padding-bottom: 24px;
            border-bottom: 3px solid #6366f1;
            margin-bottom: 28px;
        }
        .resume-header h1 {
            font-size: 2.2rem;
            font-weight: 800;
            color: #1a1a2e;
            letter-spacing: -1px;
            margin-bottom: 6px;
        }
        .resume-header .subtitle {
            font-size: 1.1rem;
            color: #6366f1;
            font-weight: 600;
            margin-bottom: 12px;
        }
        .contact-row {
            display: flex;
            justify-content: center;
            gap: 24px;
            flex-wrap: wrap;
            font-size: 0.85rem;
            color: #555;
        }
        .contact-row span { display: flex; align-items: center; gap: 4px; }
        .section-title {
            font-size: 1.1rem;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 2px;
            color: #6366f1;
            padding-bottom: 8px;
            border-bottom: 2px solid #e8e8f0;
            margin-bottom: 16px;
            margin-top: 28px;
        }
        .objective { font-size: 0.95rem; color: #444; line-height: 1.7; }
        .edu-item { margin-bottom: 12px; }
        .edu-item h3 { font-size: 1rem; font-weight: 700; color: #1a1a2e; }
        .edu-item .institution { font-size: 0.9rem; color: #6366f1; font-weight: 500; }
        .edu-item .details { font-size: 0.85rem; color: #666; margin-top: 2px; }
        .skills-grid { display: flex; flex-wrap: wrap; gap: 10px; }
        .skill-pill {
            padding: 6px 16px;
            background: #f0f0ff;
            color: #6366f1;
            border-radius: 50px;
            font-size: 0.85rem;
            font-weight: 600;
            border: 1px solid #e0e0f0;
        }
        .project-item { margin-bottom: 16px; }
        .project-item h3 {
            font-size: 0.95rem;
            font-weight: 700;
            color: #1a1a2e;
            display: flex;
            align-items: center;
            gap: 8px;
        }
        .project-item .status {
            font-size: 0.7rem;
            padding: 2px 10px;
            border-radius: 50px;
            font-weight: 600;
        }
        .status-progress { background: #fff7e6; color: #d97706; }
        .status-done { background: #ecfdf5; color: #059669; }
        .project-item p { font-size: 0.85rem; color: #555; margin-top: 4px; line-height: 1.6; }
        .project-item .tech-stack {
            font-size: 0.78rem;
            color: #6366f1;
            margin-top: 4px;
            font-weight: 500;
        }
        .portfolio-link {
            text-align: center;
            margin-top: 24px;
            padding: 16px;
            background: linear-gradient(135deg, #f0f0ff, #faf0ff);
            border-radius: 12px;
            border: 1px solid #e0e0f0;
        }
        .portfolio-link strong { color: #6366f1; }
        .portfolio-link a { color: #6366f1; font-weight: 600; }
        .declaration {
            margin-top: 32px;
            font-size: 0.85rem;
            color: #666;
            line-height: 1.6;
        }
        .signature {
            margin-top: 40px;
            text-align: right;
        }
        .signature strong { display: block; font-size: 1rem; color: #1a1a2e; }
        .signature span { font-size: 0.85rem; color: #666; }
        @media print {
            body { padding: 20px; }
            @page { margin: 0.5in; }
        }
    </style>
</head>
<body>
    <div class="resume-header">
        <h1>VYKUNTAM MIDHUN NAIDU</h1>
        <div class="subtitle">Aspiring Software Developer | AI Enthusiast</div>
        <div class="contact-row">
            <span>📧 midhunprabhas71@gmail.com</span>
            <span>📱 +91 6303783708</span>
            <span>📍 Vizianagaram, AP, India</span>
        </div>
    </div>

    <div class="section-title">Career Objective</div>
    <p class="objective">
        Motivated and detail-oriented BTech Computer Science student with a strong foundation in programming, data structures, and database management. Seeking opportunities to apply my technical skills and AI tool proficiency to contribute to innovative software solutions while continuously growing as a developer.
    </p>

    <div class="section-title">Education</div>
    <div class="edu-item">
        <h3>Bachelor of Technology — Computer Science & Engineering</h3>
        <div class="institution">Lendi Institute of Engineering and Technology</div>
        <div class="details">📍 Vizianagaram, Andhra Pradesh &nbsp;|&nbsp; 2024 – 2028 &nbsp;|&nbsp; CGPA: 8.06/10</div>
    </div>

    <div class="section-title">Technical Skills</div>
    <div class="skills-grid">
        <span class="skill-pill">C Programming</span>
        <span class="skill-pill">Data Structures & Algorithms</span>
        <span class="skill-pill">DBMS / SQL</span>
        <span class="skill-pill">Python Programming</span>
        <span class="skill-pill">AI Tools & Automation</span>
        <span class="skill-pill">HTML / CSS / JavaScript</span>
        <span class="skill-pill">Problem Solving</span>
    </div>

    <div class="section-title">Projects</div>

    <div class="project-item">
        <h3>🎬 Video Editing & AI Avatars Application <span class="status status-progress">In Progress</span></h3>
        <p>Developing an innovative application that combines video editing capabilities with AI-generated avatars for personalized content creation. Features include intelligent scene detection, automated editing suggestions, and realistic AI avatar generation.</p>
        <div class="tech-stack">Tech: Python, AI/ML, Video Processing, Deep Learning</div>
    </div>

    <div class="project-item">
        <h3>🛕 Temple Flow Application <span class="status status-progress">In Progress</span></h3>
        <p>Building a smart crowd management and devotee flow optimization system for temples with real-time visitor tracking, queue management, and estimated wait times.</p>
        <div class="tech-stack">Tech: Python, Database Management, UI/UX Design</div>
    </div>

    <div class="project-item">
        <h3>🔍 Fake Review Detector for Online Products <span class="status status-done">Demo</span></h3>
        <p>Designed a demo website leveraging intelligent algorithms to analyze and detect fake reviews on online product listings, helping consumers make informed purchasing decisions.</p>
        <div class="tech-stack">Tech: HTML, CSS, JavaScript, NLP Concepts, AI Tools</div>
    </div>

    <div class="project-item">
        <h3>📋 Attendance Management System <span class="status status-done">Completed</span></h3>
        <p>Built a comprehensive system to track and manage student attendance with automated report generation, analytics dashboard, and low attendance alert notifications.</p>
        <div class="tech-stack">Tech: Python, DBMS, Automation</div>
    </div>

    <div class="section-title">Portfolio</div>
    <div class="portfolio-link">
        🌐 <strong>Online Portfolio:</strong> View my complete work, live demos, and more at my personal portfolio website.
    </div>

    <div class="declaration">
        <strong>Declaration:</strong> I hereby declare that all the information provided above is true and accurate to the best of my knowledge.
    </div>

    <div class="signature">
        <strong>Vykuntam Midhun Naidu</strong>
        <span>Vizianagaram, Andhra Pradesh</span>
    </div>

    <script>
        window.onload = function() {
            window.print();
        };
    </script>
</body>
</html>
        `);
        printWindow.document.close();

        btn.innerHTML = `
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            <span>Download Resume PDF</span>
        `;
    }, 800);
}

// ===== Smooth Scroll for Safari =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ===== Preload animations on page load =====
window.addEventListener('load', () => {
    document.body.style.opacity = '1';

    // Trigger hero animations immediately
    document.querySelectorAll('.hero [data-animate]').forEach(el => {
        const delay = el.getAttribute('data-delay') || 0;
        setTimeout(() => el.classList.add('visible'), parseInt(delay) + 200);
    });
});
