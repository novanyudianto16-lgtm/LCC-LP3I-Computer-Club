// Hamburger Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Smooth Scrolling for Navigation Links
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

// Intersection Observer for Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, observerOptions);

// Observe sections for animation
document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});

// Add CSS for active nav links
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');

    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - sectionHeight / 3) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Add fade-in animation class
document.addEventListener('DOMContentLoaded', () => {
    const style = document.createElement('style');
    style.textContent = `
        .animate {
            animation: fadeInUp 0.6s ease-out;
        }
        .nav-links.active {
            display: flex;
            flex-direction: column;
            position: absolute;
            top: 100%;
            left: 0;
            width: 100%;
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(10px);
            padding: 1rem 0;
        }
        .hamburger.active span:nth-child(1) {
            transform: rotate(-45deg) translate(-5px, 6px);
        }
        .hamburger.active span:nth-child(2) {
            opacity: 0;
        }
        .hamburger.active span:nth-child(3) {
            transform: rotate(45deg) translate(-5px, -6px);
        }
        .nav-links a.active {
            color: #007bff;
            font-weight: 700;
        }
    `;
    document.head.appendChild(style);

    // Button event listeners
    const btnKegiatan = document.getElementById('btn-kegiatan');
    const btnProyek = document.getElementById('btn-proyek');
    const btnGaleri = document.getElementById('btn-galeri');
    const backBtns = document.querySelectorAll('.back-btn');
    const sections = document.querySelectorAll('section:not(.view-section)');
    const viewSections = document.querySelectorAll('.view-section');

    function showView(viewId) {
        sections.forEach(section => section.style.display = 'none');
        viewSections.forEach(view => view.classList.add('hidden'));
        document.getElementById(viewId).classList.remove('hidden');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function showMain() {
        sections.forEach(section => section.style.display = 'block');
        viewSections.forEach(view => view.classList.add('hidden'));
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    btnKegiatan.addEventListener('click', () => window.location.href = 'kegiatan.html');
    btnProyek.addEventListener('click', () => window.location.href = 'proyek.html');
    btnGaleri.addEventListener('click', () => window.location.href = 'galeri.html');

    backBtns.forEach(btn => btn.addEventListener('click', showMain));
});