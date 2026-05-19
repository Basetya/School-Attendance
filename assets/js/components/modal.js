export function openModal({ title, body, confirmText = "Save", onConfirm }) {
  const wrapper = document.createElement("div");
  wrapper.className = "fixed inset-0 z-50 grid place-items-center bg-slate-950/40 p-4";
  wrapper.innerHTML = `
    <section class="w-full max-w-lg rounded-lg bg-white p-5 shadow-2xl">
      <div class="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <h2 class="text-lg font-extrabold text-slate-950">${title}</h2>
        <button class="btn-close grid h-9 w-9 place-items-center rounded-lg hover:bg-slate-100" type="button" aria-label="Close">
          <i data-lucide="x" class="h-5 w-5"></i>
        </button>
      </div>
      <div class="modal-body py-4">${body}</div>
      <div class="flex justify-end gap-2 border-t border-slate-100 pt-4">
        <button class="btn-cancel btn-secondary" type="button">Cancel</button>
        <button class="btn-confirm btn-primary" type="button">${confirmText}</button>
      </div>
    </section>
  `;

  document.body.appendChild(wrapper);
  window.lucide?.createIcons();

  const close = () => wrapper.remove();
  wrapper.querySelector(".btn-close").addEventListener("click", close);
  wrapper.querySelector(".btn-cancel").addEventListener("click", close);
  wrapper.querySelector(".btn-confirm").addEventListener("click", () => {
    onConfirm?.(wrapper);
    close();
  });
}
