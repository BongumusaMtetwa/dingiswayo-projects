// 1. Sticky Header & Menu Toggle
const header = document.getElementById('header');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');
const menuIcon = hamburger.querySelector('i');

window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
});

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.querySelector('i').classList.toggle('fa-bars');
    hamburger.querySelector('i').classList.toggle('fa-times');

    //Toggle the Icon (Hamburger to X)
    if (navLinks.classList.contains('active')) {
        menuIcon.classList.remove('fa-bars');
        menuIcon.classList.add('fa-times');
    } else {
        menuIcon.classList.remove('fa-times');
        menuIcon.classList.add('fa-bars');
    }
});
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        menuIcon.classList.remove('fa-times');
        menuIcon.classList.add('fa-bars');
    });
});

// 2. Testimonial Carousel
let slideIndex = 0;
const slides = document.querySelectorAll('.testimonial-slide');

function autoCarousel() {
    slides.forEach(s => s.classList.remove('active'));
    slideIndex = (slideIndex + 1) % slides.length;
    slides[slideIndex].classList.add('active');
}
setInterval(autoCarousel, 4000);

// 3. Scroll Reveal for About Section
const reveal = () => {
    const reveals = document.querySelectorAll('.reveal-left, .reveal-right');
    reveals.forEach(r => {
        const top = r.getBoundingClientRect().top;
        if (top < window.innerHeight - 150) r.classList.add('active-reveal');
    });
};
window.addEventListener('scroll', reveal);
reveal(); // Run on load

// 4. WhatsApp Form
document.getElementById('whatsappForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const car = document.getElementById('carModel').value;
    const service = document.getElementById('service').value;
    const damage = document.getElementById('damage').value;
    const phoneNumber = "0613513831";
    const message = `*Dingiswayo Projects Quote*%0A*Client:* ${name}%0A*Vehicle:* ${car}%0A*Service:* ${service}%0A*Damage:* ${damage}`;
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
});