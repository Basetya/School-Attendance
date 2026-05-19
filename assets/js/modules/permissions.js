import { api } from "../utils/api.js";
import { dataTable } from "../components/table.js";
import { openModal } from "../components/modal.js";
import { notify } from "../utils/helper.js";

export function render() {
  return `
    <section class="space-y-6">
      <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p class="text-sm font-bold uppercase tracking-wide text-primary">Leave and Permission</p>
          <h2 class="mt-1 text-2xl font-extrabold text-slate-950">Approval workflow</h2>
          <p class="mt-2 text-sm text-slate-500">Kelola izin, sakit, dinas luar, cuti tahunan, dan dokumen pendukung.</p>
        </div>
        <button id="requestPermissionBtn" class="btn-primary" type="button">
          <i data-lucide="file-plus-2" class="h-5 w-5"></i>
          New Request
        </button>
      </div>
      <div class="grid gap-4 md:grid-cols-4">
        ${["Permission Request", "Sick Leave", "Official Duty", "Annual Leave"]
          .map(
            (item, index) => `
              <article class="rounded-lg border border-slate-200 bg-white p-4">
                <i data-lucide="${["file-check", "heart-pulse", "briefcase-business", "calendar-days"][index]}" class="h-6 w-6 text-primary"></i>
                <strong class="mt-3 block text-sm text-slate-950">${item}</strong>
              </article>
            `
          )
          .join("")}
      </div>
      ${dataTable(
        [
          { key: "name", label: "Name" },
          { key: "type", label: "Type" },
          { key: "description", label: "Description" },
          { key: "attachment", label: "Attachment" },
          { key: "status", label: "Status" }
        ],
        api.permissions()
      )}
    </section>
  `;
}

export function afterRender() {
  document.getElementById("requestPermissionBtn")?.addEventListener("click", () => {
    openModal({
      title: "New Permission Request",
      confirmText: "Submit Request",
      body: `
        <div class="grid gap-3">
          <input class="form-input" name="name" value="Rina Prameswari" />
          <select class="form-input" name="type">
            <option>Permission Request</option>
            <option>Sick Leave</option>
            <option>Official Duty</option>
            <option>Annual Leave</option>
          </select>
          <textarea class="form-input min-h-28" name="description" placeholder="Description"></textarea>
          <input class="form-input" name="attachment" placeholder="Attachment filename" />
        </div>
      `,
      onConfirm: (modal) => {
        const fields = [...modal.querySelectorAll("input, select, textarea")];
        const data = Object.fromEntries(fields.map((field) => [field.name, field.value]));
        api.addPermission({ userId: 1, ...data });
        notify("Request terkirim", "Pengajuan izin menunggu persetujuan.");
        setTimeout(() => location.reload(), 700);
      }
    });
  });
}
