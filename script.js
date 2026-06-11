document.addEventListener('DOMContentLoaded', () => {
    // Set Active Nav Link based on current URL
    let currentPage = window.location.pathname.split('/').pop();
    if (!currentPage || currentPage === 'index.html' || currentPage === 'index') {
        currentPage = 'index';
    } else {
        currentPage = currentPage.replace('.html', '');
    }

    document.querySelectorAll('.nav-links a').forEach(link => {
        const href = link.getAttribute('href').replace('.html', '');
        if (href === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // Mobile Menu Toggle
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    mobileBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = mobileBtn.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Close mobile menu when link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = mobileBtn.querySelector('i');
            if(icon) {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    });

    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
            navbar.style.padding = '0';
        } else {
            navbar.style.boxShadow = 'none';
            navbar.style.padding = '10px 0';
        }
    });

    // Scroll Animations using Intersection Observer
    const animateElements = document.querySelectorAll('.animate-on-scroll');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    });

    animateElements.forEach(el => observer.observe(el));

    // Gallery Lightbox
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeLightbox = document.querySelector('.close-lightbox');
    const galleryItems = document.querySelectorAll('.gallery-item');

    if (lightbox && closeLightbox) {
        galleryItems.forEach(item => {
            item.addEventListener('click', () => {
                const imgSrc = item.querySelector('img').src;
                if(lightboxImg) lightboxImg.src = imgSrc;
                lightbox.style.display = 'flex';
            });
        });

        closeLightbox.addEventListener('click', () => {
            lightbox.style.display = 'none';
        });

        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                lightbox.style.display = 'none';
            }
        });
    }

    // WhatsApp Booking Form Submission
    const whatsappForm = document.getElementById('whatsapp-form');

    if (whatsappForm) {
        whatsappForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('name').value;
            const phone = document.getElementById('phone').value;
            const service = document.getElementById('service').value;
            const date = document.getElementById('date').value;
            const message = document.getElementById('message').value;

            // Format WhatsApp Message
            const whatsappMessage = `Hello Saphal Photo Studio,\n\nName: ${name}\nPhone: ${phone}\nService: ${service}\nDate: ${date}\n\nMessage:\n${message || 'N/A'}\n\nI would like to book your service.`;

            // Encode URI
            const encodedMessage = encodeURIComponent(whatsappMessage);
            
            // WhatsApp URL
            const whatsappNumber = '9779805142753'; // assuming Nepal country code
            const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

            // Open in new tab
            window.open(whatsappUrl, '_blank');
        });
    }

    // Floating Inquiry Button & Modal Logic
    
    // Inject HTML for WhatsApp button, Overlay, and Modal
    const floatingInquiryHTML = `
        <a href="https://wa.me/9779805142753" target="_blank" class="floating-whatsapp-btn" id="floating-wa-btn">
            <i class="fab fa-whatsapp"></i>
        </a>
        <div class="modal-overlay" id="modal-overlay"></div>
        <div class="floating-inquiry-modal" id="floating-modal">
            <h4>
                Quick Inquiry 
                <i class="fas fa-times close-modal" id="close-modal"></i>
            </h4>
            <form id="quick-inquiry-form">
                <div class="form-group">
                    <input type="text" id="quick-name" placeholder="Your Name" required />
                </div>
                <div class="form-group">
                    <input type="tel" id="quick-phone" placeholder="Your Phone Number" required />
                </div>
                <div class="form-group">
                    <textarea id="quick-details" rows="3" placeholder="What are you looking for?" required></textarea>
                </div>
                <button type="submit">
                    <i class="fab fa-whatsapp"></i> Chat on WhatsApp
                </button>
            </form>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', floatingInquiryHTML);

    const floatingModal = document.getElementById('floating-modal');
    const modalOverlay = document.getElementById('modal-overlay');
    const closeModalBtn = document.getElementById('close-modal');
    const quickInquiryForm = document.getElementById('quick-inquiry-form');
    const navInquiryBtns = document.querySelectorAll('.nav-inquiry-btn');

    // Toggle Modal from Navbar Buttons
    navInquiryBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            floatingModal.classList.add('show');
            modalOverlay.classList.add('show');
        });
    });

    // Close Modal functions
    const closeModal = () => {
        floatingModal.classList.remove('show');
        modalOverlay.classList.remove('show');
    };

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeModal);
    }
    if (modalOverlay) {
        modalOverlay.addEventListener('click', closeModal);
    }

    if (quickInquiryForm) {
        quickInquiryForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('quick-name').value;
            const phone = document.getElementById('quick-phone').value;
            const details = document.getElementById('quick-details').value;

            const whatsappMessage = `Hello Saphal Photo Studio,\n\nI have a quick inquiry:\nName: ${name}\nPhone: ${phone}\n\nDetails:\n${details}`;
            const encodedMessage = encodeURIComponent(whatsappMessage);
            const whatsappNumber = '9779805142753';
            const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
            window.open(whatsappUrl, '_blank');

            closeModal();
            quickInquiryForm.reset();
        });
    }
});
