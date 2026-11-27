import { useMemo } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import DashboardCard from "./DashboardCard";
import RecentBookings from "./RecentBookings";
import UpcomingList from "./UpcomingList";
import BarChart from "./BarChart";
import { BOOKING_STATUSES } from "../../../data/bookingStatuses";
import { getBookingSummary, getUpcoming } from "../../../utils/bookings";

function BookingsOverview({ bookings, equipment }) {
  const equipmentById = useMemo(
    () => new Map(equipment.map((item) => [item.id, item])),
    [equipment]
  );

  const summary = useMemo(() => getBookingSummary(bookings), [bookings]);
  const issues = useMemo(() => getUpcoming(bookings, "confirmed", "startDate"), [bookings]);
  const returns = useMemo(() => getUpcoming(bookings, "issued", "endDate"), [bookings]);

  return (
    <>
      <DashboardCard
        title="Последние бронирования"
        description="Пять самых новых заявок"
        className="mt-4"
        action={
          <Link
            to="/admin/bookings"
            className="flex items-center gap-1.5 whitespace-nowrap text-sm text-ink-muted transition-colors hover:text-accent"
          >
            Все бронирования
            <ArrowRight className="h-4 w-4" />
          </Link>
        }
      >
        <RecentBookings bookings={bookings.slice(0, 5)} equipmentById={equipmentById} />
      </DashboardCard>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <DashboardCard title="Бронирования по статусам" description={`Всего: ${summary.total}`}>
          <BarChart
            items={summary.byStatus.map(({ status, count }) => ({
              id: status,
              label: BOOKING_STATUSES[status].label,
              percent: summary.total === 0 ? 0 : Math.round((count / summary.total) * 100),
              caption: count
            }))}
          />
        </DashboardCard>

        <DashboardCard title="Ближайшие выдачи" description="Подтверждённые, по дате начала">
          <UpcomingList bookings={issues} dateField="startDate" emptyText="Нет подтверждённых бронирований" />
        </DashboardCard>

        <DashboardCard title="Ближайшие возвраты" description="Выданное оборудование, по дате окончания">
          <UpcomingList bookings={returns} dateField="endDate" emptyText="Сейчас ничего не выдано" />
        </DashboardCard>
      </div>
    </>
  );
}

export default BookingsOverview;