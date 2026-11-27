import { useMemo } from "react";
import DashboardCard from "./DashboardCard";
import BarChart from "./BarChart";
import DonutChart from "./DonutChart";
import LowStockList from "./LowStockList";
import { getCategoryStats } from "../../../utils/categoryStats";
import { getLowStock, getTopLoaded } from "../../../utils/dashboardStats";

function DashboardCharts({ equipment, categories }) {
  const categoryStats = useMemo(() => getCategoryStats(categories, equipment), [categories, equipment]);
  const topLoaded = useMemo(() => getTopLoaded(equipment), [equipment]);
  const lowStock = useMemo(() => getLowStock(equipment), [equipment]);

  return (
    <>
      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <DashboardCard
          title="Загрузка по категориям"
          description="Доля единиц оборудования, которые сейчас в аренде"
          className="lg:col-span-2"
        >
          <BarChart
            items={categoryStats.map(({ id, name, busyPercent, total, available }) => ({
              id,
              label: name,
              percent: busyPercent,
              caption: `${total - available} из ${total} · ${busyPercent}%`
            }))}
          />
        </DashboardCard>

        <DashboardCard title="Позиции по категориям" description="Сколько наименований в каждой категории">
          <DonutChart
            segments={categoryStats.map(({ name, positions }) => ({ label: name, value: positions }))}
            centerValue={equipment.length}
            centerLabel="позиций"
          />
        </DashboardCard>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <DashboardCard title="Самые загруженные позиции" description="Доля занятых единиц">
          <BarChart
            items={topLoaded.map(({ id, name, busy, total, busyPercent }) => ({
              id,
              label: name,
              percent: busyPercent,
              caption: `${busy} из ${total} · ${busyPercent}%`
            }))}
          />
        </DashboardCard>

        <DashboardCard title="Мало свободных" description="Свободно не больше половины парка">
          <LowStockList items={lowStock} />
        </DashboardCard>
      </div>
    </>
  );
}

export default DashboardCharts;