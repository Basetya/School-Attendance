import { currentUser, logout } from "../utils/auth.js";
import { formatDate, initials } from "../utils/helper.js";

export function navbar() {
  const user = currentUser();
  return `
    <header class="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div class="flex min-h-16 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div>
          <p class="text-xs font-bold uppercase tracking-wide text-slate-500">${formatDate()}</p>
          <h1 class="text-base font-extrabold text-slate-950 sm:text-xl">Attendance Control Center</h1>
        </div>
        <div class="flex items-center gap-2 sm:gap-3">
          <button class="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 bg-white text-slate-600" aria-label="Notifications">
            <i data-lucide="bell" class="h-5 w-5"></i>
          </button>
          <div class="hidden items-center gap-3 rounded-lg border border-slate-200 bg-white px-3 py-2 sm:flex">
            <span class="grid h-9 w-9 place-items-center rounded-lg bg-emerald-50 text-sm font-extrabold text-emerald-700">${initials(user?.name || "Admin")}</span>
            <span>
              <strong class="block text-sm font-extrabold text-slate-950">${user?.name || "Admin"}</strong>
              <span class="block text-xs font-semibold text-slate-500">${user?.role || "Principal"}</span>
            </span>
          </div>
          <button id="logoutBtn" class="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 bg-white text-slate-600" aria-label="Logout">
            <i data-lucide="log-out" class="h-5 w-5"></i>
          </button>
        </div>
      </div>
    </header>
  `;
}

export function bindNavbar() {
  document.getElementById("logoutBtn")?.addEventListener("click", () => {
    logout();
    location.hash = "login";
  });
}
