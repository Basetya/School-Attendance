import { APP_CONFIG } from "../config.js";
import { notify } from "../utils/helper.js";

export function render() {
  return `
    <section class="space-y-6">
      <div>
        <p class="text-sm font-bold uppercase tracking-wide text-primary">Settings</p>
        <h2 class="mt-1 text-2xl font-extrabold text-slate-950">School profile and attendance rules</h2>
        <p class="mt-2 text-sm text-slate-500">Atur profil sekolah, jam kerja, toleransi keterlambatan, tema, dan logo sekolah.</p>
      </div>

      <form id="settingsForm" class="grid gap-5 xl:grid-cols-[0.9fr_1.1fr]">
        <section class="rounded-lg border border-slate-200 bg-white p-5">
          <h3 class="font-extrabold text-slate-950">School Profile</h3>
          <div class="mt-4 grid gap-4">
            <label>
              <span class="mb-2 block text-sm font-bold text-slate-700">School Name</span>
              <input class="form-input" name="schoolName" value="${APP_CONFIG.schoolName}" />
            </label>
            <label>
              <span class="mb-2 block text-sm font-bold text-slate-700">Logo Upload</span>
              <input class="form-input" type="file" accept="image/*" />
            </label>
            <label>
              <span class="mb-2 block text-sm font-bold text-slate-700">Theme</span>
              <select class="form-input">
                <option>Modern Educational Dashboard</option>
                <option>Minimal Light</option>
                <option>High Contrast</option>
              </select>
            </label>
          </div>
        </section>

        <section class="rounded-lg border border-slate-200 bg-white p-5">
          <h3 class="font-extrabold text-slate-950">Working Hours</h3>
          <div class="mt-4 grid gap-4 sm:grid-cols-2">
            <label>
              <span class="mb-2 block text-sm font-bold text-slate-700">Start</span>
              <input class="form-input" type="time" value="${APP_CONFIG.workStart}" />
            </label>
            <label>
              <span class="mb-2 block text-sm font-bold text-slate-700">End</span>
              <input class="form-input" type="time" value="${APP_CONFIG.workEnd}" />
            </label>
            <label class="sm:col-span-2">
              <span class="mb-2 block text-sm font-bold text-slate-700">Late Tolerance</span>
              <input class="form-input" type="number" value="${APP_CONFIG.lateToleranceMinutes}" />
            </label>
          </div>
          <div class="mt-5 rounded-lg bg-slate-50 p-4">
            <h4 class="text-sm font-extrabold text-slate-950">Security Requirements</h4>
            <div class="mt-3 grid gap-2 sm:grid-cols-2">
              ${["Authentication session", "Password hashing", "Input validation", "Role-based access", "CSRF protection", "SQL injection prevention"]
                .map(
                  (item) => `
                    <label class="flex items-center gap-2 text-sm font-semibold text-slate-600">
                      <input type="checkbox" checked class="h-4 w-4 rounded border-slate-300 text-primary" />
                      ${item}
                    </label>
                  `
                )
                .join("")}
            </div>
          </div>
          <button class="btn-primary mt-5" type="submit">
            <i data-lucide="save" class="h-5 w-5"></i>
            Save Settings
          </button>
        </section>
      </form>
    </section>
  `;
}

export function afterRender() {
  document.getElementById("settingsForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    notify("Settings saved", "Konfigurasi tersimpan sebagai mock setting lokal.");
  });
}
