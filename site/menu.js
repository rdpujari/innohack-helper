// Phone and tablet menu on the product page. Up to 1080px wide the section links are hidden in the bar
// (home.css); the ☰ button opens the same links and the language switch in a panel under the bar.
// A tap on a link, Escape, or a wider window closes it. Without JS the button stays hidden.
const button = document.querySelector(".menu-btn");
const menu = document.getElementById("menu");

if (button && menu) {
  const setOpen = (open) => {
    menu.hidden = !open;
    button.setAttribute("aria-expanded", String(open));
  };
  button.hidden = false;
  button.addEventListener("click", () => setOpen(menu.hidden));
  menu.addEventListener("click", (event) => { if (event.target.closest("a")) setOpen(false); });
  addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !menu.hidden) { setOpen(false); button.focus(); }
  });
  matchMedia("(min-width: 1081px)").addEventListener("change", (wide) => { if (wide.matches) setOpen(false); });
}
