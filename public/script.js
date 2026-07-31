// ---------- Typing animation for hero ----------
// Edit these two lines with your real name and role.
const NAME = "Pranav Sanas";
const ROLE = "→ Learning Full-Stack Dev";

function typeText(el, text, speed, onDone) {
  let i = 0;
  el.textContent = "";
  const interval = setInterval(() => {
    el.textContent += text.charAt(i);
    i++;
    if (i >= text.length) {
      clearInterval(interval);
      if (onDone) onDone();
    }
  }, speed);
}

window.addEventListener("DOMContentLoaded", () => {
  const nameEl = document.getElementById("typed-name");
  const roleEl = document.getElementById("typed-role");

  typeText(nameEl, NAME, 70, () => {
    typeText(roleEl, ROLE, 35);
  });

  loadProjects();
});

// ---------- Fetch and render projects from the backend/DB ----------
async function loadProjects() {
  const container = document.getElementById("projects-list");
  try {
    const res = await fetch("/api/projects");
    if (!res.ok) throw new Error("Request failed");
    const projects = await res.json();

    if (!projects.length) {
      container.innerHTML = `<p class="empty-msg">No projects yet — run "npm run seed" to add sample data.</p>`;
      return;
    }

    container.innerHTML = projects.map(renderProjectCard).join("");
  } catch (err) {
    container.innerHTML = `<p class="empty-msg">Couldn't load projects. Is the server running and connected to MongoDB?</p>`;
  }
}

function renderProjectCard(project) {
  const techTags = (project.tech || [])
    .map((t) => `<span>${escapeHTML(t)}</span>`)
    .join("");

  const linkHTML = project.link
    ? `<a href="${escapeHTML(project.link)}" target="_blank" rel="noopener">view →</a>`
    : "";

  return `
    <div class="project-card">
      <h3>${escapeHTML(project.title)}</h3>
      <p>${escapeHTML(project.description)}</p>
      <div class="project-tech">${techTags}</div>
      ${linkHTML}
    </div>
  `;
}

function escapeHTML(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

// ---------- Contact form submission ----------
const form = document.getElementById("contact-form");
const statusEl = document.getElementById("form-status");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  statusEl.textContent = "Sending…";
  statusEl.className = "form-status";

  const payload = {
    name: form.name.value.trim(),
    email: form.email.value.trim(),
    message: form.message.value.trim(),
  };

  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await res.json();

    if (!res.ok) throw new Error(data.error || "Something went wrong.");

    statusEl.textContent = "Message sent. Thanks for reaching out!";
    statusEl.className = "form-status success";
    form.reset();
  } catch (err) {
    statusEl.textContent = err.message;
    statusEl.className = "form-status error";
  }
});
