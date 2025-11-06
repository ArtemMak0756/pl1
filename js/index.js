// DOM Elements
const ageModal = document.getElementById("ageModal");
const cookieModal = document.getElementById("cookieModal");
const successModal = document.getElementById("successModal");
const blackScreen = document.getElementById("blackScreen");
const mainContent = document.getElementById("mainContent");
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");
const contactForm = document.getElementById("form");

// Age Verification Elements
const enterBtn = document.getElementById("enterBtn");
const leaveBtn = document.getElementById("leaveBtn");

// Cookie Policy Elements
const acceptCookiesBtn = document.getElementById("acceptCookies");
const moreInfoBtn = document.getElementById("moreInfo");

// Success Modal Elements
const closeSuccessBtn = document.getElementById("closeSuccess");

// Initialize the website
document.addEventListener("DOMContentLoaded", function () {
  initializeWebsite();
  setupEventListeners();
});

function initializeWebsite() {
  // Check age verification status
  const ageVerified = localStorage.getItem("ageVerified");
  const ageRejected = localStorage.getItem("ageRejected");

  if (ageRejected === "true") {
    // Show black screen if user previously rejected age verification
    showBlackScreen();
    return;
  }

  if (ageVerified !== "true") {
    // Show age verification modal if not verified
    showAgeModal();
    return;
  }

  // If age verified, show main content and check cookie policy
  showMainContent();
  checkCookiePolicy();
}

function showAgeModal() {
  ageModal.style.display = "flex";

}

function hideAgeModal() {
  ageModal.style.display = "none";
  document.body.style.overflow = "auto";
}

function showBlackScreen() {
  blackScreen.style.display = "flex";
  mainContent.style.display = "none";
  document.body.style.overflow = "hidden";
}

function showMainContent() {
  mainContent.style.display = "block";
  blackScreen.style.display = "none";
  document.body.style.overflow = "auto";
}

function checkCookiePolicy() {
  const cookiesAccepted = localStorage.getItem("cookiesAccepted");

  if (cookiesAccepted !== "true") {
    // Small delay to ensure main content is visible first
    setTimeout(() => {
      showCookieModal();
    }, 500);
  }
}

function showCookieModal() {
  cookieModal.style.display = "flex";
}

function hideCookieModal() {
  cookieModal.style.display = "none";
}

function showSuccessModal() {
  successModal.style.display = "flex";
}

function hideSuccessModal() {
  successModal.style.display = "none";
}

function setupEventListeners() {
  // Age Verification Buttons
  enterBtn.addEventListener("click", function () {
    localStorage.setItem("ageVerified", "true");
    localStorage.removeItem("ageRejected"); // Remove any previous rejection
    hideAgeModal();
    showMainContent();
    checkCookiePolicy();
  });

  leaveBtn.addEventListener("click", function () {
    localStorage.setItem("ageRejected", "true");
    localStorage.removeItem("ageVerified"); // Remove any previous verification
    hideAgeModal();
    showBlackScreen();
  });

  // Cookie Policy Buttons
  acceptCookiesBtn.addEventListener("click", function () {
    localStorage.setItem("cookiesAccepted", "true");
    hideCookieModal();
  });

  moreInfoBtn.addEventListener("click", function () {
    localStorage.setItem("cookiesAccepted", "false");
    hideCookieModal();
  });

  // Success Modal Button
  closeSuccessBtn.addEventListener("click", function () {
    hideSuccessModal();
  });

  // Hamburger Menu
  hamburger.addEventListener("click", function () {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
  });

  // Close mobile menu when clicking on nav links
  const navLinks = document.querySelectorAll(".nav-link");
  navLinks.forEach((link) => {
    link.addEventListener("click", function () {
      hamburger.classList.remove("active");
      navMenu.classList.remove("active");
    });
  });

  // Contact Form Submission
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      // Get form data
      const formData = new FormData(contactForm);
      const name = formData.get("name");
      const phone = formData.get("phone");
      const email = formData.get("email");

      // Basic validation
      if (!name || !phone || !email) {
        alert("Please fill in all fields");
        return;
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        alert("Please enter a valid email address");
        return;
      }

      // Phone validation (basic)
      const phoneRegex = /^[\+]?[\d\s\-\(\)]{10,}$/;
      if (!phoneRegex.test(phone)) {
        alert("Please enter a valid phone number");
        return;
      }

      // Simulate form submission (in real implementation, this would be an API call)
      setTimeout(() => {
        // Clear form
        contactForm.reset();

        // Show success modal
        showSuccessModal();
      }, 500);
    });
  }

  // Close modals when clicking outside
  window.addEventListener("click", function (e) {
    if (e.target === ageModal) {
      // Don't allow closing age modal by clicking outside
      return;
    }

    if (e.target === cookieModal) {
      hideCookieModal();
    }

    if (e.target === successModal) {
      hideSuccessModal();
    }
  });

  // Escape key to close modals
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (cookieModal.style.display === "flex") {
        hideCookieModal();
      }
      if (successModal.style.display === "flex") {
        hideSuccessModal();
      }
      // Don't allow closing age modal with escape
    }
  });

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();

      const href = this.getAttribute("href");
      if (href === "#" || href === "") return;

      const target = document.querySelector(href);
      if (target) {
        // Close mobile menu if open
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");

        // Smooth scroll to target
        const headerHeight = document.querySelector(".header").offsetHeight;
        const targetPosition = target.offsetTop - headerHeight - 20;

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        });
      }
    });
  });

  // Handle window resize
  window.addEventListener("resize", function () {
    if (window.innerWidth > 768) {
      // Close mobile menu on larger screens
      hamburger.classList.remove("active");
      navMenu.classList.remove("active");
    }
  });

  // Navbar scroll effect
  let lastScrollTop = 0;
  const navbar = document.querySelector(".header");

  window.addEventListener("scroll", function () {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > lastScrollTop && scrollTop > 100) {
      // Scrolling down
      navbar.style.transform = "translateY(-100%)";
    } else {
      // Scrolling up
      navbar.style.transform = "translateY(0)";
    }

    lastScrollTop = scrollTop;
  });

  // Add transition to navbar
  navbar.style.transition = "transform 0.3s ease-in-out";
}

// Utility functions
function resetAgeVerification() {
  localStorage.removeItem("ageVerified");
  localStorage.removeItem("ageRejected");
  location.reload();
}

function resetCookiePolicy() {
  localStorage.removeItem("cookiesAccepted");
  location.reload();
}

// Add some interactive animations
function addInteractiveAnimations() {
  // Add hover effects to cards
  const cards = document.querySelectorAll(
    ".feature-card, .benefit-card, .review-card"
  );

  cards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-5px) scale(1.02)";
    });

    card.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0) scale(1)";
    });
  });

  // Add scroll-triggered animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, observerOptions);

  // Observe elements for animation
  const animatedElements = document.querySelectorAll(
    ".feature-card, .benefit-card, .review-card"
  );
  animatedElements.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(el);
  });
}

// Initialize animations after DOM is loaded
document.addEventListener("DOMContentLoaded", function () {
  setTimeout(addInteractiveAnimations, 1000);
});

// Debug functions (remove in production)
window.debugSlotPlaynow = {
  resetAge: resetAgeVerification,
  resetCookies: resetCookiePolicy,
  showAge: () => showAgeModal(),
  showCookies: () => showCookieModal(),
  showSuccess: () => showSuccessModal(),
};
