// Portfolio page navigation and simple newsletter confirmation.
const portfolioMenuToggle = document.querySelector('.portfolio-menu-toggle');
const portfolioNavLinks = document.querySelector('.portfolio-nav-links');
const portfolioDropdown = document.querySelector('.portfolio-dropdown');
const portfolioDropdownButton = document.querySelector('.portfolio-dropdown-button');

// Toggle the small-screen menu panel.
portfolioMenuToggle.addEventListener('click', () => {
  const isOpen = portfolioNavLinks.classList.toggle('portfolio-mobile-open');
  portfolioMenuToggle.setAttribute('aria-expanded', String(isOpen));
  portfolioMenuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

// Allow the Resources submenu to open by click on touch devices.
portfolioDropdownButton.addEventListener('click', () => {
  const isOpen = portfolioDropdown.classList.toggle('portfolio-open');
  portfolioDropdownButton.setAttribute('aria-expanded', String(isOpen));
});

// Close the mobile navigation after a destination is selected.
document.querySelectorAll('.portfolio-nav-links a').forEach((link) => {
  link.addEventListener('click', () => {
    portfolioNavLinks.classList.remove('portfolio-mobile-open');
    portfolioMenuToggle.setAttribute('aria-expanded', 'false');
  });
});

// Display a local subscription confirmation for the footer form.
document.querySelector('.portfolio-newsletter-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const emailField = document.querySelector('#portfolio-email');
  document.querySelector('.portfolio-form-message').textContent = `Thanks — ${emailField.value} is subscribed.`;
  emailField.value = '';
});
