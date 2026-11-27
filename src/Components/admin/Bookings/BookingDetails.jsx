import BookingStatusBadge from "../Dashboard/BookingStatusBadge";
import { getRentalDays } from "../../../utils/bookings";
import { formatDate, formatDateRange, formatPrice } from "../../../utils/format";

function BookingDetails({ booking, equipmentById }) {
  const days = getRentalDays(booking.startDate, booking.endDate);

  return (
    <div className="space-y-4 text-sm">
      <div className="flex items-center justify-between gap-3">
        <p className="font-medium text-ink">{booking.client}</p>
        <BookingStatusBadge status={booking.status} />
      </div>

      <dl className="grid grid-cols-2 gap-3 text-ink-muted">
        <div>
          <dt className="text-xs uppercase tracking-wider">Период</dt>
          <dd className="mt-1 text-ink">
            {formatDateRange(booking.startDate, booking.endDate)} ({days} дн.)
          </dd>
        </div>

        <div>
          <dt className="text-xs uppercase tracking-wider">Создан</dt>
          <dd className="mt-1 text-ink">{formatDate(booking.createdAt)}</dd>
        </div>
      </dl>

      <ul className="divide-y divide-line rounded-lg border border-line">
        {booking.items.map(({ equipmentId, quantity }) => {
          const equipment = equipmentById.get(equipmentId);

          return (
            <li key={equipmentId} className="flex items-start justify-between gap-3 px-3 py-2">
              <span className="text-ink">
                {equipment?.name ?? `Позиция №${equipmentId}`}
                <span className="text-ink-muted"> × {quantity}</span>
              </span>

              {equipment && (
                <span className="whitespace-nowrap tabular-nums text-ink-muted">
                  {formatPrice(equipment.pricePerDay)}/сут
                </span>
              )}
            </li>
          );
        })}
      </ul>

      <p className="flex items-center justify-between border-t border-line pt-3 font-bold text-ink">
        Итого
        <span className="tabular-nums">{formatPrice(booking.total)}</span>
      </p>
    </div>
  );
}

export default BookingDetails;
