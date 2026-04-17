document.addEventListener("DOMContentLoaded", function () {
  // Auto hide flash messages after 3 seconds
  const alerts = document.querySelectorAll(".alert");
  alerts.forEach(function (alert) {
    setTimeout(function () {
      alert.style.transition = "opacity 0.5s ease";
      alert.style.opacity = "0";
      setTimeout(function () {
        alert.remove();
      }, 500);
    }, 3000);
  });

  // Confirm before deleting anything
  const deleteLinks = document.querySelectorAll("a[href*='delete']");
  deleteLinks.forEach(function (link) {
    link.addEventListener("click", function (e) {
      const confirmed = confirm("Are you sure you want to delete this?");
      if (!confirmed) {
        e.preventDefault();
      }
    });
  });

  // Active nav link highlight
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll("nav a");
  navLinks.forEach(function (link) {
    if (link.getAttribute("href") === currentPath) {
      link.style.color = "#a89cff";
      link.style.borderBottom = "2px solid #6c63ff";
    }
  });

  // Character counter for bio/description textareas
  const textareas = document.querySelectorAll("textarea");
  textareas.forEach(function (textarea) {
    const counter = document.createElement("small");
    counter.style.color = "#888";
    counter.style.display = "block";
    counter.style.textAlign = "right";
    counter.style.marginTop = "-0.5rem";
    counter.style.marginBottom = "0.8rem";
    counter.textContent = "0 characters";
    textarea.parentNode.insertBefore(counter, textarea.nextSibling);

    textarea.addEventListener("input", function () {
      counter.textContent = textarea.value.length + " characters";
    });
  });

  // Input focus animation
  const inputs = document.querySelectorAll("input, textarea, select");
  inputs.forEach(function (input) {
    input.addEventListener("focus", function () {
      this.style.transform = "scale(1.01)";
      this.style.transition = "transform 0.2s ease";
    });
    input.addEventListener("blur", function () {
      this.style.transform = "scale(1)";
    });
  });
});