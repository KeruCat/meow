import { Link } from "react-router-dom";
import { ChevronRight, Menu } from "lucide-react";
import CategoryIcon from "../CategoryIcon";

function CategoryMenu({ categories = [] }) {
  return (
    <>
      <nav aria-label="Категории" className="flex flex-wrap gap-2 lg:hidden">
        {categories.map(({ id, name, icon }) => (
          <Link
            key={id}
            to={`/equipment?category=${encodeURIComponent(name)}`}
            className="flex min-h-10 items-center gap-2 rounded-full border border-line bg-card px-4 py-2 text-sm text-ink-muted transition-colors hover:border-accent hover:text-accent"
          >
            <CategoryIcon name={icon} className="h-4 w-4 shrink-0" />
            {name}
          </Link>
        ))}
      </nav>

      <nav aria-label="Категории" className="hidden overflow-hidden rounded-2xl border border-line bg-card lg:block">
        <div className="flex items-center gap-2 bg-accent px-4 py-3 text-sm font-bold text-page">
          <Menu className="h-4 w-4" />
          Категории
        </div>

        <ul className="divide-y divide-line">
          {categories.map(({ id, name, icon }) => (
            <li key={id}>
              <Link
                to={`/equipment?category=${encodeURIComponent(name)}`}
                className="flex items-center gap-3 px-4 py-3 text-sm text-ink-muted transition-colors hover:text-accent"
              >
                <CategoryIcon name={icon} className="h-4 w-4 shrink-0" />
                <span className="min-w-0 flex-1 truncate">{name}</span>
                <ChevronRight className="h-4 w-4" />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}

export default CategoryMenu;
