// Mobile Navigation Toggle
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navMenu.classList.toggle("active");
});

// Close mobile menu when clicking on a link
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
  });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      const headerOffset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition =
        elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  });
});

// Active navigation link highlighting
window.addEventListener("scroll", () => {
  let current = "";
  const sections = document.querySelectorAll("section");

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (window.scrollY >= sectionTop - 100) {
      current = section.getAttribute("id");
    }
  });

  document.querySelectorAll(".nav-link").forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href").slice(1) === current) {
      link.classList.add("active");
    }
  });
});

// Portfolio Slideshow Functionality
class PortfolioSlideshow {
  constructor() {
    this.sections = ['graphic-design', 'ui-ux', 'web-development'];
    this.currentSlides = {};
    this.init();
  }

  init() {
    // Initialize current slide for each section
    this.sections.forEach(section => {
      this.currentSlides[section] = 0;
    });

    // Add event listeners for controls
    this.setupControls();
    this.setupIndicators();
    this.setupTouchSupport();
    this.setupKeyboardNavigation();
  }

  setupControls() {
    // Previous/Next buttons
    document.querySelectorAll('.control-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const section = e.target.dataset.section;
        const direction = e.target.classList.contains('prev-btn') ? -1 : 1;
        this.changeSlide(section, direction);
      });
    });
  }

  setupIndicators() {
    // Slide indicators
    document.querySelectorAll('.indicator').forEach(indicator => {
      indicator.addEventListener('click', (e) => {
        const section = e.target.dataset.section;
        const slideIndex = parseInt(e.target.dataset.slide);
        this.goToSlide(section, slideIndex);
      });
    });
  }

  setupTouchSupport() {
    // Touch/swipe support for mobile
    document.querySelectorAll('.portfolio-slides').forEach(slidesContainer => {
      let startX = 0;
      let endX = 0;
      const section = slidesContainer.dataset.section;

      slidesContainer.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
      });

      slidesContainer.addEventListener('touchend', (e) => {
        endX = e.changedTouches[0].clientX;
        const diff = startX - endX;

        if (Math.abs(diff) > 50) { // Minimum swipe distance
          if (diff > 0) {
            this.changeSlide(section, 1); // Swipe left, next slide
          } else {
            this.changeSlide(section, -1); // Swipe right, previous slide
          }
        }
      });
    });
  }

  setupKeyboardNavigation() {
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        // Find the currently visible section
        const visibleSection = this.getVisibleSection();
        if (visibleSection) {
          const direction = e.key === 'ArrowLeft' ? -1 : 1;
          this.changeSlide(visibleSection, direction);
        }
      }
    });
  }

  getVisibleSection() {
    // Find which portfolio section is currently visible in viewport
    const sections = document.querySelectorAll('.portfolio-section');
    for (let section of sections) {
      const rect = section.getBoundingClientRect();
      if (rect.top >= 0 && rect.bottom <= window.innerHeight) {
        return section.querySelector('.portfolio-slides').dataset.section;
      }
    }
    return this.sections[0]; // Default to first section
  }

  changeSlide(section, direction) {
    const slides = document.querySelectorAll(`.portfolio-slides[data-section="${section}"] .portfolio-slide`);
    const totalSlides = slides.length;
    
    if (totalSlides === 0) return;

    // Update current slide index
    this.currentSlides[section] += direction;
    
    // Wrap around
    if (this.currentSlides[section] >= totalSlides) {
      this.currentSlides[section] = 0;
    } else if (this.currentSlides[section] < 0) {
      this.currentSlides[section] = totalSlides - 1;
    }

    this.updateSlideDisplay(section);
  }

  goToSlide(section, slideIndex) {
    const slides = document.querySelectorAll(`.portfolio-slides[data-section="${section}"] .portfolio-slide`);
    const totalSlides = slides.length;
    
    if (slideIndex >= 0 && slideIndex < totalSlides) {
      this.currentSlides[section] = slideIndex;
      this.updateSlideDisplay(section);
    }
  }

  updateSlideDisplay(section) {
    const slides = document.querySelectorAll(`.portfolio-slides[data-section="${section}"] .portfolio-slide`);
    const indicators = document.querySelectorAll(`.indicator[data-section="${section}"]`);
    const currentSlideIndex = this.currentSlides[section];

    // Update slides
    slides.forEach((slide, index) => {
      slide.classList.toggle('active', index === currentSlideIndex);
    });

    // Update indicators
    indicators.forEach((indicator, index) => {
      indicator.classList.toggle('active', index === currentSlideIndex);
    });

    // Add animation class
    const activeSlide = slides[currentSlideIndex];
    if (activeSlide) {
      activeSlide.style.animation = 'none';
      setTimeout(() => {
        activeSlide.style.animation = '';
      }, 10);
    }
  }
}

// Image Modal Functionality
class ImageModal {
  constructor() {
    this.modal = document.getElementById('imageModal');
    this.modalImage = document.getElementById('modalImage');
    this.closeBtn = document.getElementById('closeModal');
    this.init();
  }

  init() {
    // Setup modal triggers
    document.querySelectorAll('.view-project').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const imageUrl = e.target.dataset.image;
        if (imageUrl) {
          this.openModal(imageUrl);
        }
      });
    });

    // Close modal events
    this.closeBtn.addEventListener('click', () => this.closeModal());
    
    this.modal.addEventListener('click', (e) => {
      if (e.target === this.modal) {
        this.closeModal();
      }
    });

    // Escape key to close
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.modal.style.display === 'block') {
        this.closeModal();
      }
    });
  }

  openModal(imageUrl) {
    this.modalImage.src = imageUrl;
    this.modal.style.display = 'block';
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
  }

  closeModal() {
    this.modal.style.display = 'none';
    document.body.style.overflow = ''; // Restore scrolling
  }
}

// Scroll Animations
class ScrollAnimations {
  constructor() {
    this.init();
  }

  init() {
    this.observeElements();
  }

  observeElements() {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    }, observerOptions);

    // Observe portfolio sections
    document.querySelectorAll('.portfolio-section').forEach(section => {
      observer.observe(section);
    });
  }
}

// Initialize all functionality
document.addEventListener('DOMContentLoaded', () => {
  new PortfolioSlideshow();
  new ImageModal();
  new ScrollAnimations();
});

// Add CSS animation class
const style = document.createElement('style');
style.textContent = `
  .portfolio-section {
    opacity: 0;
    transform: translateY(30px);
    transition: opacity 0.6s ease, transform 0.6s ease;
  }
  
  .portfolio-section.animate-in {
    opacity: 1;
    transform: translateY(0);
  }
  
  @media (prefers-reduced-motion: reduce) {
    .portfolio-section {
      transition: none;
    }
  }
`;
document.head.appendChild(style);