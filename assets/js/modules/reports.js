import { api } from "../utils/api.js";
import { dataTable } from "../components/table.js";
import { notify } from "../utils/helper.js";

export function render() {
  const summary = api.summary();
  return `
    <section class="space-y-6">
      <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p class="text-sm font-bold uppercase tracking-wide text-primary">Reports</p>
          <h2 class="mt-1 text-2xl font-extrabold text-slate-950">Daily, weekly, monthly, yearly recap</h2>
          <p class="mt-2 text-sm text-slate-500">Siapkan laporan presensi untuk PDF, Excel, dan print.</p>
        </div>
        <div class="flex flex-wrap gap-2">
          <button class="exportBtn btn-secondary" data-type="PDF" type="button"><i data-lucide="file-text" class="h-5 w-5"></i>PDF</button>
          <button class="exportBtn btn-secondary" data-type="Excel" type="button"><i data-lucide="sheet" class="h-5 w-5"></i>Excel</button>
          <button class="exportBtn btn-primary" data-type="Print" type="button"><i data-lucide="printer" class="h-5 w-5"></i>Print</button>
        </div>
      </div>

      <div class="grid gap-4 md:grid-cols-4">
        ${[
          ["Daily", summary.total],
          ["Weekly", summary.total * 5],
          ["Monthly", summary.total * 22],
          ["Yearly", summary.total * 240]
        ]
          .map(
            ([label, value]) => `
              <article class="rounded-lg border border-slate-200 bg-white p-5">
                <span class="text-sm font-bold text-slate-500">${label} Records</span>
                <strong class="mt-2 block text-3xl font-extrabold text-slate-950">${value}</strong>
              </article>
            `
          )
          .join("")}
      </div>

      <section class="rounded-lg border border-slate-200 bg-white p-5">
        <div class="mb-4 h-72"><canvas id="monthlyChart"></canvas></div>
      </section>

      ${dataTable(
        [
          { key: "name", label: "Name" },
          { key: "checkIn", label: "Check In" },
          { key: "checkOut", label: "Check Out" },
          { key: "status", label: "Status" }
        ],
        api.attendance()
      )}
    </section>
  `;
}

export function afterRender() {
  document.querySelectorAll(".exportBtn").forEach((button) => {
    button.addEventListener("click", () => notify("Export prepared", `${button.dataset.type} report siap diproses pada integrasi backend.`));
  });

  const context = document.getElementById("monthlyChart");
  if (!context || !window.Chart) return;
  new Chart(context, {
    type: "bar",
    data: {
      labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
      datasets: [
        { label: "Present", data: [92, 88, 94, 90, 96, 93], backgroundColor: "#2563eb" },
        { label: "Late", data: [8, 12, 7, 10, 5, 6], backgroundColor: "#f59e0b" }
      ]
    },
    options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true } } }
  });
}
