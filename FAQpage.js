// FAQ interactions: mobile navigation, resources menu, accordions, and newsletter.
const faqMenuToggle = document.querySelector('.faq-menu-toggle');
const faqNavLinks = document.querySelector('.faq-nav-links');
const faqDropdown = document.querySelector('.faq-dropdown');
const faqDropdownButton = document.querySelector('.faq-dropdown-button');

// Toggle the responsive site navigation.
faqMenuToggle.addEventListener('click', () => {
  const isOpen = faqNavLinks.classList.toggle('faq-mobile-open');
  faqMenuToggle.setAttribute('aria-expanded', String(isOpen));
  faqMenuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

// Toggle Resources for touch and keyboard users.
faqDropdownButton.addEventListener('click', () => {
  const isOpen = faqDropdown.classList.toggle('faq-open');
  faqDropdownButton.setAttribute('aria-expanded', String(isOpen));
});

// Collapse the mobile navigation after choosing a destination.
document.querySelectorAll('.faq-nav-links a').forEach((link) => {
  link.addEventListener('click', () => {
    faqNavLinks.classList.remove('faq-mobile-open');
    faqMenuToggle.setAttribute('aria-expanded', 'false');
  });
});

// Open and close FAQ answers, keeping one answer expanded at a time.
document.querySelectorAll('.faq-question').forEach((question) => {
  question.addEventListener('click', () => {
    const isOpen = question.getAttribute('aria-expanded') === 'true';
    document.querySelectorAll('.faq-question').forEach((otherQuestion) => {
      otherQuestion.setAttribute('aria-expanded', 'false');
      otherQuestion.nextElementSibling.hidden = true;
    });
    if (!isOpen) {
      question.setAttribute('aria-expanded', 'true');
      question.nextElementSibling.hidden = false;
    }
  });
});

// Display local confirmation after newsletter signup.
document.querySelector('.faq-newsletter-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const emailField = document.querySelector('#faq-email');
  document.querySelector('.faq-form-message').textContent = `Thanks — ${emailField.value} is subscribed.`;
  emailField.value = '';
});
