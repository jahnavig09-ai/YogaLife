(function () {
  const header = document.querySelector('[data-header]');
  const nav = document.querySelector('[data-site-nav]');
  const navToggle = document.querySelector('[data-nav-toggle]');
  const backToTop = document.querySelector('[data-backtotop]');
  const year = document.getElementById('year');

  // Header active on scroll and back-to-top visibility
  function onScroll() {
    const scrolled = window.scrollY > 10;
    header && header.classList.toggle('scrolled', scrolled);
    if (backToTop) {
      if (window.scrollY > 400) backToTop.classList.add('visible');
      else backToTop.classList.remove('visible');
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile nav toggle
  if (nav && navToggle) {
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('open');
    });

    // Close nav when clicking a link (mobile)
    nav.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener('click', () => {
        if (window.innerWidth <= 960) {
          nav.classList.remove('open');
          navToggle.setAttribute('aria-expanded', 'false');
        }
      });
    });
  }

  // Smooth scroll for on-page links (with header offset)
  const headerOffset = () => (header ? header.offsetHeight - 8 : 0);
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const hash = anchor.getAttribute('href');
      if (!hash || hash === '#' || hash.length < 2) return;
      const target = document.querySelector(hash);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - headerOffset();
      window.scrollTo({ top, behavior: 'smooth' });
      history.pushState(null, '', hash);
    });
  });

  // Simple form handlers with inline success messages
  function handleForm(formId, successId, message) {
    const form = document.getElementById(formId);
    const success = document.getElementById(successId);
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const email = data.get('email');
      if (email && !String(email).match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
        success && (success.textContent = 'Please enter a valid email.');
        return;
      }
      // Simulate async submit
      success && (success.textContent = 'Thanks! We\'ll be in touch soon.');
      form.reset();
    });
  }

  handleForm('newsletter-form', 'newsletter-success', 'Subscribed!');
  handleForm('community-form', 'community-success', 'Thanks for joining!');
  handleForm('contact-form', 'contact-success', 'Message sent!');

  // Contact Instructor buttons prefill subject and jump to contact
  document.querySelectorAll('.contact-instructor').forEach((btn) => {
    btn.addEventListener('click', () => {
      const name = btn.getAttribute('data-instructor') || 'Instructor';
      const subject = document.getElementById('contact-subject');
      if (subject) {
        subject.value = `Inquiry about ${name}`;
      }
      const contact = document.getElementById('contact');
      if (contact) {
        const top = contact.getBoundingClientRect().top + window.scrollY - headerOffset();
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // Year
  if (year) year.textContent = String(new Date().getFullYear());
})();