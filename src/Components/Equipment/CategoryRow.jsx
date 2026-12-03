import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import EquipmentCard from "../EquipmentCard/EquipmentCard";
import CategoryIcon from "../CategoryIcon";

function CategoryRow({ name, icon, equipment = [] }) {
  const items = equipment.filter((item) => item.category === name).slice(0, 4);
  if (items.length === 0) return null;

  return (
    <section className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 sm:pt-12">
      <div className="flex items-center justify-between gap-4">
        <h2 className="flex min-w-0 items-center gap-2.5 text-lg font-bold text-ink sm:text-xl">
          <CategoryIcon name={icon} className="h-5 w-5 shrink-0 text-accent" />
          <span className="truncate">{name}</span>
        </h2>

        <Link
          to={`/equipment?category=${encodeURIComponent(name)}`}
          className="flex shrink-0 items-center gap-1.5 text-sm font-medium text-ink-muted transition-colors hover:text-accent"
        >
          Подробнее
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => <EquipmentCard key={item.id} {...item} />)}
      </div>
    </section>
  );
}

export default CategoryRow;
