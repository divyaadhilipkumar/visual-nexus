// Shared interactive WhatsApp service picker.
const vnChatPanel = document.querySelector('.vn-chat-panel');
const vnChatTrigger = document.querySelector('.vn-chat-trigger');
const vnChatClose = document.querySelector('.vn-chat-close');
const vnChatServices = document.querySelectorAll('.vn-chat-service');
const vnChatStart = document.querySelector('.vn-chat-start');
let vnSelectedService = 'Other / Not Sure';

function vnSetChatOpen(isOpen) {
  vnChatPanel.classList.toggle('vn-chat-open', isOpen);
  vnChatTrigger.classList.toggle('vn-chat-trigger-open', isOpen);
  vnChatTrigger.setAttribute('aria-expanded', String(isOpen));
  vnChatTrigger.setAttribute('aria-label', isOpen ? 'Close WhatsApp chat options' : 'Open WhatsApp chat options');
  vnChatPanel.setAttribute('aria-hidden', String(!isOpen));
}

vnChatTrigger.addEventListener('click', () => {
  vnSetChatOpen(!vnChatPanel.classList.contains('vn-chat-open'));
});

vnChatClose.addEventListener('click', () => vnSetChatOpen(false));

vnChatServices.forEach((serviceButton) => {
  serviceButton.addEventListener('click', () => {
    vnSelectedService = serviceButton.dataset.service;
    vnChatServices.forEach((button) => {
      const selected = button === serviceButton;
      button.classList.toggle('vn-chat-selected', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
  });
});

vnChatStart.addEventListener('click', (event) => {
  event.preventDefault();
  const message = `Hi VisualNexus! I'm interested in ${vnSelectedService}. Please share more details.`;
  window.open(`https://wa.me/917598709089?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && vnChatPanel.classList.contains('vn-chat-open')) vnSetChatOpen(false);
});
