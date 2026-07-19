/* js/script.js - Custom Interactive Logic for STARS GYM */

document.addEventListener('DOMContentLoaded', () => {
  
  /* ==========================================
     1. PRELOADER ANIMATION
     ========================================== */
  const preloader = document.getElementById('preloader');
  const loaderBar = document.querySelector('.loader-bar');
  const loaderPercentage = document.querySelector('.loader-percentage');
  
  if (preloader && loaderBar && loaderPercentage) {
    let width = 0;
    const interval = setInterval(() => {
      if (width >= 100) {
        clearInterval(interval);
        // Hide preloader
        setTimeout(() => {
          preloader.classList.add('loaded');
          // Trigger animations on visible items
          initReveal();
        }, 300);
      } else {
        width += Math.floor(Math.random() * 15) + 5;
        if (width > 100) width = 100;
        loaderBar.style.width = width + '%';
        loaderPercentage.textContent = width + '%';
      }
    }, 80);
  } else {
    // Fallback if elements not present
    if (preloader) preloader.classList.add('loaded');
  }

  /* ==========================================
     2. CUSTOM INTERACTIVE CURSOR
     ========================================== */
  const cursor = document.querySelector('.custom-cursor');
  const cursorDot = document.querySelector('.custom-cursor-dot');
  
  if (cursor && cursorDot) {
    document.addEventListener('mousemove', (e) => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
      
      cursorDot.style.left = e.clientX + 'px';
      cursorDot.style.top = e.clientY + 'px';
    });
    
    // Expand cursor on hovering links, buttons, and cards
    const hoverElements = document.querySelectorAll('a, button, input, textarea, select, .gallery-item, .pricing-card, .program-card, .trainer-card, .feature-card, .faq-header, .slider-handle');
    
    hoverElements.forEach(elem => {
      elem.addEventListener('mouseenter', () => {
        cursor.classList.add('hover');
      });
      elem.addEventListener('mouseleave', () => {
        cursor.classList.remove('hover');
      });
    });
  }

  /* ==========================================
     3. STICKY NAVBAR & SCROLL PROGRESS BAR
     ========================================== */
  const header = document.querySelector('header');
  const scrollProgress = document.getElementById('scroll-progress');
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-links a');
  
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    
    // Sticky navbar toggle
    if (scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    
    // Top scroll progress tracker
    const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (documentHeight > 0 && scrollProgress) {
      const percentage = (scrollY / documentHeight) * 100;
      scrollProgress.style.width = percentage + '%';
    }
    
    // Active navigation links highlighting based on viewport scroll position
    let currentSectionId = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });
    
    if (currentSectionId) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSectionId}`) {
          link.classList.add('active');
        }
      });
    }
  });

  /* ==========================================
     4. MOBILE HAMBURGER MENU TOGGLE
     ========================================== */
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-links');
  
  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('active');
    });
    
    // Close mobile menu when clicking nav links
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });
  }

  /* ==========================================
     5. HERO TYPING TEXT EFFECT
     ========================================== */
  const typedTextSpan = document.querySelector('.typed-text');
  const textArray = ["Strength", "Endurance", "Performance", "Confidence"];
  const typingSpeed = 120;
  const erasingSpeed = 60;
  const newTextDelay = 1800; // Delay between words
  let textArrayIndex = 0;
  let charIndex = 0;
  
  function type() {
    if (typedTextSpan) {
      if (charIndex < textArray[textArrayIndex].length) {
        typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
        charIndex++;
        setTimeout(type, typingSpeed);
      } else {
        setTimeout(erase, newTextDelay);
      }
    }
  }
  
  function erase() {
    if (typedTextSpan) {
      if (charIndex > 0) {
        typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(erase, erasingSpeed);
      } else {
        textArrayIndex++;
        if (textArrayIndex >= textArray.length) textArrayIndex = 0;
        setTimeout(type, typingSpeed + 500);
      }
    }
  }
  
  // Start typing
  if (typedTextSpan) {
    setTimeout(type, 1000);
  }

  /* ==========================================
     6. SCROLL REVEAL (INTERSECTION OBSERVER)
     ========================================== */
  const revealElements = document.querySelectorAll('.reveal');
  
  function initReveal() {
    const observerOptions = {
      root: null,
      threshold: 0.12,
      rootMargin: "0px 0px -50px 0px"
    };
    
    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target); // Stop tracking after it animates
        }
      });
    }, observerOptions);
    
    revealElements.forEach(elem => {
      observer.observe(elem);
    });
  }

  /* ==========================================
     7. VIEWPORT STATISTICS COUNTER ANIMATION
     ========================================== */
  const counterElements = document.querySelectorAll('.counter-number span');
  
  function initCounters() {
    const observerOptions = {
      root: null,
      threshold: 0.5
    };
    
    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const targetElement = entry.target;
          const targetValue = parseInt(targetElement.getAttribute('data-target'), 10);
          animateCounter(targetElement, targetValue);
          observer.unobserve(targetElement); // Trigger once
        }
      });
    }, observerOptions);
    
    counterElements.forEach(counter => {
      observer.observe(counter);
    });
  }
  
  function animateCounter(elem, target) {
    let current = 0;
    const duration = 2000; // Animation length in ms
    const stepTime = Math.max(Math.floor(duration / target), 15);
    
    const timer = setInterval(() => {
      // Calculate next value increment
      const increment = Math.ceil(target / (duration / stepTime));
      current += increment;
      
      if (current >= target) {
        elem.textContent = target;
        clearInterval(timer);
      } else {
        elem.textContent = current;
      }
    }, stepTime);
  }
  
  initCounters();

  /* ==========================================
     8. BMI CALCULATOR LOGIC
     ========================================== */
  const calculateBmiBtn = document.getElementById('calculate-bmi');
  const bmiHeightInput = document.getElementById('bmi-height');
  const bmiWeightInput = document.getElementById('bmi-weight');
  
  const bmiValueDisplay = document.getElementById('bmi-value');
  const bmiCategoryDisplay = document.getElementById('bmi-category');
  const bmiSuggestionDisplay = document.getElementById('bmi-suggestion');
  const bmiNeedle = document.getElementById('bmi-needle');
  
  if (calculateBmiBtn && bmiHeightInput && bmiWeightInput) {
    calculateBmiBtn.addEventListener('click', (e) => {
      e.preventDefault();
      
      const height = parseFloat(bmiHeightInput.value); // In cm
      const weight = parseFloat(bmiWeightInput.value); // In kg
      
      if (!height || !weight || height <= 0 || weight <= 0) {
        showCustomAlert("Please enter valid height and weight values.");
        return;
      }
      
      // Calculate BMI: weight(kg) / height(m)^2
      const heightInMeters = height / 100;
      const bmi = parseFloat((weight / (heightInMeters * heightInMeters)).toFixed(1));
      
      // Update values
      bmiValueDisplay.textContent = bmi;
      
      let category = "";
      let suggestion = "";
      let rotationAngle = -90; // Rotation bounds: -90deg to +90deg
      
      if (bmi < 18.5) {
        category = "Underweight";
        suggestion = "Focus on nutrient-dense foods, lean protein build-up, and consistent strength coaching.";
        // Map BMI < 18.5 to angle -90 to -50
        const percentage = Math.max(0, (bmi - 10) / 8.5);
        rotationAngle = -90 + (percentage * 40);
      } else if (bmi >= 18.5 && bmi < 24.9) {
        category = "Healthy Weight";
        suggestion = "Excellent shape! Maintain your progress with balanced weight training, cardio, and clean diet planning.";
        // Map BMI 18.5 to 24.9 to angle -50 to 0
        const percentage = (bmi - 18.5) / 6.4;
        rotationAngle = -50 + (percentage * 50);
      } else if (bmi >= 24.9 && bmi < 29.9) {
        category = "Overweight";
        suggestion = "Incorporate structured cardio interval sessions (HIIT), fat loss exercises, and caloric control tips.";
        // Map BMI 24.9 to 29.9 to angle 0 to 45
        const percentage = (bmi - 24.9) / 5;
        rotationAngle = 0 + (percentage * 45);
      } else {
        category = "Obesity";
        suggestion = "Consult our medical guides and focus on targeted weight loss courses, daily activity, and structural cardio.";
        // Map BMI 29.9 to 45 to angle 45 to 90
        const percentage = Math.min(1, (bmi - 29.9) / 15);
        rotationAngle = 45 + (percentage * 45);
      }
      
      // Animate Needle
      bmiNeedle.style.transform = `rotate(${rotationAngle}deg)`;
      
      // Update Texts
      bmiCategoryDisplay.textContent = category;
      bmiSuggestionDisplay.textContent = suggestion;
      
      // Apply color highlighting to category text
      if (category === "Underweight") bmiCategoryDisplay.style.color = "#FFEB3B";
      else if (category === "Healthy Weight") bmiCategoryDisplay.style.color = "#4CAF50";
      else if (category === "Overweight") bmiCategoryDisplay.style.color = "#FF9800";
      else bmiCategoryDisplay.style.color = "#F44336";
    });
  }

  /* ==========================================
     9. BEFORE-AFTER IMAGE SLIDER
     ========================================== */
  const sliderContainer = document.getElementById('before-after-slider');
  const sliderAfterImg = document.querySelector('.slider-img.after');
  const sliderHandle = document.querySelector('.slider-handle');
  
  if (sliderContainer && sliderAfterImg && sliderHandle) {
    let isDragging = false;
    
    function moveSlider(clientX) {
      const containerRect = sliderContainer.getBoundingClientRect();
      const positionX = clientX - containerRect.left;
      
      // Convert to percentage bounds
      let percentage = (positionX / containerRect.width) * 100;
      percentage = Math.max(0, Math.min(100, percentage));
      
      // Update DOM
      sliderAfterImg.style.width = percentage + '%';
      sliderHandle.style.left = percentage + '%';
    }
    
    // Mouse Event Listeners
    sliderHandle.addEventListener('mousedown', () => { isDragging = true; });
    window.addEventListener('mouseup', () => { isDragging = false; });
    
    sliderContainer.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      moveSlider(e.clientX);
    });
    
    // Touch Event Listeners (Mobile Friendly)
    sliderHandle.addEventListener('touchstart', () => { isDragging = true; });
    window.addEventListener('touchend', () => { isDragging = false; });
    
    sliderContainer.addEventListener('touchmove', (e) => {
      if (!isDragging) return;
      if (e.touches && e.touches[0]) {
        moveSlider(e.touches[0].clientX);
      }
    });
  }

  /* ==========================================
     10. AUTOMATIC SLIDING TESTIMONIALS
     ========================================== */
  const testimonialTrack = document.getElementById('testimonial-track');
  const testimonialCards = document.querySelectorAll('.testimonial-card');
  const prevBtn = document.getElementById('prev-testimonial');
  const nextBtn = document.getElementById('next-testimonial');
  
  if (testimonialTrack && testimonialCards.length > 0) {
    let currentIndex = 0;
    let autoSlideInterval;
    const slideDuration = 5000; // Slide delay
    
    function showTestimonial(index) {
      if (index >= testimonialCards.length) currentIndex = 0;
      else if (index < 0) currentIndex = testimonialCards.length - 1;
      else currentIndex = index;
      
      const offset = -currentIndex * 100;
      testimonialTrack.style.transform = `translateX(${offset}%)`;
    }
    
    function nextTestimonial() {
      showTestimonial(currentIndex + 1);
    }
    
    function prevTestimonial() {
      showTestimonial(currentIndex - 1);
    }
    
    // Button clicks
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        nextTestimonial();
        resetAutoSlide();
      });
    }
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        prevTestimonial();
        resetAutoSlide();
      });
    }
    
    // Auto slider
    function startAutoSlide() {
      autoSlideInterval = setInterval(nextTestimonial, slideDuration);
    }
    
    function resetAutoSlide() {
      clearInterval(autoSlideInterval);
      startAutoSlide();
    }
    
    startAutoSlide();
  }

  /* ==========================================
     11. GALLERY MASONRY FILTER & LIGHTBOX PREVIEW
     ========================================== */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  
  let activeGalleryIndexes = []; // Track indexes of current filter set
  let currentLightboxIndex = 0;
  
  if (galleryItems.length > 0) {
    // 1. Gallery Filtering logic
    filterBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        // Toggle Active Button styling
        filterBtns.forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        
        const filterValue = e.target.getAttribute('data-filter');
        
        galleryItems.forEach(item => {
          const category = item.getAttribute('data-category');
          if (filterValue === 'all' || category === filterValue) {
            item.style.display = 'block';
          } else {
            item.style.display = 'none';
          }
        });
        
        // Re-align layouts or update lightbox active list
        updateActiveLightboxList(filterValue);
      });
    });
    
    // Helper to keep track of filtered elements in the lightbox list
    function updateActiveLightboxList(currentFilter) {
      activeGalleryIndexes = [];
      galleryItems.forEach((item, index) => {
        const category = item.getAttribute('data-category');
        if (currentFilter === 'all' || category === currentFilter) {
          activeGalleryIndexes.push(index);
        }
      });
    }
    
    // Initialize lightbox active items list
    updateActiveLightboxList('all');
    
    // 2. Lightbox Open Triggers
    galleryItems.forEach((item, index) => {
      item.addEventListener('click', () => {
        const img = item.querySelector('img');
        if (img && lightbox && lightboxImg) {
          lightboxImg.src = img.src;
          currentLightboxIndex = activeGalleryIndexes.indexOf(index);
          lightbox.classList.add('active');
        }
      });
    });
    
    // 3. Lightbox Controls
    if (lightboxClose) {
      lightboxClose.addEventListener('click', () => {
        lightbox.classList.remove('active');
      });
    }
    
    function navigateLightbox(dir) {
      if (activeGalleryIndexes.length === 0) return;
      
      currentLightboxIndex += dir;
      if (currentLightboxIndex >= activeGalleryIndexes.length) currentLightboxIndex = 0;
      if (currentLightboxIndex < 0) currentLightboxIndex = activeGalleryIndexes.length - 1;
      
      const targetGalleryIndex = activeGalleryIndexes[currentLightboxIndex];
      const targetImg = galleryItems[targetGalleryIndex].querySelector('img');
      if (targetImg && lightboxImg) {
        lightboxImg.src = targetImg.src;
      }
    }
    
    if (lightboxNext) {
      lightboxNext.addEventListener('click', (e) => {
        e.stopPropagation();
        navigateLightbox(1);
      });
    }
    
    if (lightboxPrev) {
      lightboxPrev.addEventListener('click', (e) => {
        e.stopPropagation();
        navigateLightbox(-1);
      });
    }
    
    // Close on click outside content
    if (lightbox) {
      lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
          lightbox.classList.remove('active');
        }
      });
    }
    
    // Key bindings (ESC, arrow left/right)
    document.addEventListener('keydown', (e) => {
      if (lightbox && lightbox.classList.contains('active')) {
        if (e.key === 'Escape') lightbox.classList.remove('active');
        else if (e.key === 'ArrowRight') navigateLightbox(1);
        else if (e.key === 'ArrowLeft') navigateLightbox(-1);
      }
    });
  }

  /* ==========================================
     12. DYNAMIC WORKOUT TIMETABLE FILTER (Extra premium feature)
     ========================================== */
  // Timetables are already responsive, but we can hover-highlight rows in script.js
  const scheduleRows = document.querySelectorAll('.schedule-table tbody tr');
  scheduleRows.forEach(row => {
    row.addEventListener('mouseenter', () => {
      row.style.backgroundColor = 'rgba(255, 255, 255, 0.04)';
    });
    row.addEventListener('mouseleave', () => {
      row.style.backgroundColor = '';
    });
  });

  /* ==========================================
     13. FLOAT BUTTON BACK-TO-TOP HANDLER
     ========================================== */
  const backToTop = document.querySelector('.back-to-top');
  
  if (backToTop) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        backToTop.classList.add('active');
      } else {
        backToTop.classList.remove('active');
      }
    });
    
    backToTop.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  /* ==========================================
     14. CONTACT FORM VALIDATIONS & BOOKINGS
     ========================================== */
  const contactForm = document.getElementById('gym-contact-form');
  const trialInquiryForm = document.getElementById('trial-inquiry-form');
  const newsletterForm = document.querySelector('.newsletter-form');
  
  // Validation function
  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }
  
  function validatePhone(phone) {
    // Basic phone validation (numbers, spaces, dashes, parentheses)
    const re = /^[\d\s()+-]{7,15}$/;
    return re.test(phone);
  }
  
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('contact-name').value.trim();
      const phone = document.getElementById('contact-phone').value.trim();
      const email = document.getElementById('contact-email').value.trim();
      const goal = document.getElementById('contact-goal').value;
      const message = document.getElementById('contact-message').value.trim();
      
      if (!name) {
        showCustomAlert("Please enter your name.");
        return;
      }
      if (!phone || !validatePhone(phone)) {
        showCustomAlert("Please enter a valid phone number.");
        return;
      }
      if (!email || !validateEmail(email)) {
        showCustomAlert("Please enter a valid email address.");
        return;
      }
      if (!goal) {
        showCustomAlert("Please select your fitness goal.");
        return;
      }
      
      // Success feedback
      showCustomAlert(`Thank you ${name}! Your inquiry for goal "${goal}" has been submitted successfully.`);
      contactForm.reset();
    });
  }
  
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = newsletterForm.querySelector('input');
      const email = emailInput.value.trim();
      
      if (!email || !validateEmail(email)) {
        showCustomAlert("Please enter a valid email address.");
        return;
      }
      
      showCustomAlert("Successfully subscribed to our newsletter! Check your inbox.");
      newsletterForm.reset();
    });
  }

  /* ==========================================
     15. CUSTOM ALERT DIALOG POPUP
     ========================================== */
  function showCustomAlert(message) {
    let alertContainer = document.querySelector('.custom-alert');
    let alertText = document.querySelector('.custom-alert-msg');
    
    if (!alertContainer) {
      // Create dynamically if not hardcoded
      alertContainer = document.createElement('div');
      alertContainer.className = 'custom-alert';
      alertContainer.innerHTML = `<i class="fas fa-bell"></i><span class="custom-alert-msg"></span>`;
      document.body.appendChild(alertContainer);
      alertText = alertContainer.querySelector('.custom-alert-msg');
    }
    
    alertText.textContent = message;
    alertContainer.classList.add('active');
    
    // Auto-remove after 4 seconds
    setTimeout(() => {
      alertContainer.classList.remove('active');
    }, 4000);
  }
});
