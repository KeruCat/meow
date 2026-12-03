import { useRef, useState } from "react";
import { ImagePlus, Image as ImageIcon, X } from "lucide-react";
import ImageWithFallback from "../../Shared/ImageWithFallback";

const MAX_IMAGE_BYTES = 3 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

function readImageFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") resolve(reader.result);
      else reject(new Error("Не удалось прочитать выбранное изображение"));
    };
    reader.onerror = () => reject(new Error("Не удалось прочитать выбранное изображение"));
    reader.readAsDataURL(file);
  });
}

function EquipmentImagePicker({
  image,
  alt,
  disabled = false,
  error = "",
  onChange,
  onErrorChange,
  onBusyChange,
}) {
  const inputRef = useRef(null);
  const [loading, setLoading] = useState(false);

  async function handleFileChange(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      onErrorChange("Поддерживаются только изображения JPG, PNG и WebP");
      event.target.value = "";
      return;
    }

    if (file.size > MAX_IMAGE_BYTES) {
      onErrorChange("Размер изображения не должен превышать 3 МБ");
      event.target.value = "";
      return;
    }

    setLoading(true);
    onBusyChange(true);
    onErrorChange("");

    try {
      onChange(await readImageFile(file));
    } catch (readError) {
      onErrorChange(readError.message);
    } finally {
      setLoading(false);
      onBusyChange(false);
      event.target.value = "";
    }
  }

  function handleRemove() {
    onChange("");
    onErrorChange("");
    if (inputRef.current) inputRef.current.value = "";
  }

  return (
    <div>
      <label className="text-sm font-medium text-ink">Изображение товара</label>
      <div className="mt-2 flex flex-col gap-4 rounded-xl border border-dashed border-line bg-page/50 p-4 sm:flex-row sm:items-center">
        <ImageWithFallback
          src={image}
          alt={alt || "Предпросмотр изображения товара"}
          loading="eager"
          className="flex h-40 w-full shrink-0 items-center justify-center overflow-hidden rounded-lg border border-line bg-card sm:w-48"
          imageClassName="h-full w-full object-contain"
          fallback={(
            <div className="flex flex-col items-center gap-2 px-4 text-center text-ink-muted">
              <ImageIcon className="h-8 w-8" />
              <span className="text-xs">Предпросмотр изображения</span>
            </div>
          )}
        />

        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-ink">
            {image ? "Изображение выбрано" : "Добавьте фотографию товара"}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-ink-muted">
            Выберите изображение с устройства. Поддерживаются JPG, PNG и WebP размером до 3 МБ.
          </p>
          <input
            ref={inputRef}
            id="equipment-image"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="sr-only"
            onChange={handleFileChange}
            disabled={disabled || loading}
          />
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              disabled={disabled || loading}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-3.5 py-2 text-sm font-semibold text-page transition-colors hover:bg-accent-dim disabled:cursor-not-allowed disabled:opacity-60"
            >
              <ImagePlus className="h-4 w-4" />
              {loading ? "Загружаем…" : image ? "Заменить изображение" : "Выбрать файл"}
            </button>
            {image && (
              <button
                type="button"
                onClick={handleRemove}
                disabled={disabled || loading}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-line px-3.5 py-2 text-sm font-medium text-ink-muted transition-colors hover:border-red-400/60 hover:text-red-400 disabled:opacity-60"
              >
                <X className="h-4 w-4" />
                Удалить
              </button>
            )}
          </div>
          {error && <p id="equipment-image-error" role="alert" className="mt-1.5 text-xs text-red-400">{error}</p>}
        </div>
      </div>
    </div>
  );
}

export default EquipmentImagePicker;
