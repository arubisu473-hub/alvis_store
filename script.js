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
    const whatsappNumber = '6281234567890'; // Ganti dengan nomor WhatsApp Anda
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
    const whatsappNumber = '6281234567890'; // Ganti dengan nomor WhatsApp Anda
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
    
    window.open(whatsappUrl, '_blank');
    
    // Reset form
    event.target.reset();
    alert('Pesan Anda sedang dikirim ke WhatsApp. Terima kasih!');
}

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Add active class to nav links on scroll
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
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
