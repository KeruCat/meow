import { Check, PackageCheck, Undo2, X } from "lucide-react";
import { STATUS_ACTIONS } from "../../../data/bookingStatuses";

const ICONS = {
  confirmed: Check,
  issued: PackageCheck,
  returned: Undo2,
  cancelled: X,
};
//кнопки к статусам
function BookingActions({ booking, busy = false, onAction }) {
  const actions = STATUS_ACTIONS[booking.status] ?? [];

  if (actions.length === 0) {
    return <span className="text-xs text-ink-muted">Нет действий</span>;
  }

  return (
    <div className="flex flex-wrap justify-end gap-2">
      {actions.map(({ status, label, danger }) => {
        const Icon = ICONS[status];

        return (
          <button
            key={status}
            type="button"
            disabled={busy}
            onClick={() => onAction(booking, status)}
            aria-label={`${label}: заказ № ${booking.id}`}
            className={`flex items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
              danger
                ? "border-line text-ink-muted hover:border-red-400 hover:text-red-400"
                : "border-accent/60 text-accent hover:bg-accent hover:text-page"
            }`}
          >
            <Icon className="h-3.5 w-3.5" />
            {label}
          </button>
        );
      })}
    </div>
  );
}

export default BookingActions;
