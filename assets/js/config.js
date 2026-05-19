export const APP_CONFIG = {
  name: "School Attendance Dashboard",
  schoolName: "SMA Nusantara",
  workStart: "07:00",
  workEnd: "15:30",
  lateToleranceMinutes: 15,
  roles: {
    admin: "Admin",
    principal: "Principal",
    teacher: "Teacher",
    staff: "Staff"
  },
  routes: [
    { path: "dashboard", label: "Dashboard", icon: "layout-dashboard" },
    { path: "attendance", label: "Attendance", icon: "calendar-check" },
    { path: "users", label: "Teachers", icon: "users" },
    { path: "permissions", label: "Permissions", icon: "clipboard-check" },
    { path: "reports", label: "Reports", icon: "bar-chart-3" },
    { path: "settings", label: "Settings", icon: "settings" }
  ]
};
