export function metricCard({ label, value, icon, tone = "blue", caption }) {
  const tones = {
    blue: "bg-blue-50 text-blue-700",
    sky: "bg-sky-50 text-sky-700",
    green: "bg-emerald-50 text-emerald-700",
    amber: "bg-amber-50 text-amber-700",
    rose: "bg-rose-50 text-rose-700"
  };

  return `
    <article class="metric-card p-5">
      <div class="flex items-start justify-between gap-4">
        <div>
          <p class="text-sm font-semibold text-slate-500">${label}</p>
          <strong class="mt-2 block text-3xl font-extrabold text-slate-950">${value}</strong>
        </div>
        <span class="grid h-11 w-11 place-items-center rounded-lg ${tones[tone] || tones.blue}">
          <i data-lucide="${icon}" class="h-5 w-5"></i>
        </span>
      </div>
      ${caption ? `<p class="mt-4 text-sm text-slate-500">${caption}</p>` : ""}
    </article>
  `;
}
