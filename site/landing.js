// Product page motion: the three documents sit tilted in 3D at the top and flatten and fan out as you
// scroll; the stack follows the pointer a little; sections slide in once. Nothing moves when the
// system asks for reduced motion, and every section stays visible if anything here fails.
const stage = document.getElementById("stage");
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

if (stage && !reduce && "IntersectionObserver" in window) {
  let queued = false;
  const update = () => {
    queued = false;
    const p = Math.min(1, Math.max(0, scrollY / (innerHeight * 0.6)));
    stage.style.setProperty("--p", p.toFixed(3));
  };
  addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(update); } }, { passive: true });
  update();

  stage.closest(".hero").addEventListener("pointermove", (e) => {
    stage.style.setProperty("--mx", ((e.clientX / innerWidth) * 2 - 1).toFixed(3));
    stage.style.setProperty("--my", ((e.clientY / innerHeight) * 2 - 1).toFixed(3));
  });

  const seen = new IntersectionObserver((entries) => {
    for (const entry of entries) if (entry.isIntersecting) { entry.target.classList.add("in"); seen.unobserve(entry.target); }
  }, { threshold: 0.08 });
  for (const el of document.querySelectorAll(".reveal")) seen.observe(el);
  document.documentElement.classList.add("motion");
}
