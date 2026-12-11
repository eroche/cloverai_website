const nav = document.querySelector("[data-nav]");
const navToggle = document.querySelector("[data-nav-toggle]");
const placeholderForms = document.querySelectorAll("[data-placeholder-form]");

if (nav && navToggle) {
  const closeNav = () => {
    nav.setAttribute("data-open", "false");
    navToggle.setAttribute("aria-expanded", "false");
  };

  navToggle.addEventListener("click", () => {
    const isOpen = nav.getAttribute("data-open") === "true";
    if (isOpen) {
      closeNav();
      return;
    }

    nav.setAttribute("data-open", "true");
    navToggle.setAttribute("aria-expanded", "true");
  });

  document.addEventListener("click", (event) => {
    if (nav.getAttribute("data-open") !== "true") {
      return;
    }

    if (event.target instanceof Node && !nav.contains(event.target)) {
      closeNav();
    }
  });

  for (const link of nav.querySelectorAll("a")) {
    link.addEventListener("click", () => {
      closeNav();
    });
  }

  window.addEventListener("resize", () => {
    if (window.innerWidth > 980) {
      closeNav();
    }
  });
}

for (const form of placeholderForms) {
  const status = form.querySelector("[data-form-status]");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!status) {
      return;
    }

    status.dataset.state = "info";
    status.textContent =
      "Local placeholder only in Slice 1. Submission handling will be added in a later slice.";
  });
}
