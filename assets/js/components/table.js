import { statusClass } from "../utils/helper.js";

export function dataTable(columns, rows) {
  return `
    <div class="table-wrap">
      <table class="min-w-full text-left text-sm">
        <thead class="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
          <tr>
            ${columns.map((column) => `<th class="px-4 py-3 font-extrabold">${column.label}</th>`).join("")}
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-100">
          ${rows
            .map(
              (row) => `
                <tr class="hover:bg-slate-50">
                  ${columns
                    .map((column) => {
                      const value = row[column.key] ?? "-";
                      if (column.key === "status") {
                        return `<td class="px-4 py-3"><span class="status-pill ${statusClass(value)}">${value}</span></td>`;
                      }
                      return `<td class="px-4 py-3 text-slate-700">${value}</td>`;
                    })
                    .join("")}
                </tr>
              `
            )
            .join("")}
        </tbody>
      </table>
    </div>
  `;
}
