import { api } from "../utils/api.js";
import { metricCard } from "../components/cards.js";
import { dataTable } from "../components/table.js";

export function render() {
  const summary = api.summary();
  const attendance = api.attendance();
  const notCheckedIn = attendance.filter((item) => item.checkIn === "-");

  return `
    <section class="space-y-6">
      <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p class="text-sm font-bold uppercase tracking-wide text-primary">Principal Dashboard</p>
          <h2 class="mt-1 text-2xl font-extrabold text-slate-950">Ringkasan kehadiran hari ini</h2>
          <p class="mt-2 text-sm text-slate-500">Pantau presensi guru dan staf secara cepat dari satu tampilan.</p>
        </div>
        <a href="#reports" class="btn-secondary">
          <i data-lucide="download" class="h-5 w-5"></i>
          Export Report
        </a>
      </div>

      <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        ${metricCard({ label: "Present", value: summary.present, icon: "user-check", tone: "green", caption: "Guru dan staf hadir tepat waktu" })}
        ${metricCard({ label: "Late", value: summary.late, icon: "clock-alert", tone: "amber", caption: "Melewati toleransi keterlambatan" })}
        ${metricCard({ label: "Permission", value: summary.permission, icon: "clipboard-check", tone: "sky", caption: "Izin atau tugas resmi" })}
        ${metricCard({ label: "Absent", value: summary.absent, icon: "user-x", tone: "rose", caption: "Belum ada presensi tercatat" })}
      </div>

      <div class="grid gap-5 xl:grid-cols-[1.15fr_0.85fr]">
        <section class="rounded-lg border border-slate-200 bg-white p-5">
          <div class="mb-4 flex items-center justify-between">
            <h3 class="font-extrabold text-slate-950">Attendance Chart</h3>
            <span class="text-xs font-bold text-slate-500">Daily distribution</span>
          </div>
          <div class="h-72"><canvas id="attendanceChart"></canvas></div>
        </section>
        <section class="rounded-lg border border-slate-200 bg-white p-5">
          <h3 class="font-extrabold text-slate-950">Teachers not yet checked in</h3>
          <div class="mt-4 space-y-3">
            ${notCheckedIn
              .map(
                (item) => `
                  <div class="flex items-center justify-between rounded-lg border border-slate-100 p-3">
                    <div>
                      <strong class="block text-sm text-slate-950">${item.name}</strong>
                      <span class="text-xs font-semibold text-slate-500">${item.status}</span>
                    </div>
                    <span class="status-pill bg-slate-100 text-slate-600">No check-in</span>
                  </div>
                `
              )
              .join("")}
          </div>
        </section>
      </div>

      <section>
        <div class="mb-3 flex items-center justify-between">
          <h3 class="font-extrabold text-slate-950">Live Attendance</h3>
          <a href="#attendance" class="text-sm font-extrabold text-primary">View all</a>
        </div>
        ${dataTable(
          [
            { key: "name", label: "Name" },
            { key: "checkIn", label: "Check In" },
            { key: "checkOut", label: "Check Out" },
            { key: "method", label: "Method" },
            { key: "status", label: "Status" }
          ],
          attendance
        )}
      </section>
    </section>
  `;
}

export function afterRender() {
  const summary = api.summary();
  const context = document.getElementById("attendanceChart");
  if (!context || !window.Chart) return;

  new Chart(context, {
    type: "doughnut",
    data: {
      labels: ["Present", "Late", "Permission", "Absent"],
      datasets: [
        {
          data: [summary.present, summary.late, summary.permission, summary.absent],
          backgroundColor: ["#10b981", "#f59e0b", "#38bdf8", "#f43f5e"],
          borderWidth: 0
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: "bottom", labels: { boxWidth: 12, usePointStyle: true } }
      }
    }
  });
}
