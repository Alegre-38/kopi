// ORDER button functionality in menu modal
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.modal-menu-grid .order-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const item = btn.closest('.item');
            const name = item.querySelector('h3')?.textContent || 'Menu Item';
            alert(`Successfully ordered: ${name}!`);
        });
    });
});
document.getElementById('openMenuBtn').onclick = function(e) {
    e.preventDefault();
    const modal = document.getElementById('menuModal');
    modal.style.display = 'block';
    setTimeout(() => { modal.classList.add('show'); }, 10); // For fade-in
};

document.getElementById('closeMenuBtn').onclick = function() {
    const modal = document.getElementById('menuModal');
    modal.classList.remove('show');
    setTimeout(() => { modal.style.display = 'none'; }, 250); // For fade-out
};

// Close modal when clicking outside content
window.onclick = function(event) {
    const modal = document.getElementById('menuModal');
    if (event.target === modal) {
        modal.classList.remove('show');
        setTimeout(() => { modal.style.display = 'none'; }, 250);
    }
};

// Close modal with Escape key
document.addEventListener('keydown', function(e) {
    const modal = document.getElementById('menuModal');
    if (e.key === 'Escape' && modal.style.display === 'block') {
        modal.classList.remove('show');
        setTimeout(() => { modal.style.display = 'none'; }, 250);
    }
});

// Hamburger menu toggle
const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');

navToggle.addEventListener('click', () => {
    mainNav.classList.toggle('active');
});

// Smooth scroll for nav links
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
            mainNav.classList.remove('active'); // Close nav on mobile after click
        }
    });
});

    // Contact form validation and add to reviews (if exists)
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            let valid = true;
            const name = contactForm.querySelector('input[name="name"]');
            const email = contactForm.querySelector('input[name="email"]');
            const message = contactForm.querySelector('textarea[name="message"]');
            let errorMsg = '';
            if (name && name.value.trim() === '') {
                valid = false;
                errorMsg += 'Name is required.\n';
            }
            if (email && !/^\S+@\S+\.\S+$/.test(email.value)) {
                valid = false;
                errorMsg += 'Valid email is required.\n';
            }
            if (message && message.value.trim() === '') {
                valid = false;
                errorMsg += 'Message is required.';
            }
            if (!valid) {
                alert(errorMsg);
                e.preventDefault();
                return;
            }

            // Add to reviews section
            const reviewsList = document.querySelector('.review-list');
            if (reviewsList && name && message) {
                const reviewDiv = document.createElement('div');
                reviewDiv.className = 'review';
                reviewDiv.innerHTML = `
                    <div class="review-stars">★★★★★</div>
                    <div class="review-text">${message.value.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</div>
                    <div class="review-author">- ${name.value.replace(/</g, '&lt;').replace(/>/g, '&gt;')} (new)</div>
                `;
                reviewsList.prepend(reviewDiv);
            }

            // Optionally clear the form
            contactForm.reset();
            e.preventDefault();
            alert('Thank you for your feedback!');
        });
    }

    // Dynamic year in footer
    const footer = document.querySelector('footer');
    if (footer) {
        footer.innerHTML = footer.innerHTML.replace(/\d{4}/, new Date().getFullYear());
    }

    // Scroll-to-top button
    let scrollBtn = document.createElement('button');
    scrollBtn.innerText = '↑';
    scrollBtn.setAttribute('aria-label', 'Scroll to top');
    scrollBtn.style.position = 'fixed';
    scrollBtn.style.bottom = '30px';
    scrollBtn.style.right = '30px';
    scrollBtn.style.padding = '0.7rem 1.1rem';
    scrollBtn.style.borderRadius = '50%';
    scrollBtn.style.background = '#6d4c41';
    scrollBtn.style.color = '#fff';
    scrollBtn.style.border = 'none';
    scrollBtn.style.fontSize = '1.5rem';
    scrollBtn.style.boxShadow = '0 2px 8px rgba(61, 43, 31, 0.18)';
    scrollBtn.style.cursor = 'pointer';
    scrollBtn.style.display = 'none';
    scrollBtn.style.zIndex = '200';
    scrollBtn.style.transition = 'opacity 0.2s';
    document.body.appendChild(scrollBtn);

    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            scrollBtn.style.display = 'block';
            scrollBtn.style.opacity = '1';
        } else {
            scrollBtn.style.opacity = '0';
            setTimeout(() => { scrollBtn.style.display = 'none'; }, 200);
        }
    });
    scrollBtn.addEventListener('click', function() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });