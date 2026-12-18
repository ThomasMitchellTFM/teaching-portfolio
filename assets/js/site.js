const button = document.querySelector(".menu-button");
const nav = document.querySelector("#navigation");
const mobile = matchMedia("(max-width: 900px)");
const menus = [...nav.querySelectorAll("details")];
function closeGroups(except) {
  for (const menu of menus) if (menu !== except) menu.open = false;
}
function setMenu(open) {
  button.hidden = !mobile.matches;
  button.setAttribute("aria-expanded", String(open));
  nav.hidden = mobile.matches && !open;
  if (!open) closeGroups();
}
button.addEventListener("click", () => setMenu(nav.hidden));
mobile.addEventListener("change", () => setMenu(false));
setMenu(false);
for (const menu of menus) {
  menu.addEventListener("toggle", () => {
    if (menu.open) closeGroups(menu);
  });
}
function dismiss(event) {
  if (!nav.contains(event.target) && !button.contains(event.target)) setMenu(false);
  else closeGroups(event.target.closest("details"));
}
document.addEventListener("click", dismiss);
document.addEventListener("focusin", dismiss);
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  const current = menus.find((menu) => menu.open);
  if (current) {
    current.open = false;
    current.querySelector("summary").focus();
  } else if (mobile.matches && !nav.hidden) {
    setMenu(false);
    button.focus();
  }
});
