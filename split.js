const fs = require('fs');
const path = require('path');

const basePath = __dirname;
const htmlFile = path.join(basePath, 'index.html');

let htmlContent = fs.readFileSync(htmlFile, 'utf-8');

// Replace Inter with Poppins
htmlContent = htmlContent.split('family=Inter:wght').join('family=Poppins:wght');

// Update logo link
htmlContent = htmlContent.split('<a href="#" class="logo">').join('<a href="index.html" class="logo">');

// Update Navbar links
const oldNavMatches = [
    '<a href="#home">Home</a>',
    '<a href="#about">About Us</a>',
    '<a href="#services">Services</a>',
    '<a href="#gallery">Gallery</a>',
    '<a href="#booking">Book Now</a>',
    '<a href="#contact">Contact</a>'
];
const newNavMatches = [
    '<a href="index.html">Home</a>',
    '<a href="about.html">About Us</a>',
    '<a href="services.html">Services</a>',
    '<a href="gallery.html">Gallery</a>',
    '<a href="contact.html">Book Now</a>',
    '<a href="contact.html#contact">Contact</a>'
];

oldNavMatches.forEach((oldStr, index) => {
    htmlContent = htmlContent.split(oldStr).join(newNavMatches[index]);
});

try {
    // Split sections
    const headPart = htmlContent.split('<!-- Hero Section -->')[0];
    const footerPart = '    <!-- Footer -->' + htmlContent.split('<!-- Footer -->')[1];

    let heroSection = '    <!-- Hero Section -->' + htmlContent.split('<!-- Hero Section -->')[1].split('<!-- About Us -->')[0];
    const aboutSection = '    <div style="padding-top: 80px; background-color: var(--white);"></div>\n    <!-- About Us -->' + htmlContent.split('<!-- About Us -->')[1].split('<!-- Services -->')[0];
    const servicesSection = '    <div style="padding-top: 80px; background-color: var(--white);"></div>\n    <!-- Services -->' + htmlContent.split('<!-- Services -->')[1].split('<!-- Gallery -->')[0];
    let gallerySection = '    <div style="padding-top: 80px; background-color: var(--white);"></div>\n    <!-- Gallery -->' + htmlContent.split('<!-- Gallery -->')[1].split('<!-- Lightbox -->')[0];
    const lightbox = '    <!-- Lightbox -->' + htmlContent.split('<!-- Lightbox -->')[1].split('<!-- Booking Section -->')[0];
    const bookingContactSection = '    <div style="padding-top: 80px; background-color: var(--white);"></div>\n    <!-- Booking Section -->' + htmlContent.split('<!-- Booking Section -->')[1].split('<!-- Footer -->')[0];

    // Add lightbox to gallery section
    gallerySection += lightbox;

    // Fix the buttons in hero section
    heroSection = heroSection.split('href="#booking"').join('href="contact.html"').split('href="#contact"').join('href="contact.html#contact"');

    // Write files
    function writeFile(name, content) {
        fs.writeFileSync(path.join(basePath, name), content, 'utf-8');
    }

    writeFile('index.html', headPart + heroSection + footerPart);
    writeFile('about.html', headPart + aboutSection + footerPart);
    writeFile('services.html', headPart + servicesSection + footerPart);
    writeFile('gallery.html', headPart + gallerySection + footerPart);
    writeFile('contact.html', headPart + bookingContactSection + footerPart);

    console.log("Split complete!");
} catch (error) {
    console.error("Error during split:", error.message);
    console.error("Make sure index.html contains all the required section comments before splitting.");
}
