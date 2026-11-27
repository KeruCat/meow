import { useMemo } from "react";
import AdminPageHeader from "../Components/Admin/AdminPageHeader";
import StatCards from "../Components/Admin/Dashboard/StatCards";
import DashboardCharts from "../Components/Admin/Dashboard/DashboardCharts";
import BookingsOverview from "../Components/Admin/Dashboard/BookingsOverview";
import Loader from "../Components/Status/Loader";
import ErrorMessage from "../Components/Status/ErrorMessage";
import { useEquipment } from "../hooks/useEquipment";
import { useCategories } from "../hooks/useCategories";
import { useBookings } from "../hooks/useBookings";

import { getEquipmentSummary } from "../utils/dashboardStats";
import { getBookingSummary } from "../utils/bookings";

function AdminPage() {
  const equipmentState = useEquipment();
  const categoriesState = useCategories();
  const bookingsState = useBookings();

  const { equipment } = equipmentState;
  const { categories } = categoriesState;
  const { bookings } = bookingsState;

  const loading = equipmentState.loading || categoriesState.loading || bookingsState.loading;
  const error = equipmentState.error || categoriesState.error || bookingsState.error;

  const summary = useMemo(() => getEquipmentSummary(equipment), [equipment]);
  const bookingSummary = useMemo(() => getBookingSummary(bookings), [bookings]);

  function reload() {
    equipmentState.reload();
    categoriesState.reload();
    bookingsState.reload();
  }

  return (
    <div>
      <AdminPageHeader
        title="Обзор"
        description="Сводка по оборудованию, его загрузке и бронированиям."
      />

      <div className="mt-6">
        {loading && <Loader />}
        {error && <ErrorMessage message={error} onRetry={reload} />}

        {!loading && !error && (
          <>
            <StatCards
              summary={summary}
              categoriesCount={categories.length}
              bookingSummary={bookingSummary}
            />
            <DashboardCharts equipment={equipment} categories={categories} />
            <BookingsOverview bookings={bookings} equipment={equipment} />
          </>
        )}
      </div>
    </div>
  );
}

export default AdminPage;