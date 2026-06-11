import os

html_file = r'd:\SAPHAL PHOTO STUDIO\index.html'
with open(html_file, 'r', encoding='utf-8') as f:
    html_content = f.read()

# Replace Inter with Poppins
html_content = html_content.replace('family=Inter:wght', 'family=Poppins:wght')

# Update logo link
html_content = html_content.replace('<a href="#" class="logo">', '<a href="index.html" class="logo">')

# Update Navbar links
old_nav_matches = [
    '<a href="#home">Home</a>',
    '<a href="#about">About Us</a>',
    '<a href="#services">Services</a>',
    '<a href="#gallery">Gallery</a>',
    '<a href="#booking">Book Now</a>',
    '<a href="#contact">Contact</a>'
]
new_nav_matches = [
    '<a href="index.html">Home</a>',
    '<a href="about.html">About Us</a>',
    '<a href="services.html">Services</a>',
    '<a href="gallery.html">Gallery</a>',
    '<a href="contact.html">Book Now</a>',
    '<a href="contact.html#contact">Contact</a>'
]

for old, new in zip(old_nav_matches, new_nav_matches):
    html_content = html_content.replace(old, new)

# Split sections
head_part = html_content.split('<!-- Hero Section -->')[0]
footer_part = '    <!-- Footer -->' + html_content.split('<!-- Footer -->')[1]

hero_section = '    <!-- Hero Section -->' + html_content.split('<!-- Hero Section -->')[1].split('<!-- About Us -->')[0]
about_section = '    <div style="padding-top: 80px; background-color: var(--white);"></div>\n    <!-- About Us -->' + html_content.split('<!-- About Us -->')[1].split('<!-- Services -->')[0]
services_section = '    <div style="padding-top: 80px; background-color: var(--white);"></div>\n    <!-- Services -->' + html_content.split('<!-- Services -->')[1].split('<!-- Gallery -->')[0]
gallery_section = '    <div style="padding-top: 80px; background-color: var(--white);"></div>\n    <!-- Gallery -->' + html_content.split('<!-- Gallery -->')[1].split('<!-- Lightbox -->')[0]
lightbox = '    <!-- Lightbox -->' + html_content.split('<!-- Lightbox -->')[1].split('<!-- Booking Section -->')[0]
booking_contact_section = '    <div style="padding-top: 80px; background-color: var(--white);"></div>\n    <!-- Booking Section -->' + html_content.split('<!-- Booking Section -->')[1].split('<!-- Footer -->')[0]

# Add lightbox to gallery section
gallery_section += lightbox

# Fix the buttons in hero section
hero_section = hero_section.replace('href="#booking"', 'href="contact.html"').replace('href="#contact"', 'href="contact.html#contact"')

# Write files
def write_file(name, content):
    with open(rf'd:\SAPHAL PHOTO STUDIO\{name}', 'w', encoding='utf-8') as f:
        f.write(content)

write_file('index.html', head_part + hero_section + footer_part)
write_file('about.html', head_part + about_section + footer_part)
write_file('services.html', head_part + services_section + footer_part)
write_file('gallery.html', head_part + gallery_section + footer_part)
write_file('contact.html', head_part + booking_contact_section + footer_part)

print("Split complete!")
