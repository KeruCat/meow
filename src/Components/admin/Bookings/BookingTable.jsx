import BookingTableRow from "./BookingTableRow";

const columns = [
  { label: "№", align: "text-left" },
  { label: "Клиент", align: "text-left" },
  { label: "Состав", align: "text-left" },
  { label: "Даты", align: "text-left" },
  { label: "Сумма", align: "text-right" },
  { label: "Статус", align: "text-left" },
  { label: "Действия", align: "text-right" },
];

function BookingTable({ bookings, equipmentById, busyId, onAction, onOpen, emptyText }) {
  return (
    <div role="region" aria-label="Таблица бронирований" tabIndex={0} className="max-w-full overflow-x-auto overscroll-x-contain rounded-xl border border-line bg-card focus:outline-none focus-visible:ring-2 focus-visible:ring-accent">
      <table className="w-full min-w-[960px] text-sm">
        <thead className="text-xs uppercase tracking-wider text-ink-muted">
          <tr>
            {columns.map(({ label, align }) => (
              <th key={label} scope="col" className={`px-4 py-3 font-medium ${align}`}>
                {label}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {bookings.length === 0 ? (
            <tr className="border-t border-line">
              <td colSpan={columns.length} className="px-4 py-10 text-center text-ink-muted">
                {emptyText}
              </td>
            </tr>
          ) : (
            bookings.map((booking) => (
              <BookingTableRow
                key={booking.id}
                booking={booking}
                equipmentById={equipmentById}
                busy={busyId === booking.id}
                onAction={onAction}
                onOpen={onOpen}
              />
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default BookingTable;
