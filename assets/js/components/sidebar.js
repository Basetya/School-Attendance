import { APP_CONFIG } from "../config.js";

export function sidebar(activeRoute) {
  return `
    <aside class="fixed inset-y-0 left-0 z-30 hidden w-72 border-r border-slate-200 bg-white px-4 py-5 lg:block">
      <a href="#dashboard" class="flex items-center gap-3 px-2">
        <span class="grid h-11 w-11 place-items-center rounded-lg bg-primary text-white">
          <i data-lucide="school" class="h-6 w-6"></i>
        </span>
        <span>
          <strong class="block text-base font-extrabold text-slate-950">School Attendance</strong>
          <span class="text-xs font-semibold text-slate-500">${APP_CONFIG.schoolName}</span>
        </span>
      </a>
      <nav class="mt-8 space-y-1">
        ${APP_CONFIG.routes
          .map(
            (route) => `
              <a class="nav-link ${activeRoute === route.path ? "active" : ""}" href="#${route.path}">
                <i data-lucide="${route.icon}" class="h-5 w-5"></i>
                <span>${route.label}</span>
              </a>
            `
          )
          .join("")}
      </nav>
      <div class="absolute bottom-5 left-4 right-4 rounded-lg border border-blue-100 bg-blue-50 p-4">
        <p class="text-sm font-extrabold text-blue-900">Security Ready</p>
        <p class="mt-1 text-xs leading-5 text-blue-700">Prepared for session auth, RBAC, CSRF, validation, and hashed passwords in backend phase.</p>
      </div>
    </aside>
  `;
}

export function bottomNav(activeRoute) {
  return `
    <nav class="fixed inset-x-0 bottom-0 z-40 grid grid-cols-6 border-t border-slate-200 bg-white px-2 py-2 lg:hidden">
      ${APP_CONFIG.routes
        .map(
          (route) => `
            <a class="bottom-link ${activeRoute === route.path ? "active" : ""}" href="#${route.path}">
              <i data-lucide="${route.icon}" class="h-5 w-5"></i>
              <span>${route.label.split(" ")[0]}</span>
            </a>
          `
        )
        .join("")}
    </nav>
  `;
}
