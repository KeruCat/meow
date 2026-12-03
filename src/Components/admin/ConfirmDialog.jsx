import Modal from "./Modal";

function ConfirmDialog({
  title,
  message,
  confirmLabel = "Удалить",
  busyLabel = "Удаляем…",
  cancelLabel,
  busy = false,
  error = "",
  onConfirm,
  onCancel
}) {
  return (
    <Modal title={title} onClose={onCancel}>
      <p className="text-sm leading-relaxed text-ink-muted">{message}</p>

      {error && (
        <p role="alert" className="mt-3 text-sm text-red-400">
          {error}
        </p>
      )}

      <div className="mt-6 flex justify-end gap-2">
        <button
          type="button"
          onClick={onCancel}
          disabled={busy}
          className="rounded-lg border border-line px-4 py-2 text-sm text-ink transition-colors hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-50"
        >
          {cancelLabel ?? (onConfirm ? "Отмена" : "Понятно")}
        </button>

        {onConfirm && (
          <button
            type="button"
            onClick={onConfirm}
            disabled={busy}
            className="rounded-lg bg-red-500 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-red-400 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {busy ? busyLabel : confirmLabel}
          </button>
        )}
      </div>
    </Modal>
  );
}

export default ConfirmDialog;