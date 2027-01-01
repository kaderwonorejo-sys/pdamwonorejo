// modules/acl.js
export const MENU_CONFIG = [
  { id: "warga", label: "Cek Tagihan", roles: ["WARGA", "PETUGAS", "BENDAHARA", "MASTER"] },
  { id: "aduan", label: "Lapor Gangguan", roles: ["WARGA", "PETUGAS", "BENDAHARA", "MASTER"] },
  { id: "dashboard", label: "Ringkasan Bulanan", roles: ["PETUGAS", "BENDAHARA", "MASTER"] },
  { id: "internal", label: "Panel Petugas / Admin", roles: ["WARGA", "PETUGAS", "BENDAHARA", "MASTER"] }
];

export function getAllowedMenus(role = "WARGA") {
  const normalized = String(role || "WARGA").toUpperCase();
  return MENU_CONFIG.filter(menu => menu.roles.includes(normalized));
}

export function applyRoleACL(role = "WARGA") {
  const normalized = String(role || "WARGA").toUpperCase();
  const isMaster = normalized === "MASTER";
  const isAdmin = ["BENDAHARA", "MASTER"].includes(normalized);

  document.querySelectorAll("[data-role]").forEach(el => {
    const allowed = el.dataset.role.split(",").map(r => r.trim().toUpperCase());
    el.classList.toggle("hidden", !allowed.includes(normalized));
  });

  const masterPanel = document.getElementById("masterPanel");
  if (masterPanel) masterPanel.classList.toggle("hidden", !isMaster);

  const adminBox = document.getElementById("adminOnlyBox");
  if (adminBox) adminBox.classList.toggle("hidden", !isAdmin);
}
