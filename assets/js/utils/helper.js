export function formatDate(date = new Date()) {
  return new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric"
  }).format(new Date(date));
}

export function formatTime(date = new Date()) {
  return new Intl.DateTimeFormat("id-ID", {
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date(date));
}

export function initials(name) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function statusClass(status) {
  const map = {
    Present: "bg-emerald-50 text-emerald-700",
    Late: "bg-amber-50 text-amber-700",
    Permission: "bg-sky-50 text-sky-700",
    Absent: "bg-rose-50 text-rose-700",
    Approved: "bg-emerald-50 text-emerald-700",
    Pending: "bg-amber-50 text-amber-700",
    Rejected: "bg-rose-50 text-rose-700",
    Active: "bg-emerald-50 text-emerald-700",
    Inactive: "bg-slate-100 text-slate-600"
  };
  return map[status] || "bg-slate-100 text-slate-700";
}

export function notify(title, text, icon = "success") {
  if (window.Swal) {
    return Swal.fire({ title, text, icon, confirmButtonColor: "#2563eb" });
  }
  alert(`${title}\n${text}`);
}
