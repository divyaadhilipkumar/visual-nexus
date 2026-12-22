(() => {
  const cards = document.querySelectorAll('.vn-feature-card,.vn-service-card,.vn-blog-card,.about-stat,.about-value-card,.about-team-card,.service-card,.blog-article-card,.faq-item,.contact-form');
  if (!cards.length) return;
  const groups = new Map();
  cards.forEach((card) => {
    const group = card.parentElement;
    const index = groups.get(group) || 0;
    groups.set(group, index + 1);
    card.classList.add('scroll-reveal-card');
    card.style.setProperty('--reveal-delay', `${(index % 4) * 130}ms`);
  });
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    cards.forEach((card) => card.classList.add('is-revealed'));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => entry.target.classList.toggle('is-revealed', entry.isIntersecting));
  }, { threshold: 0.16, rootMargin: '0px 0px -25px 0px' });
  cards.forEach((card) => observer.observe(card));
})();
