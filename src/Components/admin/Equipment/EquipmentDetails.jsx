import { useState } from "react";
import { ImageOff } from "lucide-react";
import { formatPrice } from "../../../utils/format";
import { resolveImageUrl } from "../../../api/http";

function EquipmentDetails({ equipment }) {
  const [imageFailed, setImageFailed] = useState(false);
  const hasImage = Boolean(equipment.image) && !imageFailed;

  return (
    <div>
      <div className="mb-5 flex min-h-40 items-center justify-center overflow-hidden rounded-xl border border-line bg-page">
        {hasImage ? (
          <img
            src={resolveImageUrl(equipment.image)}
            alt={equipment.name}
            className="max-h-64 w-full object-contain"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="flex flex-col items-center gap-2 py-10 text-ink-muted">
            <ImageOff className="h-8 w-8" />
            <span className="text-xs">Изображение отсутствует</span>
          </div>
        )}
      </div>

      <div className="mb-5">
        <p className="text-xs uppercase tracking-wider text-ink-muted">
          {equipment.category} · ID {equipment.id}
        </p>
        <h3 className="mt-1 text-xl font-bold text-ink">{equipment.name}</h3>
      </div>

      <dl className="grid grid-cols-2 gap-3 rounded-xl border border-line bg-page/60 p-4 text-sm">
        <div>
          <dt className="text-xs text-ink-muted">Стоимость за день</dt>
          <dd className="mt-1 font-semibold text-ink">{formatPrice(Number(equipment.pricePerDay) || 0)}</dd>
        </div>
        <div>
          <dt className="text-xs text-ink-muted">Общее количество</dt>
          <dd className="mt-1 font-semibold text-ink">{equipment.total} шт.</dd>
        </div>
        <div>
          <dt className="text-xs text-ink-muted">Доступно сейчас</dt>
          <dd className="mt-1 font-semibold text-ink">{equipment.available} шт.</dd>
        </div>
        <div>
          <dt className="text-xs text-ink-muted">Минимальная аренда</dt>
          <dd className="mt-1 font-semibold text-ink">{equipment.minDays ?? 1} дн.</dd>
        </div>
      </dl>

      <div className="mt-5">
        <h4 className="text-sm font-semibold text-ink">Описание</h4>
        <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-ink-muted">
          {equipment.description?.trim() || "Описание не добавлено."}
        </p>
      </div>
    </div>
  );
}

export default EquipmentDetails;
