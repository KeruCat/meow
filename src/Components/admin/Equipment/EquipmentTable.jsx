import { useState } from "react";
import { Eye, Image as ImageIcon, Pencil, Trash2 } from "lucide-react";
import { formatPrice } from "../../../utils/format";
import { resolveImageUrl } from "../../../api/http";

const columns = [
  { label: "ID", align: "text-left" },
  { label: "Фото", align: "text-left" },
  { label: "Название", align: "text-left" },
  { label: "Категория", align: "text-left" },
  { label: "Цена за день", align: "text-right" },
  { label: "Кол-во", align: "text-right" },
  { label: "Статус", align: "text-left" },
  { label: "Действия", align: "text-right" },
];

function EquipmentThumbnail({ item }) {
  const [failed, setFailed] = useState(false);

  if (!item.image || failed) {
    return <ImageIcon className="h-4 w-4 text-ink-muted" />;
  }

  return (
    <img
      src={resolveImageUrl(item.image)}
      alt=""
      loading="lazy"
      className="h-full w-full object-cover"
      onError={() => setFailed(true)}
    />
  );
}

function EquipmentTable({ equipment, onView, onEdit, onDelete, emptyText }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-line bg-card">
      <table className="w-full min-w-[980px] text-sm">
        <thead className="bg-page/60 text-xs uppercase tracking-wider text-ink-muted">
          <tr>
            {columns.map(({ label, align }) => (
              <th key={label} scope="col" className={`px-4 py-3 font-medium ${align}`}>
                {label}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {equipment.length === 0 ? (
            <tr className="border-t border-line">
              <td colSpan={columns.length} className="px-4 py-12 text-center text-ink-muted">
                {emptyText}
              </td>
            </tr>
          ) : (
            equipment.map((item) => {
              const inStock = Number(item.available) > 0;

              return (
                <tr
                  key={item.id}
                  className="border-t border-line transition-colors hover:bg-page/60"
                >
                  <td className="whitespace-nowrap px-4 py-3 text-xs tabular-nums text-ink-muted">
                    {item.id}
                  </td>

                  <td className="px-4 py-2.5">
                    <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-lg border border-line bg-page">
                      <EquipmentThumbnail item={item} />
                    </div>
                  </td>

                  <td className="max-w-[280px] px-4 py-3">
                    <p className="truncate font-medium text-ink" title={item.name}>
                      {item.name}
                    </p>
                  </td>

                  <td className="whitespace-nowrap px-4 py-3 text-ink-muted">
                    {item.category}
                  </td>

                  <td className="whitespace-nowrap px-4 py-3 text-right tabular-nums text-ink">
                    {formatPrice(Number(item.pricePerDay) || 0)}
                  </td>

                  <td className="whitespace-nowrap px-4 py-3 text-right tabular-nums text-ink-muted">
                    {item.total}
                  </td>

                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ${
                        inStock
                          ? "bg-accent/10 text-accent"
                          : "bg-page text-ink-muted"
                      }`}
                    >
                      {inStock ? "В наличии" : "Нет в наличии"}
                    </span>
                  </td>

                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-1">
                      <button
                        type="button"
                        onClick={() => onView(item)}
                        title="Посмотреть"
                        aria-label={`Посмотреть товар: ${item.name}`}
                        className="rounded-md p-2 text-ink-muted transition-colors hover:bg-page hover:text-accent"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onEdit(item)}
                        title="Изменить"
                        aria-label={`Изменить товар: ${item.name}`}
                        className="rounded-md p-2 text-ink-muted transition-colors hover:bg-page hover:text-accent"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(item)}
                        title="Удалить"
                        aria-label={`Удалить товар: ${item.name}`}
                        className="rounded-md p-2 text-ink-muted transition-colors hover:bg-page hover:text-red-400"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}

export default EquipmentTable;
