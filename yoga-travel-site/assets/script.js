document.addEventListener('DOMContentLoaded', () => {
	const navToggle = document.querySelector('.nav-toggle');
	const siteNav = document.getElementById('site-nav');
	const yearEl = document.getElementById('year');
	if (yearEl) yearEl.textContent = new Date().getFullYear();

	if (navToggle && siteNav) {
		navToggle.addEventListener('click', () => {
			const isOpen = siteNav.classList.toggle('open');
			navToggle.setAttribute('aria-expanded', String(isOpen));
		});
		// Close menu when clicking a link (mobile)
		siteNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
			siteNav.classList.remove('open');
			navToggle.setAttribute('aria-expanded', 'false');
		}));
	}

	// Smooth scroll offset for sticky header
	document.querySelectorAll('a[href^="#"]').forEach(anchor => {
		anchor.addEventListener('click', (e) => {
			const href = anchor.getAttribute('href');
			if (!href || href === '#' || href.length < 2) return;
			const target = document.querySelector(href);
			if (!target) return;
			e.preventDefault();
			target.scrollIntoView({ behavior: 'smooth', block: 'start' });
		});
	});

	// Demo form handlers (no backend)
	function handleFormSubmission(formId, successMessage) {
		const form = document.getElementById(formId);
		if (!form) return;
		form.addEventListener('submit', (e) => {
			e.preventDefault();
			const formData = new FormData(form);
			const data = Object.fromEntries(formData.entries());
			console.log(`[${formId}] submission`, data);
			form.reset();
			alert(successMessage);
		});
	}

	handleFormSubmission('join-form', 'Thanks for joining! We will be in touch soon.');
	handleFormSubmission('newsletter-form', 'Subscribed. Welcome to our monthly updates!');
	handleFormSubmission('contact-form', 'Message sent. We will reply shortly.');
});