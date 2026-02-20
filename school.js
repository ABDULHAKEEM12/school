/* ========================================
   MOBILE MENU TOGGLE
   ======================================== */

const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");

menuToggle.addEventListener("click", () => {
  mobileMenu.classList.toggle("active");
  toggleMenuAnimation();
});

function toggleMenuAnimation() {
  const spans = menuToggle.querySelectorAll("span");
  spans.forEach((span, index) => {
    if (mobileMenu.classList.contains("active")) {
      if (index === 0) span.style.transform = "rotate(45deg) translateY(10px)";
      if (index === 1) span.style.opacity = "0";
      if (index === 2)
        span.style.transform = "rotate(-45deg) translateY(-10px)";
    } else {
      span.style.transform = "none";
      span.style.opacity = "1";
    }
  });
}

// Close mobile menu when a link is clicked
const mobileLinks = document.querySelectorAll(".mobile-nav-link");
mobileLinks.forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.remove("active");
    menuToggle.querySelectorAll("span").forEach((span) => {
      span.style.transform = "none";
      span.style.opacity = "1";
    });
  });
});

/* ========================================
   MODAL FUNCTIONALITY
   ======================================== */

const admitBtn = document.getElementById("admitBtn");
const admissionModal = document.getElementById("admissionModal");
const modalClose = document.getElementById("modalClose");

// Open modal
admitBtn.addEventListener("click", () => {
  admissionModal.classList.add("active");
  document.body.style.overflow = "hidden";
});

// Close modal
modalClose.addEventListener("click", () => {
  admissionModal.classList.remove("active");
  document.body.style.overflow = "auto";
});

// Close modal when clicking outside
admissionModal.addEventListener("click", (e) => {
  if (e.target === admissionModal) {
    admissionModal.classList.remove("active");
    document.body.style.overflow = "auto";
  }
});

/* ========================================
   FORM SUBMISSION HANDLING
   ======================================== */

const admissionForm = document.getElementById("admissionForm");
const contactForm = document.getElementById("contactForm");
const modalForm = document.getElementById("modalForm");

if (admissionForm) {
  admissionForm.addEventListener("submit", handleFormSubmit);
}

if (contactForm) {
  contactForm.addEventListener("submit", handleFormSubmit);
}

if (modalForm) {
  modalForm.addEventListener("submit", (e) => {
    e.preventDefault();
    showSuccessMessage("Thank you! We will contact you shortly.");
    admissionModal.classList.remove("active");
    document.body.style.overflow = "auto";
    modalForm.reset();
  });
}

function handleFormSubmit(e) {
  e.preventDefault();

  const formData = new FormData(e.target);
  const data = Object.fromEntries(formData);

  // Simulate form submission
  console.log("Form Data:", data);

  showSuccessMessage(
    "Thank you for your submission! We will be in touch soon.",
  );
  e.target.reset();
}

function showSuccessMessage(message) {
  const messageDiv = document.createElement("div");
  messageDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #d4af37, #e8b923);
        color: #0f2c54;
        padding: 1rem 2rem;
        border-radius: 8px;
        box-shadow: 0 8px 20px rgba(212, 175, 55, 0.3);
        z-index: 3000;
        font-weight: 600;
        animation: slideInRight 0.3s ease;
    `;
  messageDiv.textContent = message;
  document.body.appendChild(messageDiv);

  setTimeout(() => {
    messageDiv.style.animation = "slideOutRight 0.3s ease";
    setTimeout(() => messageDiv.remove(), 300);
  }, 3000);
}

/* ========================================
   SCROLL ANIMATIONS
   ======================================== */

const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.animation = "fadeInUp 0.6s ease forwards";
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe cards and elements
document
  .querySelectorAll(
    ".program-card, .facility-card, .testimonial-card, .activity-item, .stat-card",
  )
  .forEach((el) => {
    el.style.opacity = "0";
    observer.observe(el);
  });

/* ========================================
   SMOOTH SCROLL BEHAVIOR
   ======================================== */

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href");
    if (href !== "#" && document.querySelector(href)) {
      e.preventDefault();
      const target = document.querySelector(href);
      const headerHeight = document.querySelector(".header").offsetHeight;
      const targetPosition = target.offsetTop - headerHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      });
    }
  });
});

/* ========================================
   NAVIGATION ACTIVE STATE
   ======================================== */

const navLinks = document.querySelectorAll(".nav-link, .mobile-nav-link");
const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (pageYOffset >= sectionTop - 200) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href").slice(1) === current) {
      link.classList.add("active");
    }
  });
});

/* ========================================
   HEADER SHADOW ON SCROLL
   ======================================== */

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {
  if (window.scrollY > 10) {
    header.style.boxShadow = "0 10px 40px rgba(0, 0, 0, 0.15)";
  } else {
    header.style.boxShadow = "0 4px 15px rgba(0, 0, 0, 0.08)";
  }
});

/* ========================================
   COUNTER ANIMATION FOR STATISTICS
   ======================================== */

function animateCounter(el, target, duration = 2000) {
  let start = 0;
  const increment = target / (duration / 16);

  const counter = setInterval(() => {
    start += increment;
    if (start >= target) {
      el.textContent =
        target.toLocaleString() + (el.textContent.includes("+") ? "+" : "");
      clearInterval(counter);
    } else {
      el.textContent =
        Math.floor(start).toLocaleString() + (target > 100 ? "+" : "%");
    }
  }, 16);
}

const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const statNumbers = entry.target.querySelectorAll(".stat-number");
        statNumbers.forEach((stat) => {
          const text = stat.textContent;
          const numMatch = text.match(/\d+/);
          if (numMatch) {
            const num = parseInt(numMatch[0]);
            animateCounter(stat, num);
          }
        });
        statsObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 },
);

const statsSection = document.querySelector(".stats");
if (statsSection) {
  statsObserver.observe(statsSection);
}

/* ========================================
   KEYBOARD SHORTCUTS
   ======================================== */

document.addEventListener("keydown", (e) => {
  // ESC to close modal
  if (e.key === "Escape") {
    admissionModal.classList.remove("active");
    document.body.style.overflow = "auto";
  }

  // CTRL/CMD + / to focus search (future feature)
  if ((e.ctrlKey || e.metaKey) && e.key === "/") {
    e.preventDefault();
    // Add search functionality here
  }
});

/* ========================================
   PERFORMANCE OPTIMIZATION
   ======================================== */

// Lazy load images
if ("IntersectionObserver" in window) {
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;
        if (img.dataset.src) {
          img.src = img.dataset.src;
          img.removeAttribute("data-src");
        }
        imageObserver.unobserve(img);
      }
    });
  });

  document.querySelectorAll("img[data-src]").forEach((img) => {
    imageObserver.observe(img);
  });
}

/* ========================================
   UTILITY FUNCTIONS
   ======================================== */

// Get current time and display appropriate greeting
function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good Morning";
  if (hour < 18) return "Good Afternoon";
  return "Good Evening";
}

// Format date
function formatDate(date) {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

// Validate email
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/* ========================================
   ACCESSIBILITY ENHANCEMENTS
   ======================================== */

// Ensure proper focus management
document.addEventListener("keydown", (e) => {
  if (e.key === "Tab") {
    document.body.style.outline = "";
  }
});

// Add focus visible styles
const style = document.createElement("style");
style.textContent = `
    :focus-visible {
        outline: 2px solid #d4af37;
        outline-offset: 2px;
    }
    
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slideOutRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }
`;
document.head.appendChild(style);

/* ========================================
   INITIALIZATION
   ======================================== */

console.log(
  "%cWelcome to Pinnacle Academy",
  "font-size: 20px; color: #d4af37; font-weight: bold;",
);
console.log(
  "%cBuilding excellence in education",
  "font-size: 14px; color: #0f2c54;",
);
