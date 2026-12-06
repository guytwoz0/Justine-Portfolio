
/* =========================================
   JUSTINE B. BRIGOLI — INTERACTIVE EFFECTS
========================================= */

// CUSTOM GLOWING CURSOR
const cursor = document.querySelector(".cursor-glow");

if (cursor && window.matchMedia("(pointer: fine)").matches) {
  document.addEventListener("mousemove", (event) => {
    cursor.style.left = event.clientX + "px";
    cursor.style.top = event.clientY + "px";
  });

  const interactiveElements = document.querySelectorAll(
    "a, button, .goal-card, .detail-card, .training-card, .interest-card, .project-card"
  );

  interactiveElements.forEach((element) => {
    element.addEventListener("mouseenter", () => {
      cursor.classList.add("hover");
    });

    element.addEventListener("mouseleave", () => {
      cursor.classList.remove("hover");
    });
  });
}


// SMALL SPARK EFFECT
const sparkContainer = document.getElementById("sparkContainer");

let lastSparkTime = 0;

document.addEventListener("mousemove", (event) => {
  const now = Date.now();

  // Prevent too many particles
  if (now - lastSparkTime < 65) return;

  lastSparkTime = now;

  if (!sparkContainer || window.innerWidth <= 850) return;

  const spark = document.createElement("span");
  spark.className = "spark";

  spark.style.left = event.clientX + "px";
  spark.style.top = event.clientY + "px";

  const randomX = (Math.random() - 0.5) * 45;
  const randomY = (Math.random() - 0.5) * 45;

  spark.style.setProperty("--spark-x", randomX + "px");
  spark.style.setProperty("--spark-y", randomY + "px");

  sparkContainer.appendChild(spark);

  setTimeout(() => {
    spark.remove();
  }, 650);
});


// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
const navLinks = document.querySelectorAll(".nav-link");

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    nav.classList.toggle("open");
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
    });
  });
}


// ACTIVE NAVIGATION LINK
const sections = document.querySelectorAll("main section[id]");

const activeSectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const currentId = entry.target.getAttribute("id");

      navLinks.forEach((link) => {
        link.classList.toggle(
          "active",
          link.getAttribute("href") === "#" + currentId
        );
      });
    }
  });
}, {
  threshold: 0.25
});

sections.forEach((section) => {
  activeSectionObserver.observe(section);
});


// SCROLL REVEAL ANIMATION
const revealElements = document.querySelectorAll(
  ".section-heading, .about-main, .detail-card, .education-item, " +
  ".goal-card, .skills-panel, .leadership-row, .training-card, " +
  ".project-card, .certificate-group, .achievement-highlight, .interest-card"
);

revealElements.forEach((element) => {
  element.classList.add("reveal");
});

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

revealElements.forEach((element) => {
  revealObserver.observe(element);
});


// AUTOMATIC FOOTER YEAR
const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


// PROFILE PHOTO ERROR CHECK
const profileImage = document.getElementById("profileImage");

if (profileImage) {
  profileImage.addEventListener("error", () => {
    console.warn(
      "Profile photo not found. Check that justine.jpg is in the same folder as index.html."
    );
  });
}
