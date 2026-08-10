// Smooth scroll to section
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Contact Us Function
function contactUs(product) {
    const message = `Halo ALVIS Store, saya tertarik dengan ${product}. Bisa bantu saya?`;
    const whatsappNumber = '6285695024714'; // Nomor WhatsApp baru (085695024714)
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
}

// Submit Form Function
function submitForm(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const name = event.target[0].value;
    const email = event.target[1].value;
    const message = event.target[2].value;
    
    // Validasi
    if (!name || !email || !message) {
        alert('Mohon isi semua field!');
        return;
    }
    
    // Kirim ke WhatsApp
    const whatsappMessage = `Nama: ${name}\nEmail: ${email}\nPesan: ${message}`;
    const whatsappNumber = '6285695024714'; // Nomor WhatsApp baru (085695024714)
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
    
    window.open(whatsappUrl, '_blank');
    
    // Reset form
    event.target.reset();
    alert('Pesan Anda sedang dikirim ke WhatsApp. Terima kasih!');
}

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        // If href starts with # and element exists on this page, smooth scroll
        const href = this.getAttribute('href');
        if (href && href.startsWith('#')) {
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});

// Splash (intro) handling
document.addEventListener('DOMContentLoaded', () => {
    const splash = document.getElementById('splash-overlay');
    if (splash) {
        // prevent scroll while splash visible
        document.body.style.overflow = 'hidden';
        const timeout = setTimeout(() => hideSplash(splash), 5000); // 5 seconds
        const skipBtn = document.getElementById('splash-skip');
        if (skipBtn) {
            skipBtn.addEventListener('click', () => {
                clearTimeout(timeout);
                hideSplash(splash);
            });
        }
    }
});

function hideSplash(splash) {
    splash.classList.add('hide');
    // restore scroll after animation
    setTimeout(() => {
        if (splash && splash.parentNode) splash.parentNode.removeChild(splash);
        document.body.style.overflow = '';
    }, 600);
}

// WhatsApp floating button (if present we don't need extra JS now)

// Add active class to nav links on scroll
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});
