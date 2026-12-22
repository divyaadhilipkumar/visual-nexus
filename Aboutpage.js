// About page navigation and lightweight newsletter form behavior.
const aboutMenuToggle = document.querySelector('.about-menu-toggle');
const aboutNavLinks = document.querySelector('.about-nav-links');
const aboutDropdown = document.querySelector('.about-dropdown');
const aboutDropdownButton = document.querySelector('.about-dropdown-button');

// Open or close the responsive navigation panel.
aboutMenuToggle.addEventListener('click', () => {
  const isOpen = aboutNavLinks.classList.toggle('about-mobile-open');
  aboutMenuToggle.setAttribute('aria-expanded', String(isOpen));
  aboutMenuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

// Toggle the resource submenu for touch and keyboard users.
aboutDropdownButton.addEventListener('click', () => {
  const isOpen = aboutDropdown.classList.toggle('about-open');
  aboutDropdownButton.setAttribute('aria-expanded', String(isOpen));
});

// Close the small-screen menu after selecting a destination.
document.querySelectorAll('.about-nav-links a').forEach((link) => {
  link.addEventListener('click', () => {
    aboutNavLinks.classList.remove('about-mobile-open');
    aboutMenuToggle.setAttribute('aria-expanded', 'false');
  });
});

// Show a local confirmation when the newsletter form is submitted.
document.querySelector('.about-newsletter-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const emailField = document.querySelector('#about-email');
  document.querySelector('.about-form-message').textContent = `Thanks — ${emailField.value} is subscribed.`;
  emailField.value = '';
});
