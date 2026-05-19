import { isAuthenticated } from "./utils/auth.js";
import { sidebar, bottomNav } from "./components/sidebar.js";
import { navbar, bindNavbar } from "./components/navbar.js";

const modules = {
  dashboard: () => import("./modules/dashboard.js"),
  attendance: () => import("./modules/attendance.js"),
  users: () => import("./modules/users.js"),
  permissions: () => import("./modules/permissions.js"),
  reports: () => import("./modules/reports.js"),
  settings: () => import("./modules/settings.js")
};

function routeName() {
  return location.hash.replace("#", "") || "dashboard";
}

export async function renderRoute() {
  const app = document.getElementById("app");
  const route = routeName();

  if (route === "login") {
    const { renderLogin } = await import("./modules/login.js");
    app.innerHTML = renderLogin();
    window.lucide?.createIcons();
    return;
  }

  if (!isAuthenticated()) {
    location.hash = "login";
    return;
  }

  const loader = modules[route] || modules.dashboard;
  const module = await loader();
  const activeRoute = modules[route] ? route : "dashboard";

  app.innerHTML = `
    <div class="app-shell min-h-screen lg:pl-72">
      ${sidebar(activeRoute)}
      <div class="min-h-screen">
        ${navbar()}
        <main id="page" class="page-enter px-4 py-5 sm:px-6 lg:px-8">
          ${module.render()}
        </main>
      </div>
      ${bottomNav(activeRoute)}
    </div>
  `;

  bindNavbar();
  module.afterRender?.();
  window.lucide?.createIcons();
}

export function startRouter() {
  window.addEventListener("hashchange", renderRoute);
  renderRoute();
}
