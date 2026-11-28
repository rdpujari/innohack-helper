// Product page motion: the invoice on the desk tilts a little with the pointer, and sections rise in
// once. Nothing moves when the system asks for reduced motion, and every section stays visible if
// anything here fails.
const desk = document.getElementById("desk");
const sheet = document.getElementById("sheet");
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reduce && "IntersectionObserver" in window) {
  if (desk && sheet) {
    desk.closest(".hero")?.addEventListener("pointermove", (e) => {
      sheet.style.setProperty("--mx", ((e.clientX / innerWidth) * 2 - 1).toFixed(3));
      sheet.style.setProperty("--my", ((e.clientY / innerHeight) * 2 - 1).toFixed(3));
    });
  }

  const seen = new IntersectionObserver((entries) => {
    for (const entry of entries) if (entry.isIntersecting) { entry.target.classList.add("in"); seen.unobserve(entry.target); }
  }, { threshold: 0.08 });
  for (const el of document.querySelectorAll(".reveal")) seen.observe(el);
  document.documentElement.classList.add("motion");
}
