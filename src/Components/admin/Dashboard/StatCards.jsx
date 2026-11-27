import { Package, Boxes, Activity, PackageX, CalendarCheck, Wallet } from "lucide-react";
import StatCard from "./StatCard";
import { formatPrice } from "../../../utils/format";

function StatCards({ summary, categoriesCount, bookingSummary }) {
  const cards = [
    {
      icon: Package,
      label: "Позиций в каталоге",
      value: summary.positions,
      hint: `Категорий: ${categoriesCount}`,
    },
    {
      icon: Boxes,
      label: "Единиц оборудования",
      value: summary.totalUnits,
      hint: `Свободно: ${summary.availableUnits}`,
    },
    {
      icon: Activity,
      label: "Загрузка парка",
      value: `${summary.busyPercent}%`,
      hint: `В аренде: ${summary.busyUnits} ед.`,
    },
    {
      icon: PackageX,
      label: "Нет свободных",
      value: summary.soldOut,
      hint: "Позиций без свободных единиц",
    },
  ];
  if (bookingSummary) {
    cards.push(
      {
        icon: CalendarCheck,
        label: "Активные бронирования",
        value: bookingSummary.active,
        hint: `Ждут подтверждения: ${bookingSummary.pending}`,
      },
      {
        icon: Wallet,
        label: "Выручка",
        value: formatPrice(bookingSummary.revenue),
        hint: "Без отменённых бронирований",
      },
    );
  }
  const columns = cards.length > 4 ? "lg:grid-cols-3" : "xl:grid-cols-4";

  return (
    <div className={`grid gap-4 sm:grid-cols-2 ${columns}`}>
      {cards.map((card) => (
        <StatCard key={card.label} {...card} />
      ))}
    </div>
  );
}

export default StatCards;
