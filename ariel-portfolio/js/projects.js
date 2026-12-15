// Keep each shortcut paired with a section in projects.html.
const shortcuts = [
  ["brand-design", "Brand Design"],
  ["echo-curtain", "Echo Curtain"],
  ["acne", "ACNE"],
  ["poster-design", "Poster Design"],
  ["zodiac", "Zodiac Photobooth"]
];

const group = document.querySelector(".project-nav");
const toggle = group.querySelector("button");
const panel = group.querySelector(".project-links");

for (const [id, title] of shortcuts) {
  const link = document.createElement("a");
  link.href = "projects.html#" + id;
  link.textContent = title;
  panel.append(link);
}

function showProjects(open) {
  panel.hidden = !open;
  toggle.setAttribute("aria-expanded", String(open));
}

// Hover opens the shortcuts without intercepting the main link.
group.querySelector("a").addEventListener("pointerenter", event => {
  if (event.pointerType === "mouse") showProjects(true);
});
group.addEventListener("pointerleave", event => {
  if (event.pointerType === "mouse" && !panel.contains(document.activeElement)) {
    showProjects(false);
  }
});
toggle.addEventListener("click", () => showProjects(panel.hidden));
group.addEventListener("focusout", event => {
  if (!group.contains(event.relatedTarget)) showProjects(false);
});
document.addEventListener("pointerdown", event => {
  if (!group.contains(event.target)) showProjects(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !panel.hidden) {
    if (panel.contains(document.activeElement)) toggle.focus();
    showProjects(false);
  }
});
panel.addEventListener("click", () => showProjects(false));
