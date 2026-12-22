// Contact page navigation, inquiry form feedback, and newsletter behavior.
const contactMenuToggle = document.querySelector('.contact-menu-toggle');
const contactNavLinks = document.querySelector('.contact-nav-links');
const contactDropdown = document.querySelector('.contact-dropdown');
const contactDropdownButton = document.querySelector('.contact-dropdown-button');

// Toggle the compact navigation on mobile screens.
contactMenuToggle.addEventListener('click', () => {
  const isOpen = contactNavLinks.classList.toggle('contact-mobile-open');
  contactMenuToggle.setAttribute('aria-expanded', String(isOpen));
  contactMenuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

// Allow touch and keyboard users to expand Resources.
contactDropdownButton.addEventListener('click', () => {
  const isOpen = contactDropdown.classList.toggle('contact-open');
  contactDropdownButton.setAttribute('aria-expanded', String(isOpen));
});

// Close the mobile navigation after selecting a destination.
document.querySelectorAll('.contact-nav-links a').forEach((link) => {
  link.addEventListener('click', () => {
    contactNavLinks.classList.remove('contact-mobile-open');
    contactMenuToggle.setAttribute('aria-expanded', 'false');
  });
});

// Show a local confirmation for the contact form; no backend is configured.
document.querySelector('.contact-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const name = form.elements.name.value.trim();
  document.querySelector('.contact-form-message').textContent = `Thanks, ${name}. Your message is ready and our team will be in touch.`;
  form.reset();
});

// Show a local newsletter signup confirmation.
document.querySelector('.contact-newsletter-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const emailField = document.querySelector('#contact-email');
  document.querySelector('.contact-newsletter-message').textContent = `Thanks — ${emailField.value} is subscribed.`;
  emailField.value = '';
});
