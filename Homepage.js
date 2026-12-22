// Homepage interactions: mobile navigation, resource menu, and newsletter response.
const vnMenuToggle = document.querySelector('.vn-menu-toggle');
const vnNavLinks = document.querySelector('.vn-nav-links');
const vnDropdown = document.querySelector('.vn-dropdown');
const vnDropdownButton = document.querySelector('.vn-dropdown-button');

// Expand and collapse the navigation links on narrow screens.
vnMenuToggle.addEventListener('click', () => {
  const isOpen = vnNavLinks.classList.toggle('vn-mobile-open');
  vnMenuToggle.setAttribute('aria-expanded', String(isOpen));
  vnMenuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

// Let touch and keyboard users open the resources submenu explicitly.
vnDropdownButton.addEventListener('click', () => {
  const isOpen = vnDropdown.classList.toggle('vn-open');
  vnDropdownButton.setAttribute('aria-expanded', String(isOpen));
});

// Close the mobile menu after choosing an in-page destination.
document.querySelectorAll('.vn-nav-links a').forEach((link) => {
  link.addEventListener('click', () => {
    vnNavLinks.classList.remove('vn-mobile-open');
    vnMenuToggle.setAttribute('aria-expanded', 'false');
  });
});

// Provide a visible local confirmation for the demo newsletter form.
document.querySelector('.vn-newsletter-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const emailField = document.querySelector('#vn-email');
  const message = document.querySelector('.vn-form-message');
  message.textContent = `Thanks — ${emailField.value} is subscribed.`;
  emailField.value = '';
});

// Reveal the three hero feature cards one after another when scrolling to them.
const vnFeatureCards = [...document.querySelectorAll('.vn-feature-card')];
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  vnFeatureCards.forEach((card, index) => {
    card.style.setProperty('--vn-card-delay', `${index * 180}ms`);
  });
  const vnFeatureObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      entry.target.classList.toggle('vn-card-visible', entry.isIntersecting);
    });
  }, { threshold: 0.18 });
  vnFeatureCards.forEach((card) => vnFeatureObserver.observe(card));
} else {
  vnFeatureCards.forEach((card) => card.classList.add('vn-card-visible'));
}



// Count up the Home page stats once the first time they enter view while scrolling.
const vnStats = document.querySelector('.vn-stats');
const vnStatCounters = [...document.querySelectorAll('.vn-stats b[data-count]')];

if (vnStats && 'IntersectionObserver' in window) {
  const vnAnimateCounter = (counter) => {
    const target = Number(counter.dataset.count);
    const suffix = counter.dataset.suffix || '';
    const duration = 1350;
    let startedAt;
    const step = (time) => {
      if (startedAt === undefined) startedAt = time;
      const progress = Math.min((time - startedAt) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      counter.textContent = `${Math.round(target * eased)}${suffix}`;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const vnStatsObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        vnStatCounters.forEach(vnAnimateCounter);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.35 });
  vnStatsObserver.observe(vnStats);
} else {
  vnStatCounters.forEach((counter) => {
    counter.textContent = `${counter.dataset.count}${counter.dataset.suffix || ''}`;
  });
}

// A cloned edge loop keeps both visible cards moving smoothly with no DOM snap.
const vnTestimonialViewport = document.querySelector('.vn-testimonial-viewport');
const vnTestimonialTrack = document.querySelector('.vn-testimonial-track');
const vnPreviousTestimonial = document.querySelector('.vn-testimonial-previous');
const vnNextTestimonial = document.querySelector('.vn-testimonial-next');
const vnTestimonialCards = vnTestimonialTrack ? [...vnTestimonialTrack.children] : [];
if (vnTestimonialViewport && vnTestimonialTrack && vnTestimonialCards.length > 2) {
  const vnReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const vnCardCount = vnTestimonialCards.length;
  let vnCurrentIndex = 2;
  let vnIsAnimating = false;
  let vnCarouselTimer;

  const vnCloneCard = (card) => {
    const clone = card.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    return clone;
  };
  vnTestimonialTrack.prepend(...vnTestimonialCards.slice(-2).map(vnCloneCard));
  vnTestimonialTrack.append(...vnTestimonialCards.slice(0, 2).map(vnCloneCard));

  const vnSetCarouselPosition = (animate = true) => {
    const firstCard = vnTestimonialTrack.firstElementChild;
    const gap = parseFloat(window.getComputedStyle(vnTestimonialTrack).columnGap) || 0;
    const step = firstCard.offsetWidth + gap;
    if (!animate) vnTestimonialTrack.style.transition = 'none';
    vnTestimonialTrack.style.transform = `translate3d(-${step * vnCurrentIndex}px, 0, 0)`;
    if (!animate) {
      void vnTestimonialTrack.offsetWidth;
      vnTestimonialTrack.style.removeProperty('transition');
    }
  };

  const vnScheduleCarousel = () => {
    window.clearTimeout(vnCarouselTimer);
    if (!vnReducedMotion.matches) {
      vnCarouselTimer = window.setTimeout(() => vnMoveCarousel(1), 4200);
    }
  };

  const vnMoveCarousel = (direction) => {
    if (vnIsAnimating) return;
    window.clearTimeout(vnCarouselTimer);
    vnCurrentIndex += direction;
    if (vnReducedMotion.matches) {
      if (vnCurrentIndex >= vnCardCount + 2) vnCurrentIndex = 2;
      if (vnCurrentIndex <= 1) vnCurrentIndex = vnCardCount + 1;
      vnSetCarouselPosition(false);
      vnScheduleCarousel();
      return;
    }
    vnIsAnimating = true;
    vnSetCarouselPosition(true);
  };

  vnTestimonialTrack.addEventListener('transitionend', (event) => {
    if (event.target !== vnTestimonialTrack || event.propertyName !== 'transform' || !vnIsAnimating) return;
    if (vnCurrentIndex >= vnCardCount + 2) vnCurrentIndex = 2;
    if (vnCurrentIndex <= 1) vnCurrentIndex = vnCardCount + 1;
    vnSetCarouselPosition(false);
    vnIsAnimating = false;
    vnScheduleCarousel();
  });

  vnPreviousTestimonial?.addEventListener('click', () => vnMoveCarousel(-1));
  vnNextTestimonial?.addEventListener('click', () => vnMoveCarousel(1));
  window.addEventListener('resize', () => {
    if (vnIsAnimating) {
      vnTestimonialTrack.style.transition = 'none';
      vnIsAnimating = false;
    }
    vnSetCarouselPosition(false);
    vnScheduleCarousel();
  });
  vnReducedMotion.addEventListener?.('change', () => {
    vnSetCarouselPosition(false);
    vnScheduleCarousel();
  });
  vnSetCarouselPosition(false);
  vnScheduleCarousel();
}