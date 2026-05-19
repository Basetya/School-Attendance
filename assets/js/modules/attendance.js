import { api } from "../utils/api.js";
import { dataTable } from "../components/table.js";
import { formatTime, notify } from "../utils/helper.js";

export function render() {
  const records = api.attendance();
  return `
    <section class="space-y-6">
      <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p class="text-sm font-bold uppercase tracking-wide text-primary">Attendance System</p>
          <h2 class="mt-1 text-2xl font-extrabold text-slate-950">Check-in dan check-out fleksibel</h2>
          <p class="mt-2 text-sm text-slate-500">Siapkan presensi berbasis GPS, selfie, QR code, WiFi, dan catatan kehadiran.</p>
        </div>
        <div class="flex gap-2">
          <button id="checkInBtn" class="btn-primary" type="button">
            <i data-lucide="map-pin-check" class="h-5 w-5"></i>
            Check-in
          </button>
          <button id="checkOutBtn" class="btn-secondary" type="button">
            <i data-lucide="log-out" class="h-5 w-5"></i>
            Check-out
          </button>
        </div>
      </div>

      <div class="grid gap-4 md:grid-cols-4">
        ${["GPS Location", "Selfie Verification", "QR Attendance", "WiFi Validation"]
          .map(
            (item, index) => `
              <article class="rounded-lg border border-slate-200 bg-white p-4">
                <span class="grid h-10 w-10 place-items-center rounded-lg ${index % 2 ? "bg-emerald-50 text-emerald-700" : "bg-blue-50 text-primary"}">
                  <i data-lucide="${["navigation", "camera", "qr-code", "wifi"][index]}" class="h-5 w-5"></i>
                </span>
                <strong class="mt-3 block text-sm text-slate-950">${item}</strong>
                <p class="mt-1 text-xs leading-5 text-slate-500">Ready for backend validation.</p>
              </article>
            `
          )
          .join("")}
      </div>

      <section>
        <h3 class="mb-3 font-extrabold text-slate-950">Today Attendance</h3>
        ${dataTable(
          [
            { key: "name", label: "Name" },
            { key: "checkIn", label: "Check In" },
            { key: "checkOut", label: "Check Out" },
            { key: "location", label: "Location" },
            { key: "method", label: "Method" },
            { key: "status", label: "Status" }
          ],
          records
        )}
      </section>
    </section>
  `;
}

export function afterRender() {
  document.getElementById("checkInBtn")?.addEventListener("click", () => {
    api.updateAttendance(1, {
      checkIn: formatTime(),
      location: "Area Sekolah",
      method: "GPS + Selfie",
      status: "Present"
    });
    notify("Check-in berhasil", "Presensi masuk telah dicatat.");
    setTimeout(() => location.reload(), 700);
  });

  document.getElementById("checkOutBtn")?.addEventListener("click", () => {
    api.updateAttendance(1, { checkOut: formatTime() });
    notify("Check-out berhasil", "Presensi pulang telah dicatat.");
    setTimeout(() => location.reload(), 700);
  });
}
