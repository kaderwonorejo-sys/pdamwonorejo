// modules/layout.js
import { getAllowedMenus } from "./acl.js";

export function renderHeader({ title, subtitle }) {
  const header = document.getElementById("appHeader");
  if (!header) return;
  header.innerHTML = `
    <div class="header-inner">
      <div class="brand">
        <h1>${title}</h1>
        <small>${subtitle}</small>
      </div>
      <div class="status-lamp" id="syncStatus" role="status" aria-label="Status koneksi" title="Tidak terhubung">
        <span class="dot"></span>
      </div>
    </div>
  `;
}

export function setConnectionLamp(connected) {
  const el = document.getElementById("syncStatus");
  if (!el) return;
  el.classList.toggle("connected", Boolean(connected));
  el.title = connected ? "Terhubung" : "Tidak terhubung";
  el.setAttribute("aria-label", connected ? "Terhubung" : "Tidak terhubung");
}

export function renderBanner(tarif = {}) {
  const banner = document.getElementById("announcementBanner");
  const text = document.getElementById("announcementText");
  if (!banner || !text) return;

  const active = String(tarif.Banner_Aktif || "YA").toUpperCase() === "YA";
  banner.classList.toggle("hidden", !active);
  text.textContent = tarif.Teks_Pengumuman || "Selamat datang di Portal PDAM Desa Wonorejo.";
}

export function renderTabs(activeTab, role, onSwitch) {
  const nav = document.getElementById("appTabs");
  if (!nav) return;

  const menus = getAllowedMenus(role);
  nav.innerHTML = menus.map(m => `
    <button class="tab-btn ${m.id === activeTab ? "active" : ""}" data-tab="${m.id}">
      ${m.label}
      ${m.id === "internal" ? `<span class="badge hidden" id="navAlertBadge">0</span>` : ""}
    </button>
  `).join("");

  nav.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => onSwitch(btn.dataset.tab));
  });
}
