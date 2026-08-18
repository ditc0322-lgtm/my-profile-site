// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

mobileMenuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
  if (mobileMenu.classList.contains('open')) {
    mobileMenu.style.maxHeight = '500px';
    mobileMenu.style.display = 'block';
  } else {
    mobileMenu.style.maxHeight = '0';
    setTimeout(() => {
      if (!mobileMenu.classList.contains('open')) {
        mobileMenu.style.display = 'none';
      }
    }, 300);
  }
});

// Close mobile menu when clicking on a link
document.querySelectorAll('#mobile-menu a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    mobileMenu.style.maxHeight = '0';
    setTimeout(() => {
      mobileMenu.style.display = 'none';
    }, 300);
  });
});

// Intersection Observer for Fade In Animation
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-in');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('section').forEach(section => {
  if (section.id !== 'contact') {
    observer.observe(section);
  }
});

// Email Copy to Clipboard
const copyEmailBtn = document.getElementById('copy-email-btn');
const toast = document.getElementById('toast');

copyEmailBtn.addEventListener('click', async () => {
  const email = 'euigon@naver.com';

  try {
    await navigator.clipboard.writeText(email);

    // Show toast
    toast.classList.remove('hidden');
    toast.classList.add('show');

    // Hide toast after 2 seconds
    setTimeout(() => {
      toast.classList.remove('show');
      toast.classList.add('hide');

      setTimeout(() => {
        toast.classList.add('hidden');
        toast.classList.remove('hide');
      }, 300);
    }, 2000);
  } catch (err) {
    console.error('Failed to copy email:', err);
    alert('이메일 복사에 실패했습니다: ' + email);
  }
});

// Scroll to Top Button
const scrollTopBtn = document.getElementById('scroll-top-btn');

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

// Show/Hide Scroll to Top Button
window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    scrollTopBtn.style.opacity = '1';
    scrollTopBtn.style.pointerEvents = 'auto';
  } else {
    scrollTopBtn.style.opacity = '0';
    scrollTopBtn.style.pointerEvents = 'none';
  }
});

// Initialize scroll top button visibility
scrollTopBtn.style.opacity = '0';
scrollTopBtn.style.pointerEvents = 'none';
scrollTopBtn.style.transition = 'opacity 0.3s ease';

// Navigation Active Link Highlight
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('main section');

window.addEventListener('scroll', () => {
  let current = '';

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    const sectionHeight = section.clientHeight;

    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active');
    }
  });
});

// Smooth Scroll for All Anchor Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href !== '#' && href !== '#contact') {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    }
  });
});

// Add animation delay to skill cards
const skillCards = document.querySelectorAll('.bg-white.p-6.rounded-lg');
skillCards.forEach((card, index) => {
  card.style.animation = `fadeInUp 0.8s ease-out ${index * 0.1}s both`;
});

// Contact Section Fade In
const contactSection = document.getElementById('contact');
const contactObserverOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const contactObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-in');
    }
  });
}, contactObserverOptions);

if (contactSection) {
  contactObserver.observe(contactSection);
}
