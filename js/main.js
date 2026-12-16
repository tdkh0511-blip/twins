/**
 * Twins Family - Official Website Scripts
 * ツインズリハビリ訪問看護ステーション / ツインズケアプランセンター
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Menu Drawer Toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const mobileNav = document.getElementById('mobileNav');
  const mobileBackdrop = document.getElementById('mobileNavBackdrop');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  function toggleMobileMenu(open) {
    if (open) {
      if (mobileToggle) {
        mobileToggle.classList.add('active');
        mobileToggle.setAttribute('aria-expanded', 'true');
      }
      if (mobileNav) mobileNav.classList.add('open');
      if (mobileBackdrop) mobileBackdrop.classList.add('open');
      document.body.style.overflow = 'hidden';
    } else {
      if (mobileToggle) {
        mobileToggle.classList.remove('active');
        mobileToggle.setAttribute('aria-expanded', 'false');
      }
      if (mobileNav) mobileNav.classList.remove('open');
      if (mobileBackdrop) mobileBackdrop.classList.remove('open');
      document.body.style.overflow = '';
    }
  }

  if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileNav && mobileNav.classList.contains('open');
      toggleMobileMenu(!isOpen);
    });
  }

  if (mobileBackdrop) {
    mobileBackdrop.addEventListener('click', () => toggleMobileMenu(false));
  }

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => toggleMobileMenu(false));
  });

  // 2. Sticky Header Elevation & Back to Top & Active Navigation on Scroll
  const mainHeader = document.querySelector('.main-header');
  const backToTopBtn = document.getElementById('backToTop');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function onScrollHandler() {
    const scrollY = window.scrollY;

    // Header elevation class toggle
    if (mainHeader) {
      mainHeader.classList.toggle('scrolled', scrollY > 50);
    }

    // Back to top visibility
    if (backToTopBtn) {
      if (scrollY > 400) {
        backToTopBtn.classList.add('show');
      } else {
        backToTopBtn.classList.remove('show');
      }
    }

    // Active Navigation Link Highlighting
    const scrollPos = scrollY + 120;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', onScrollHandler, { passive: true });
  onScrollHandler();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // 3. FAQ Accordion (with Keyboard accessibility & ARIA support)
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    if (question) {
      question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');

        // Close others for clean accordion experience
        faqItems.forEach(otherItem => {
          if (otherItem !== item) {
            otherItem.classList.remove('active');
            const otherQ = otherItem.querySelector('.faq-question');
            if (otherQ) otherQ.setAttribute('aria-expanded', 'false');
          }
        });

        item.classList.toggle('active', !isActive);
        question.setAttribute('aria-expanded', String(!isActive));
      });
    }
  });

  // Open first FAQ by default and sync aria-expanded
  if (faqItems.length > 0) {
    faqItems[0].classList.add('active');
    const firstQ = faqItems[0].querySelector('.faq-question');
    if (firstQ) firstQ.setAttribute('aria-expanded', 'true');
  }

  // 4. Contact Form Validation & Submission Modal
  const contactForm = document.getElementById('inquiryForm');
  const successModal = document.getElementById('successModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const inquiryType = document.getElementById('inquiryType') ? document.getElementById('inquiryType').value : '';
      const name = document.getElementById('userName').value.trim();
      const tel = document.getElementById('userTel').value.trim();
      const message = document.getElementById('userMessage').value.trim();

      if (!inquiryType || !name || !tel || !message) {
        alert('必須項目（お問い合わせ項目、お名前、電話番号、お問い合わせ内容）をご入力ください。');
        return;
      }

      // Show confirmation modal
      if (successModal) {
        successModal.classList.add('open');
      }

      // Reset form
      contactForm.reset();
    });
  }

  if (modalCloseBtn && successModal) {
    modalCloseBtn.addEventListener('click', () => {
      successModal.classList.remove('open');
    });

    successModal.addEventListener('click', (e) => {
      if (e.target === successModal) {
        successModal.classList.remove('open');
      }
    });
  }

  // 5. Close Mobile Menu or Modal with Escape Key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (mobileNav && mobileNav.classList.contains('open')) {
        toggleMobileMenu(false);
      }
      if (successModal && successModal.classList.contains('open')) {
        successModal.classList.remove('open');
      }
    }
  });
});
