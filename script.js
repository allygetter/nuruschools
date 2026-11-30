
// =====================================================
// WEBSITE JAVASCRIPT
// Navigation, Smooth Scrolling, Slider and Contact Form
// =====================================================

document.addEventListener('DOMContentLoaded', () => {

  // === NAVIGATION TOGGLE ===
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isActive = navMenu.classList.toggle('active');

      navToggle.classList.toggle('open', isActive);
      navToggle.setAttribute('aria-expanded', String(isActive));
    });
  }

  // === SMOOTH SCROLL ===
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', event => {
      const href = anchor.getAttribute('href');

      if (!href || href === '#') return;

      const target = document.querySelector(href);

      if (target) {
        event.preventDefault();

        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });

        // Close mobile navigation
        if (navMenu && navToggle) {
          navMenu.classList.remove('active');
          navToggle.classList.remove('open');
          navToggle.setAttribute('aria-expanded', 'false');
        }
      }
    });
  });

  // === SIMPLE SLIDER ===
  let currentSlide = 0;
  const slides = document.querySelectorAll('.slide');

  function showSlide(index) {
    if (!slides.length) return;

    currentSlide = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
      const isActive = i === currentSlide;

      slide.classList.toggle('active', isActive);
      slide.setAttribute('aria-hidden', String(!isActive));
    });
  }

  if (slides.length > 0) {
    showSlide(0);

    if (slides.length > 1) {
      setInterval(() => {
        showSlide(currentSlide + 1);
      }, 5000);
    }
  }

  // === CONTACT FORM ===
  const contactForm = document.querySelector('#contactForm');

  if (contactForm) {
    contactForm.addEventListener('submit', async event => {
      event.preventDefault();

      const nameField = contactForm.querySelector('#name');
      const emailField = contactForm.querySelector('#email');
      const messageField = contactForm.querySelector('#message');

      if (!nameField || !emailField || !messageField) {
        console.error('Contact form fields are missing.');
        alert('Contact form configuration error.');
        return;
      }

      const name = nameField.value.trim();
      const email = emailField.value.trim();
      const message = messageField.value.trim();

      if (!name || !email || !message) {
        alert('Please fill in all fields.');
        return;
      }

      const submitButton = contactForm.querySelector(
        '[type="submit"]'
      );

      try {
        if (submitButton) {
          submitButton.disabled = true;
          submitButton.textContent = 'Sending...';
        }

        // IMPORTANT: Replace with your production API URL.
        const API_URL = 'http://localhost:5000/api/contact';

        const response = await fetch(API_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            name,
            email,
            message
          })
        });

        const data = await response.json().catch(() => ({}));

        if (!response.ok) {
          throw new Error(
            data.message || `Server error (${response.status})`
          );
        }

        alert(
          `Thank you, ${name}! Your message has been sent successfully.`
        );

        contactForm.reset();

      } catch (error) {
        console.error('Contact Form Error:', error);

        alert(
          error.message ||
          'Unable to send your message. Please try again later.'
        );

      } finally {
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.textContent = 'Send Message';
        }
      }
    });
  }

});
