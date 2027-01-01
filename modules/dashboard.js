// modules/dashboard.js
function formatRupiah(n) {
  return "Rp " + Number(n || 0).toLocaleString("id-ID");
}

export function getPeriodList(tagihan = []) {
  const set = new Set(tagihan.map(t => t.Periode).filter(Boolean));
  return Array.from(set).sort().reverse();
}

export function renderDashboardSummary({ tagihan = [], periode = "ALL", status = "ALL" }) {
  const select = document.getElementById("dashPeriodeFilter");
  if (select) {
    const periods = getPeriodList(tagihan);
    const current = select.value || periode;
    select.innerHTML = `<option value="ALL">Semua Periode</option>` +
      periods.map(p => `<option value="${p}" ${p === current ? "selected" : ""}>${p}</option>`).join("");
  }

  const activePeriode = select ? select.value : periode;
  const filtered = tagihan.filter(t => {
    const okPeriode = activePeriode === "ALL" || t.Periode === activePeriode;
    const okStatus = status === "ALL" || t.Status_Bayar === status;
    return okPeriode && okStatus;
  });

  const totalM3 = filtered.reduce((acc, t) => acc + Number(t.Pemakaian || 0), 0);
  const totalNominal = filtered.reduce((acc, t) => acc + Number(t.Total_Tagihan || 0), 0);
  const lunasCount = filtered.filter(t => t.Status_Bayar === "LUNAS").length;
  const belumCount = filtered.length - lunasCount;

  const kpiM3 = document.getElementById("dashTotalM3");
  const kpiNom = document.getElementById("dashTotalNominal");
  const kpiStatus = document.getElementById("dashStatusCount");
  if (kpiM3) kpiM3.textContent = `${totalM3.toLocaleString("id-ID")} m³`;
  if (kpiNom) kpiNom.textContent = formatRupiah(totalNominal);
  if (kpiStatus) kpiStatus.textContent = `${lunasCount} Lunas / ${belumCount} Belum`;

  const tbody = document.getElementById("dashRekapBody");
  if (tbody) {
    tbody.innerHTML = filtered.length
      ? filtered.map(t => `
          <tr>
            <td>${t.ID_Tagihan || "-"}</td>
            <td>${t.ID_Pelanggan || "-"}</td>
            <td>${t.Periode || "-"}</td>
            <td>${Number(t.Pemakaian || 0)} m³</td>
            <td>${formatRupiah(t.Total_Tagihan)}</td>
            <td><span class="tag ${t.Status_Bayar || ""}">${t.Status_Bayar || "-"}</span></td>
          </tr>
        `).join("")
      : `<tr><td colspan="6">Tidak ada data sesuai filter.</td></tr>`;
  }
}

export function exportDashboardCSV(tagihan = []) {
  const rows = [
    ["ID_Tagihan", "ID_Pelanggan", "Periode", "Pemakaian_m3", "Total_Tagihan", "Status_Bayar"],
    ...tagihan.map(t => [
      t.ID_Tagihan || "",
      t.ID_Pelanggan || "",
      t.Periode || "",
      Number(t.Pemakaian || 0),
      Number(t.Total_Tagihan || 0),
      t.Status_Bayar || ""
    ])
  ];

  const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `rekap-pdam-wonorejo-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}
