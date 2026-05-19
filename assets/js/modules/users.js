import { api } from "../utils/api.js";
import { dataTable } from "../components/table.js";
import { openModal } from "../components/modal.js";
import { notify } from "../utils/helper.js";

export function render() {
  return `
    <section class="space-y-6">
      <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p class="text-sm font-bold uppercase tracking-wide text-primary">Employee Management</p>
          <h2 class="mt-1 text-2xl font-extrabold text-slate-950">Teacher and staff data</h2>
          <p class="mt-2 text-sm text-slate-500">Kelola data guru, staf, jabatan, status aktif, dan profil pegawai.</p>
        </div>
        <button id="addUserBtn" class="btn-primary" type="button">
          <i data-lucide="user-plus" class="h-5 w-5"></i>
          Add Employee
        </button>
      </div>
      ${dataTable(
        [
          { key: "name", label: "Name" },
          { key: "nip", label: "NIP" },
          { key: "role", label: "Role" },
          { key: "position", label: "Position" },
          { key: "email", label: "Email" },
          { key: "status", label: "Status" }
        ],
        api.users()
      )}
    </section>
  `;
}

export function afterRender() {
  document.getElementById("addUserBtn")?.addEventListener("click", () => {
    openModal({
      title: "Add Employee",
      confirmText: "Save Employee",
      body: `
        <div class="grid gap-3">
          <input class="form-input" name="name" placeholder="Full name" />
          <input class="form-input" name="nip" placeholder="NIP" />
          <select class="form-input" name="role">
            <option>Teacher</option>
            <option>Staff</option>
            <option>Admin</option>
            <option>Principal</option>
          </select>
          <input class="form-input" name="position" placeholder="Position" />
          <input class="form-input" name="email" placeholder="Email" />
        </div>
      `,
      onConfirm: (modal) => {
        const fields = [...modal.querySelectorAll("input, select, textarea")];
        const data = Object.fromEntries(fields.map((field) => [field.name, field.value]));
        api.addUser(data);
        notify("Data tersimpan", "Pegawai baru berhasil ditambahkan.");
        setTimeout(() => location.reload(), 700);
      }
    });
  });
}
