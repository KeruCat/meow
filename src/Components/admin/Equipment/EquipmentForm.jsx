import { useRef, useState } from "react";
import { ImagePlus, X } from "lucide-react";
import { resolveImageUrl } from "../../../api/http";

const EMPTY_FORM = {
  name: "",
  category: "",
  pricePerDay: "",
  total: "",
  description: "",
};

const MAX_IMAGE_BYTES = 3 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

const inputClassName =
  "mt-2 w-full rounded-lg border border-line bg-page px-3 py-2.5 text-sm text-ink outline-none transition placeholder:text-ink-muted/60 focus:border-accent focus:ring-2 focus:ring-accent/15 disabled:cursor-not-allowed disabled:opacity-60";
const labelClassName = "text-sm font-medium text-ink";
const errorClassName = "mt-1.5 text-xs text-red-400";

function validate(values, categories) {
  const errors = {};
  const name = values.name.trim();
  const description = values.description.trim();
  const price = Number(values.pricePerDay);
  const quantity = Number(values.total);

  if (!name) {
    errors.name = "Введите наименование товара";
  } else if (name.length > 100) {
    errors.name = "Наименование не должно превышать 100 символов";
  }

  if (!values.category) {
    errors.category = "Выберите категорию товара";
  } else if (!categories.some((category) => category.name === values.category)) {
    errors.category = "Выбранная категория не найдена. Обновите список категорий";
  }

  if (values.pricePerDay === "") {
    errors.pricePerDay = "Укажите стоимость аренды";
  } else if (!Number.isFinite(price) || price < 0) {
    errors.pricePerDay = "Стоимость должна быть числом не меньше нуля";
  }

  if (values.total === "") {
    errors.total = "Укажите количество товара";
  } else if (!Number.isInteger(quantity) || quantity < 0) {
    errors.total = "Количество должно быть целым числом не меньше нуля";
  }

  if (description.length > 2000) {
    errors.description = "Описание не должно превышать 2000 символов";
  }

  return errors;
}

function readImageFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
      } else {
        reject(new Error("Не удалось прочитать выбранное изображение"));
      }
    };
    reader.onerror = () => reject(new Error("Не удалось прочитать выбранное изображение"));
    reader.readAsDataURL(file);
  });
}

function EquipmentForm({
  categories,
  saving = false,
  serverError = "",
  onSubmit,
  initial = null,
  submitLabel,
  onCancel,
}) {
  const isEditing = Boolean(initial);
  const fileInputRef = useRef(null);
  const [values, setValues] = useState(() => ({
    ...EMPTY_FORM,
    ...(initial ?? {}),
    pricePerDay: initial?.pricePerDay == null ? "" : String(initial.pricePerDay),
    total: initial?.total == null ? "" : String(initial.total),
    description: initial?.description ?? "",
  }));
  const [image, setImage] = useState(initial?.image ?? "");
  const [imageLoading, setImageLoading] = useState(false);
  const [errors, setErrors] = useState({});

  function clearFieldError(name) {
    setErrors((current) => {
      if (!current[name]) return current;
      const next = { ...current };
      delete next[name];
      return next;
    });
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    clearFieldError(name);
  }

  async function handleImageChange(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      setErrors((current) => ({
        ...current,
        image: "Поддерживаются только изображения JPG, PNG и WebP",
      }));
      event.target.value = "";
      return;
    }

    if (file.size > MAX_IMAGE_BYTES) {
      setErrors((current) => ({
        ...current,
        image: "Размер изображения не должен превышать 3 МБ",
      }));
      event.target.value = "";
      return;
    }

    setImageLoading(true);
    clearFieldError("image");

    try {
      const dataUrl = await readImageFile(file);
      setImage(dataUrl);
    } catch (error) {
      setErrors((current) => ({ ...current, image: error.message }));
    } finally {
      setImageLoading(false);
      event.target.value = "";
    }
  }

  function handleRemoveImage() {
    setImage("");
    clearFieldError("image");
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (imageLoading) return;

    const nextErrors = validate(values, categories);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const total = Number(values.total);
    const availableBeforeEdit = Number(initial?.available ?? initial?.total ?? total);
    const payload = {
      name: values.name.trim(),
      category: values.category,
      pricePerDay: Number(values.pricePerDay),
      total,
      available: isEditing ? Math.min(availableBeforeEdit, total) : total,
      minDays: initial?.minDays ?? 1,
      image,
      description: values.description.trim(),
    };

    const succeeded = await onSubmit(payload);

    if (succeeded && !isEditing) {
      setValues(EMPTY_FORM);
      setImage("");
      setErrors({});
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  }

  function fieldError(name) {
    return errors[name] ? `${name}-error` : undefined;
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="overflow-hidden rounded-2xl border border-line bg-card shadow-sm">
        <div className="border-b border-line px-5 py-4 sm:px-6">
          <h2 className="text-base font-bold text-ink">Основная информация</h2>
          <p className="mt-1 text-sm text-ink-muted">
            {isEditing
              ? "Измените данные выбранной позиции оборудования."
              : "Заполните сведения о новой позиции оборудования."}
          </p>
        </div>

        <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-6">
          <div className="sm:col-span-2">
            <label htmlFor="equipment-name" className={labelClassName}>
              Наименование <span className="text-red-400">*</span>
            </label>
            <input
              id="equipment-name"
              name="name"
              type="text"
              required
              maxLength={100}
              autoComplete="off"
              value={values.name}
              onChange={handleChange}
              placeholder="Например, Акустическая система JBL PRX 815"
              className={inputClassName}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={fieldError("name")}
              disabled={saving}
            />
            {errors.name && <p id="name-error" className={errorClassName}>{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="equipment-category" className={labelClassName}>
              Категория <span className="text-red-400">*</span>
            </label>
            <select
              id="equipment-category"
              name="category"
              required
              value={values.category}
              onChange={handleChange}
              className={inputClassName}
              aria-invalid={Boolean(errors.category)}
              aria-describedby={fieldError("category")}
              disabled={saving || categories.length === 0}
            >
              <option value="" disabled>Выберите категорию</option>
              {categories.map((category) => (
                <option key={category.id} value={category.name}>
                  {category.name}
                </option>
              ))}
            </select>
            {errors.category && (
              <p id="category-error" className={errorClassName}>{errors.category}</p>
            )}
            {categories.length === 0 && (
              <p className="mt-1.5 text-xs text-ink-muted">
                Сначала добавьте хотя бы одну категорию оборудования.
              </p>
            )}
          </div>

          <div>
            <label htmlFor="equipment-price" className={labelClassName}>
              Стоимость за день <span className="text-red-400">*</span>
            </label>
            <input
              id="equipment-price"
              name="pricePerDay"
              type="number"
              required
              min="0"
              step="0.01"
              inputMode="decimal"
              value={values.pricePerDay}
              onChange={handleChange}
              placeholder="Например, 3500"
              className={inputClassName}
              aria-invalid={Boolean(errors.pricePerDay)}
              aria-describedby={fieldError("pricePerDay")}
              disabled={saving}
            />
            {errors.pricePerDay && (
              <p id="pricePerDay-error" className={errorClassName}>{errors.pricePerDay}</p>
            )}
          </div>

          <div>
            <label htmlFor="equipment-quantity" className={labelClassName}>
              Количество, шт. <span className="text-red-400">*</span>
            </label>
            <input
              id="equipment-quantity"
              name="total"
              type="number"
              required
              min="0"
              step="1"
              inputMode="numeric"
              value={values.total}
              onChange={handleChange}
              placeholder="Например, 8"
              className={inputClassName}
              aria-invalid={Boolean(errors.total)}
              aria-describedby={fieldError("total")}
              disabled={saving}
            />
            {errors.total && <p id="total-error" className={errorClassName}>{errors.total}</p>}
          </div>

          <div className="sm:col-span-2">
            <label className={labelClassName}>Изображение товара</label>
            <div className="mt-2 flex flex-col gap-4 rounded-xl border border-dashed border-line bg-page/50 p-4 sm:flex-row sm:items-center">
              <div className="flex h-40 w-full shrink-0 items-center justify-center overflow-hidden rounded-lg border border-line bg-card sm:w-48">
                {image ? (
                  <img
                    src={resolveImageUrl(image)}
                    alt={values.name ? `Предпросмотр: ${values.name}` : "Предпросмотр изображения товара"}
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-2 px-4 text-center text-ink-muted">
                    <ImagePlus className="h-8 w-8" />
                    <span className="text-xs">Предпросмотр изображения</span>
                  </div>
                )}
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-ink">
                  {image ? "Изображение выбрано" : "Добавьте фотографию товара"}
                </p>
                <p id="image-help" className="mt-1 text-xs leading-relaxed text-ink-muted">
                  Выберите изображение с устройства. Поддерживаются JPG, PNG и WebP размером до 3 МБ.
                </p>
                <input
                  ref={fileInputRef}
                  id="equipment-image"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="sr-only"
                  onChange={handleImageChange}
                  disabled={saving || imageLoading}
                />
                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={saving || imageLoading}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-3.5 py-2 text-sm font-semibold text-page transition-colors hover:bg-accent-dim disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <ImagePlus className="h-4 w-4" />
                    {imageLoading ? "Загружаем…" : image ? "Заменить изображение" : "Выбрать файл"}
                  </button>
                  {image && (
                    <button
                      type="button"
                      onClick={handleRemoveImage}
                      disabled={saving || imageLoading}
                      className="inline-flex items-center justify-center gap-2 rounded-lg border border-line px-3.5 py-2 text-sm font-medium text-ink-muted transition-colors hover:border-red-400/60 hover:text-red-400 disabled:opacity-60"
                    >
                      <X className="h-4 w-4" />
                      Удалить
                    </button>
                  )}
                </div>
                {errors.image && <p id="image-error" className={errorClassName}>{errors.image}</p>}
              </div>
            </div>
          </div>

          <div className="sm:col-span-2">
            <div className="flex items-center justify-between gap-3">
              <label htmlFor="equipment-description" className={labelClassName}>
                Описание
              </label>
              <span className="text-xs tabular-nums text-ink-muted">
                {values.description.length}/2000
              </span>
            </div>
            <textarea
              id="equipment-description"
              name="description"
              rows={5}
              maxLength={2000}
              value={values.description}
              onChange={handleChange}
              placeholder="Дополнительная информация о товаре, его характеристиках и комплектации…"
              className={`${inputClassName} resize-y`}
              aria-invalid={Boolean(errors.description)}
              aria-describedby={fieldError("description")}
              disabled={saving}
            />
            {errors.description && (
              <p id="description-error" className={errorClassName}>{errors.description}</p>
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-ink-muted">
          {isEditing
            ? "Текущее доступное количество будет сохранено, но не превысит общее количество."
            : "Доступное количество будет равно общему количеству."}
        </p>
        <div className="flex flex-col-reverse gap-2 sm:flex-row">
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              disabled={saving}
              className="rounded-lg border border-line px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent disabled:opacity-60"
            >
              Отмена
            </button>
          )}
          <button
            type="submit"
            disabled={saving || imageLoading || categories.length === 0}
            className="inline-flex items-center justify-center rounded-lg bg-accent px-5 py-2.5 text-sm font-bold text-page transition-colors hover:bg-accent-dim disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving
              ? (isEditing ? "Сохраняем…" : "Добавляем…")
              : imageLoading
                ? "Обрабатываем изображение…"
                : (submitLabel ?? (isEditing ? "Сохранить изменения" : "Добавить товар"))}
          </button>
        </div>
      </div>

      {serverError && (
        <p role="alert" className="rounded-lg border border-red-400/40 bg-card px-4 py-3 text-sm text-red-400">
          {serverError}
        </p>
      )}
    </form>
  );
}

export default EquipmentForm;
