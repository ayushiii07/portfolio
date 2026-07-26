/**
 * AYUSHI PORTFOLIO - MAIN INTERACTIVITY MODULE
 * Clean Vanilla JS implementation
 */
document.addEventListener("DOMContentLoaded", () => {
  // ------------------------------------------------------------------------
  // 1. Preloader
  // ------------------------------------------------------------------------
  const preloader = document.getElementById("preloader");
  window.addEventListener("load", () => {
    setTimeout(() => {
      if (preloader) preloader.classList.add("hidden");
    }, 400);
  });

  // Fallback preloader hide if load fired already
  setTimeout(() => {
    if (preloader && !preloader.classList.contains("hidden")) {
      preloader.classList.add("hidden");
    }
  }, 1500);

  // ------------------------------------------------------------------------
  // 2. Sticky Navbar & Active Section Highlighting
  // ------------------------------------------------------------------------
  const navbar = document.getElementById("navbar");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("section[id]");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }

    // Scroll-to-top button visibility
    const scrollTopBtn = document.getElementById("scrollTopBtn");
    if (scrollTopBtn) {
      if (window.scrollY > 400) {
        scrollTopBtn.classList.add("visible");
      } else {
        scrollTopBtn.classList.remove("visible");
      }
    }
  });

  // Active Nav Link Observer
  const navObserverOptions = {
    threshold: 0.3,
  };

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        navLinks.forEach((link) => {
          if (link.getAttribute("href") === `#${id}`) {
            link.classList.add("active");
          } else {
            link.classList.remove("active");
          }
        });
      }
    });
  }, navObserverOptions);

  sections.forEach((section) => navObserver.observe(section));

  // Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const navLinksContainer = document.getElementById("navLinks");

  if (mobileMenuBtn && navLinksContainer) {
    mobileMenuBtn.addEventListener("click", () => {
      navLinksContainer.classList.toggle("mobile-open");
      const icon = mobileMenuBtn.querySelector("i");
      if (icon) {
        if (navLinksContainer.classList.contains("mobile-open")) {
          icon.className = "fa-solid fa-xmark";
        } else {
          icon.className = "fa-solid fa-bars";
        }
      }
    });

    // Close menu when clicking a link
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navLinksContainer.classList.remove("mobile-open");
        const icon = mobileMenuBtn.querySelector("i");
        if (icon) icon.className = "fa-solid fa-bars";
      });
    });
  }

  // ------------------------------------------------------------------------
  // 3. Typewriter Effect
  // ------------------------------------------------------------------------
  const typingElement = document.getElementById("typing-text");
  if (typingElement) {
    const roles = [
      "Frontend Web Developer",
      "Performance Optimizer",
      "Responsive Web Specialist",
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typeSpeed = 90;
    const deleteSpeed = 50;
    const pauseDelay = 1800;

    function type() {
      const currentRole = roles[roleIndex];

      if (isDeleting) {
        typingElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
      } else {
        typingElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
      }

      let timeout = isDeleting ? deleteSpeed : typeSpeed;

      if (!isDeleting && charIndex === currentRole.length) {
        timeout = pauseDelay;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        timeout = 400;
      }

      setTimeout(type, timeout);
    }

    type();
  }

  // ------------------------------------------------------------------------
  // 4. Scroll Reveal Animations & Progress Bars & Counters
  // ------------------------------------------------------------------------
  const revealElements = document.querySelectorAll(".reveal-fade-up");
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");

          // Trigger skill progress bars if inside skill card
          const progressFill = entry.target.querySelector(
            ".skill-progress-fill",
          );
          if (progressFill && progressFill.dataset.width) {
            progressFill.style.width = progressFill.dataset.width;
          }

          // Trigger stats counters if inside stat card
          const statNumber = entry.target.querySelector(".stat-number");
          if (statNumber && !statNumber.classList.contains("counted")) {
            animateCounter(statNumber);
          }

          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 },
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  function animateCounter(el) {
    el.classList.add("counted");
    const target = parseInt(el.dataset.target, 10);
    const suffix = el.dataset.suffix || "";
    let count = 0;
    const duration = 1600;
    const stepTime = 20;
    const steps = duration / stepTime;
    const increment = target / steps;

    const timer = setInterval(() => {
      count += increment;
      if (count >= target) {
        el.textContent = `${target}${suffix}`;
        clearInterval(timer);
      } else {
        el.textContent = `${Math.floor(count)}${suffix}`;
      }
    }, stepTime);
  }

  // ------------------------------------------------------------------------
  // 5. FAQ Accordion
  // ------------------------------------------------------------------------
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const questionBtn = item.querySelector(".faq-question");
    if (questionBtn) {
      questionBtn.addEventListener("click", () => {
        const isActive = item.classList.contains("active");

        // Close all other FAQ items
        faqItems.forEach((otherItem) => {
          if (otherItem !== item) {
            otherItem.classList.remove("active");
          }
        });

        // Toggle clicked item
        if (!isActive) {
          item.classList.add("active");
        } else {
          item.classList.remove("active");
        }
      });
    }
  });

  // ------------------------------------------------------------------------
  // 6. Contact Form & EmailJS Integration Readiness
  // ------------------------------------------------------------------------
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const nameInput = document.getElementById("user_name");
      const emailInput = document.getElementById("user_email");
      const messageInput = document.getElementById("user_message");
      const submitBtn = contactForm.querySelector('button[type="submit"]');

      if (
        !nameInput.value.trim() ||
        !emailInput.value.trim() ||
        !messageInput.value.trim()
      ) {
        showToast("Please fill in all required fields.", "error");
        return;
      }

      // UI Sending State
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML =
        '<i class="fa-solid fa-spinner fa-spin"></i> Sending Message...';
      submitBtn.disabled = true;

      // Simulate sending delay (If EmailJS script loaded, real email logic will run)
      setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        contactForm.reset();
        showToast(
          "Thank you! Your message has been sent successfully.",
          "success",
        );
      }, 1200);
    });
  }

  // Toast Notification System
  function showToast(message, type = "success") {
    let container = document.getElementById("toastContainer");
    if (!container) {
      container = document.createElement("div");
      container.id = "toastContainer";
      container.className = "toast-container";
      document.body.appendChild(container);
    }

    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    const iconClass =
      type === "success" ? "fa-circle-check" : "fa-circle-exclamation";
    toast.innerHTML = `<i class="fa-solid ${iconClass}"></i> <span>${message}</span>`;

    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateX(100%)";
      setTimeout(() => toast.remove(), 400);
    }, 4000);
  }

  // ------------------------------------------------------------------------
  // 7. Scroll-to-Top Button
  // ------------------------------------------------------------------------
  const scrollTopBtn = document.getElementById("scrollTopBtn");
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    });
  }
});
function sendMail() {
  let params = {
    name: document.getElementById("user_name").value,
    email: document.getElementById("user_email").value,
    phone: document.getElementById("user_phone").value,
    message: document.getElementById("user_message").value,
  };
  emailjs
    .send("service_q7hdnls", "template_ig0z1sq", params)
    .then(function () {
      alert("Email Sent!");
    })
    .catch(function (error) {
      console.log(error);
    });
}
contactForm.addEventListener("submit", function (e) {
  e.preventDefault();

  sendMail();
});
