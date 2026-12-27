// Fade each part up the first time it is reached
if ("IntersectionObserver" in window) {
  const parts = document.querySelectorAll(".reveal");

  function show(part) {
    part.classList.add("seen");
    observer.unobserve(part);
  }

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) show(entry.target);
    }
    // Also show any part that a fast scroll jumped past
    for (const part of parts) {
      if (part.getBoundingClientRect().bottom < 0) show(part);
    }
  }, { rootMargin: "0px 0px -6% 0px" });

  document.documentElement.classList.add("js");
  parts.forEach((part) => observer.observe(part));
}
