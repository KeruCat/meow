import { useCallback, useEffect, useMemo, useState } from "react";
import AdminPageHeader from "../Components/Admin/AdminPageHeader";
import BookingFilters from "../Components/Admin/Bookings/BookingFilters";
import BookingTable from "../Components/Admin/Bookings/BookingTable";
import BookingDetails from "../Components/Admin/Bookings/BookingDetails";
import Modal from "../Components/Admin/Modal";
import ConfirmDialog from "../Components/Admin/ConfirmDialog";
import Loader from "../Components/Status/Loader";
import ErrorMessage from "../Components/Status/ErrorMessage";
import { useBookings } from "../hooks/useBookings";
import { useEquipment } from "../hooks/useEquipment";
import { updateBookingStatus } from "../api/bookings";
import { STATUS_NOTICES } from "../data/bookingStatuses";
import { filterBookings, getStatusCounts } from "../utils/bookings";

function AdminBookingsPage() {
  const bookingsState = useBookings();
  const equipmentState = useEquipment();

  const { bookings, setBookings } = bookingsState;
  const { equipment } = equipmentState;

  const loading = bookingsState.loading || equipmentState.loading;
  const error = bookingsState.error || equipmentState.error;

  // Состояние фильтров
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");

  // Состояние действий администратора
  const [detailsId, setDetailsId] = useState(null);
  const [cancelTarget, setCancelTarget] = useState(null);
  const [busyId, setBusyId] = useState(null);
  const [actionError, setActionError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (!notice) return;

    const timer = setTimeout(() => setNotice(""), 3000);
    return () => clearTimeout(timer);
  }, [notice]);

  const equipmentById = useMemo(
    () => new Map(equipment.map((item) => [item.id, item])),
    [equipment],
  );

  const counts = useMemo(() => getStatusCounts(bookings), [bookings]);

  const visible = useMemo(
    () => filterBookings(bookings, { status, query: search }, equipmentById),
    [bookings, status, search, equipmentById],
  );

  // Берём заказ из общего списка
  const details = bookings.find((booking) => booking.id === detailsId) ?? null;

  const closeDetails = useCallback(() => setDetailsId(null), []);
  const closeCancel = useCallback(() => {
    setCancelTarget(null);
    setActionError("");
  }, []);

  function reload() {
    bookingsState.reload();
    equipmentState.reload();
  }
  
  async function changeStatus(booking, nextStatus) {
    setBusyId(booking.id);
    setActionError("");

    try {
      const updated = await updateBookingStatus(booking.id, nextStatus);

      setBookings((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));
      setNotice(`${STATUS_NOTICES[nextStatus]}: заказ № ${booking.id}`);
      setCancelTarget(null);
    } catch (err) {
      setActionError(err.message);

      if (nextStatus !== "cancelled") setNotice("");
    } finally {
      setBusyId(null);
    }
  }

  function handleAction(booking, nextStatus) {
    if (nextStatus === "cancelled") {
      setActionError("");
      setCancelTarget(booking);
      return;
    }

    changeStatus(booking, nextStatus);
  }

  const filtersActive = status !== "all" || search.trim() !== "";
  const emptyText = filtersActive ? "По заданным условиям заказов нет" : "Заказов пока нет";

  return (
    <div>
      <AdminPageHeader
        title="Бронирования"
        description="Заказы клиентов: поиск, фильтр по статусу и управление выдачей."
      >
      </AdminPageHeader>

      <div className="mt-6">
        <BookingFilters
          search={search}
          onSearchChange={setSearch}
          status={status}
          onStatusChange={setStatus}
          counts={counts}
        />
      </div>

      {notice && (
        <p
          role="status"
          className="mt-4 rounded-lg border border-accent/40 bg-card px-4 py-2 text-sm text-accent"
        >
          {notice}
        </p>
      )}

      {actionError && !cancelTarget && (
        <p
          role="alert"
          className="mt-4 rounded-lg border border-red-400/40 bg-card px-4 py-2 text-sm text-red-400"
        >
          {actionError}
        </p>
      )}

      <div className="mt-4">
        {loading && <Loader text="Загружаем заказы…" />}
        {error && <ErrorMessage message={error} onRetry={reload} />}
        {!loading && !error && (
          <>
            <BookingTable
              bookings={visible}
              equipmentById={equipmentById}
              busyId={busyId}
              onAction={handleAction}
              onOpen={(booking) => setDetailsId(booking.id)}
              emptyText={emptyText}
            />

            <p className="mt-3 text-xs text-ink-muted">
              Показано {visible.length} из {bookings.length}
            </p>
          </>
        )}
      </div>

      {details && (
        <Modal title={`Заказ № ${details.id}`} onClose={closeDetails}>
          <BookingDetails booking={details} equipmentById={equipmentById} />
        </Modal>
      )}

      {cancelTarget && (
        <ConfirmDialog
          title="Отменить заказ?"
          message={`Заказ № ${cancelTarget.id} (${cancelTarget.client}) будет отменён. Вернуть его в работу после этого нельзя.`}
          confirmLabel="Отменить заказ"
          busyLabel="Отменяем…"
          cancelLabel="Не отменять"
          busy={busyId === cancelTarget.id}
          error={actionError}
          onConfirm={() => changeStatus(cancelTarget, "cancelled")}
          onCancel={closeCancel}
        />
      )}
    </div>
  );
}

export default AdminBookingsPage;
