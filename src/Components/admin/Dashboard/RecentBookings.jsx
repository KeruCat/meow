import BookingStatusBadge from "./BookingStatusBadge";
import { describeItems } from "../../../utils/bookings";
import { formatDateRange, formatPrice } from "../../../utils/format";

function RecentBookings({ bookings, equipmentById }) {
  if (bookings.length === 0) {
    return <p className="text-sm text-ink-muted">Бронирований пока нет</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[660px] text-sm">
        <thead className="text-xs uppercase tracking-wider text-ink-muted">
          <tr>
            <th scope="col" className="pb-3 pr-4 text-left font-medium">Клиент</th>
            <th scope="col" className="pb-3 pr-4 text-left font-medium">Состав</th>
            <th scope="col" className="pb-3 pr-4 text-left font-medium">Даты</th>
            <th scope="col" className="pb-3 pr-4 text-right font-medium">Сумма</th>
            <th scope="col" className="pb-3 text-right font-medium">Статус</th>
          </tr>
        </thead>

        <tbody>
          {bookings.map((booking) => (
            <tr key={booking.id} className="border-t border-line">
              <td className="py-3 pr-4">
                <p className="font-medium text-ink">{booking.client}</p>
                <p className="text-xs text-ink-muted">№ {booking.id}</p>
              </td>

              <td className="py-3 pr-4 text-ink-muted">
                {describeItems(booking.items, equipmentById)}
              </td>

              <td className="whitespace-nowrap py-3 pr-4 text-ink-muted">
                {formatDateRange(booking.startDate, booking.endDate)}
              </td>

              <td className="whitespace-nowrap py-3 pr-4 text-right tabular-nums text-ink">
                {formatPrice(booking.total)}
              </td>

              <td className="py-3 text-right">
                <BookingStatusBadge status={booking.status} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default RecentBookings;