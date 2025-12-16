// Lost / Found buttons
document.querySelectorAll(".toggle").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".toggle").forEach(b =>
      b.setAttribute("aria-pressed", "false")
    );
    btn.setAttribute("aria-pressed", "true");
  });
});

// Categories
document.querySelectorAll(".category").forEach(cat => {
  cat.addEventListener("click", () => {
    document.querySelectorAll(".category").forEach(c =>
      c.setAttribute("aria-pressed", "false")
    );
    cat.setAttribute("aria-pressed", "true");
  });
});
