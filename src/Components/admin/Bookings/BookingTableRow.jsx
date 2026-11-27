import { Eye } from "lucide-react";
import BookingStatusBadge from "../Dashboard/BookingStatusBadge";
import BookingActions from "./BookingActions";
import { describeItems, getRentalDays } from "../../../utils/bookings";
import { formatDate, formatDateRange, formatPrice } from "../../../utils/format";

function BookingTableRow({ booking, equipmentById, busy, onAction, onOpen }) {
  const { id, client, items, startDate, endDate, total, status, createdAt } = booking;
  const days = getRentalDays(startDate, endDate);

  return (
    <tr className="border-t border-line align-top transition-colors hover:bg-page/60">
      <td className="px-4 py-3 whitespace-nowrap tabular-nums text-ink-muted">№ {id}</td>

      <td className="px-4 py-3">
        <p className="font-medium text-ink">{client}</p>
        <p className="text-xs text-ink-muted">Создан {formatDate(createdAt)}</p>
      </td>

      <td className="px-4 py-3 text-ink-muted">{describeItems(items, equipmentById)}</td>

      <td className="whitespace-nowrap px-4 py-3 text-ink-muted">
        <p>{formatDateRange(startDate, endDate)}</p>
        <p className="text-xs">{days} дн.</p>
      </td>

      <td className="whitespace-nowrap px-4 py-3 text-right tabular-nums text-ink">
        {formatPrice(total)}
      </td>

      <td className="px-4 py-3">
        <BookingStatusBadge status={status} />
      </td>

      <td className="px-4 py-3">
        <div className="flex items-start justify-end gap-2">
          <BookingActions booking={booking} busy={busy} onAction={onAction} />

          <button
            type="button"
            onClick={() => onOpen(booking)}
            title="Подробнее"
            aria-label={`Подробнее: заказ № ${id}`}
            className="rounded-md p-1.5 text-ink-muted transition-colors hover:bg-page hover:text-accent"
          >
            <Eye className="h-4 w-4" />
          </button>
        </div>
      </td>
    </tr>
  );
}

export default BookingTableRow;
