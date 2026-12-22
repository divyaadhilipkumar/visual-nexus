// Service page menu, dropdown, and newsletter interactions.
const serviceMenuToggle = document.querySelector('.service-menu-toggle');
const serviceNavLinks = document.querySelector('.service-nav-links');
const serviceDropdown = document.querySelector('.service-dropdown');
const serviceDropdownButton = document.querySelector('.service-dropdown-button');

// Toggle the compact navigation on mobile screens.
serviceMenuToggle.addEventListener('click', () => {
  const isOpen = serviceNavLinks.classList.toggle('service-mobile-open');
  serviceMenuToggle.setAttribute('aria-expanded', String(isOpen));
  serviceMenuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

// Toggle resources menu for touch and keyboard users.
serviceDropdownButton.addEventListener('click', () => {
  const isOpen = serviceDropdown.classList.toggle('service-open');
  serviceDropdownButton.setAttribute('aria-expanded', String(isOpen));
});

// Collapse navigation once a link has been selected.
document.querySelectorAll('.service-nav-links a').forEach((link) => {
  link.addEventListener('click', () => {
    serviceNavLinks.classList.remove('service-mobile-open');
    serviceMenuToggle.setAttribute('aria-expanded', 'false');
  });
});

// Show an in-page confirmation after a newsletter signup.
document.querySelector('.service-newsletter-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const emailField = document.querySelector('#service-email');
  document.querySelector('.service-form-message').textContent = `Thanks — ${emailField.value} is subscribed.`;
  emailField.value = '';
});
