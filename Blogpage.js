// Blog page responsive navigation, Resources menu, and newsletter feedback.
const blogMenuToggle = document.querySelector('.blog-menu-toggle');
const blogNavLinks = document.querySelector('.blog-nav-links');
const blogDropdown = document.querySelector('.blog-dropdown');
const blogDropdownButton = document.querySelector('.blog-dropdown-button');

// Toggle the mobile navigation links.
blogMenuToggle.addEventListener('click', () => {
  const isOpen = blogNavLinks.classList.toggle('blog-mobile-open');
  blogMenuToggle.setAttribute('aria-expanded', String(isOpen));
  blogMenuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

// Allow the Resources submenu to open by click on touch screens.
blogDropdownButton.addEventListener('click', () => {
  const isOpen = blogDropdown.classList.toggle('blog-open');
  blogDropdownButton.setAttribute('aria-expanded', String(isOpen));
});

// Close the mobile menu after choosing a link.
document.querySelectorAll('.blog-nav-links a').forEach((link) => {
  link.addEventListener('click', () => {
    blogNavLinks.classList.remove('blog-mobile-open');
    blogMenuToggle.setAttribute('aria-expanded', 'false');
  });
});

// Confirm newsletter form submission locally.
document.querySelector('.blog-newsletter-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const emailField = document.querySelector('#blog-email');
  document.querySelector('.blog-form-message').textContent = `Thanks — ${emailField.value} is subscribed.`;
  emailField.value = '';
});
