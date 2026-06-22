// =========================================
// Fitness & Wellness Website JavaScript
// =========================================

document.addEventListener("DOMContentLoaded", function () {
  // Mobile navigation elements
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");

  // BMI calculator elements
  const bmiForm = document.getElementById("bmi-form");
  const heightInput = document.getElementById("height");
  const weightInput = document.getElementById("weight");
  const bmiResult = document.getElementById("bmi-result");

  // Newsletter form elements
  const newsletterForm = document.getElementById("newsletter-form");
  const newsletterEmail = document.getElementById("newsletter-email");
  const formMessage = document.getElementById("form-message");

  // Back to top button
  const backToTopButton = document.getElementById("back-to-top");

  // Scroll animation elements
  const revealElements = document.querySelectorAll(".reveal");

  // =========================================
  // Mobile Navigation Toggle
  // =========================================
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      navMenu.classList.toggle("active");

      const isExpanded = navMenu.classList.contains("active");
      navToggle.setAttribute("aria-expanded", isExpanded ? "true" : "false");
    });
  }

  // Close mobile menu when a navigation link is clicked
  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      if (navMenu.classList.contains("active")) {
        navMenu.classList.remove("active");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  });

  // =========================================
  // Smooth Scrolling Navigation
  // =========================================
  navLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
      const targetId = this.getAttribute("href");

      if (targetId && targetId.startsWith("#")) {
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
          event.preventDefault();

          const header = document.querySelector(".header");
          const headerHeight = header ? header.offsetHeight : 0;
          const targetPosition =
            targetSection.getBoundingClientRect().top + window.pageYOffset - headerHeight;

          window.scrollTo({
            top: targetPosition,
            behavior: "smooth"
          });
        }
      }
    });
  });

  // =========================================
  // BMI Calculator Functionality
  // =========================================
  if (bmiForm) {
    bmiForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const height = parseFloat(heightInput.value);
      const weight = parseFloat(weightInput.value);

      // Validate inputs
      if (isNaN(height) || isNaN(weight) || height <= 0 || weight <= 0) {
        bmiResult.textContent = "Please enter valid positive values for height and weight.";
        bmiResult.style.background = "#fee2e2";
        bmiResult.style.color = "#991b1b";
        return;
      }

      // Convert height from cm to meters
      const heightInMeters = height / 100;

      // Calculate BMI
      const bmi = weight / (heightInMeters * heightInMeters);
      const roundedBMI = bmi.toFixed(1);

      let category = "";

      if (bmi < 18.5) {
        category = "Underweight";
      } else if (bmi >= 18.5 && bmi < 25) {
        category = "Normal weight";
      } else if (bmi >= 25 && bmi < 30) {
        category = "Overweight";
      } else {
        category = "Obese";
      }

      bmiResult.textContent = `Your BMI is ${roundedBMI} (${category}).`;
      bmiResult.style.background = "#dcfce7";
      bmiResult.style.color = "#166534";
    });
  }

  // =========================================
  // Back-to-Top Button
  // =========================================
  function toggleBackToTopButton() {
    if (window.scrollY > 300) {
      backToTopButton.classList.add("show");
    } else {
      backToTopButton.classList.remove("show");
    }
  }

  if (backToTopButton) {
    window.addEventListener("scroll", toggleBackToTopButton);

    backToTopButton.addEventListener("click", function () {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }

  // =========================================
  // Newsletter Form Validation
  // =========================================
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const emailValue = newsletterEmail.value.trim();

      // Simple email validation pattern
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (emailValue === "") {
        formMessage.textContent = "Please enter your email address.";
        formMessage.style.color = "#fee2e2";
        newsletterEmail.focus();
        return;
      }

      if (!emailPattern.test(emailValue)) {
        formMessage.textContent = "Please enter a valid email address.";
        formMessage.style.color = "#fee2e2";
        newsletterEmail.focus();
        return;
      }

      formMessage.textContent = "Thank you for subscribing to our newsletter!";
      formMessage.style.color = "#d1fae5";
      newsletterForm.reset();
    });
  }

  // =========================================
  // Scroll Animations
  // =========================================
  function revealOnScroll() {
    const windowHeight = window.innerHeight;
    const revealPoint = 120;

    revealElements.forEach(function (element) {
      const elementTop = element.getBoundingClientRect().top;

      if (elementTop < windowHeight - revealPoint) {
        element.classList.add("active");
      }
    });
  }

  window.addEventListener("scroll", revealOnScroll);

  // Run on page load
  revealOnScroll();
  toggleBackToTopButton();
});
