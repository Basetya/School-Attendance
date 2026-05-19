import { login } from "../utils/auth.js";
import { notify } from "../utils/helper.js";

export function renderLogin() {
  queueMicrotask(() => bindLogin());
  return `
    <main class="grid min-h-screen bg-slate-50 lg:grid-cols-[1.05fr_0.95fr]">
      <section class="hidden bg-primary px-10 py-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div class="flex items-center gap-3">
          <span class="grid h-12 w-12 place-items-center rounded-lg bg-white/15">
            <i data-lucide="school" class="h-7 w-7"></i>
          </span>
          <div>
            <strong class="block text-lg font-extrabold">School Attendance</strong>
            <span class="text-sm font-semibold text-blue-100">Modern educational dashboard</span>
          </div>
        </div>
        <div class="max-w-xl">
          <p class="text-sm font-bold uppercase tracking-wide text-blue-100">Attendance intelligence</p>
          <h1 class="mt-4 text-5xl font-extrabold leading-tight">Monitor teacher and staff attendance with clarity.</h1>
          <p class="mt-5 text-lg leading-8 text-blue-50">A professional control center for principals and administrators to track presence, leave requests, reports, and staff activity.</p>
        </div>
        <div class="grid grid-cols-3 gap-3">
          <div class="rounded-lg bg-white/10 p-4">
            <strong class="block text-2xl font-extrabold">GPS</strong>
            <span class="text-sm text-blue-100">Location validation</span>
          </div>
          <div class="rounded-lg bg-white/10 p-4">
            <strong class="block text-2xl font-extrabold">QR</strong>
            <span class="text-sm text-blue-100">Fast check-in</span>
          </div>
          <div class="rounded-lg bg-white/10 p-4">
            <strong class="block text-2xl font-extrabold">RBAC</strong>
            <span class="text-sm text-blue-100">Role access</span>
          </div>
        </div>
      </section>
      <section class="flex items-center justify-center px-4 py-10">
        <form id="loginForm" class="w-full max-w-md rounded-lg border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/60">
          <div class="mb-8">
            <span class="grid h-12 w-12 place-items-center rounded-lg bg-blue-50 text-primary lg:hidden">
              <i data-lucide="school" class="h-7 w-7"></i>
            </span>
            <h2 class="mt-5 text-2xl font-extrabold text-slate-950">Masuk ke Dashboard</h2>
            <p class="mt-2 text-sm leading-6 text-slate-500">Gunakan email atau NIP. Untuk demo, password bebas diisi.</p>
          </div>
          <label class="mb-4 block">
            <span class="mb-2 block text-sm font-bold text-slate-700">Email atau NIP</span>
            <input class="form-input" name="identifier" value="principal@school.test" autocomplete="username" />
          </label>
          <label class="mb-4 block">
            <span class="mb-2 block text-sm font-bold text-slate-700">Password</span>
            <input class="form-input" name="password" type="password" value="password" autocomplete="current-password" />
          </label>
          <label class="mb-6 flex items-center gap-2 text-sm font-semibold text-slate-600">
            <input name="remember" type="checkbox" class="h-4 w-4 rounded border-slate-300 text-primary" checked />
            Remember me
          </label>
          <button class="btn-primary w-full" type="submit">
            <i data-lucide="log-in" class="h-5 w-5"></i>
            Login
          </button>
        </form>
      </section>
    </main>
  `;
}

export function bindLogin() {
  document.getElementById("loginForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    try {
      login(form.get("identifier"), form.get("password"), form.get("remember") === "on");
      location.hash = "dashboard";
    } catch (error) {
      notify("Login gagal", error.message, "error");
    }
  });
}
