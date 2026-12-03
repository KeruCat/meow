import { useState } from "react";
import FormField from "../FormField";
import EquipmentImagePicker from "./EquipmentImagePicker";

const EMPTY_FORM = {
  name: "",
  category: "",
  pricePerDay: "",
  total: "",
  description: "",
};

const inputClassName =
  "mt-2 w-full rounded-lg border border-line bg-page px-3 py-2.5 text-base text-ink sm:text-sm outline-none transition placeholder:text-ink-muted/60 focus:border-accent focus:ring-2 focus:ring-accent/15 disabled:cursor-not-allowed disabled:opacity-60";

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

  function handleImageErrorChange(message) {
    setErrors((current) => {
      if (!message && !current.image) return current;
      const next = { ...current };
      if (message) next.image = message;
      else delete next.image;
      return next;
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (imageLoading || errors.image) return;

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
    }
  }

  function fieldError(name) {
    return errors[name] ? `equipment-${name}-error` : undefined;
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <section className="overflow-hidden rounded-2xl border border-line bg-card shadow-sm">
        <header className="border-b border-line px-5 py-4 sm:px-6">
          <h2 className="text-base font-bold text-ink">Основная информация</h2>
          <p className="mt-1 text-sm text-ink-muted">
            {isEditing
              ? "Измените данные выбранной позиции оборудования."
              : "Заполните сведения о новой позиции оборудования."}
          </p>
        </header>

        <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-6">
          <FormField
            id="equipment-name"
            label="Наименование"
            required
            error={errors.name}
            className="sm:col-span-2"
          >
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
          </FormField>

          <FormField
            id="equipment-category"
            label="Категория"
            required
            error={errors.category}
            helpText={categories.length === 0 ? "Сначала добавьте хотя бы одну категорию оборудования." : ""}
          >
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
                <option key={category.id} value={category.name}>{category.name}</option>
              ))}
            </select>
          </FormField>

          <FormField
            id="equipment-pricePerDay"
            label="Стоимость за день"
            required
            error={errors.pricePerDay}
          >
            <input
              id="equipment-pricePerDay"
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
          </FormField>

          <FormField
            id="equipment-total"
            label="Количество, шт."
            required
            error={errors.total}
          >
            <input
              id="equipment-total"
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
          </FormField>

          <div className="sm:col-span-2">
            <EquipmentImagePicker
              image={image}
              alt={values.name ? `Предпросмотр: ${values.name}` : "Предпросмотр изображения товара"}
              disabled={saving}
              error={errors.image}
              onChange={setImage}
              onErrorChange={handleImageErrorChange}
              onBusyChange={setImageLoading}
            />
          </div>

          <FormField
            id="equipment-description"
            label="Описание"
            error={errors.description}
            className="sm:col-span-2"
          >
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
            <p className="mt-1.5 text-right text-xs tabular-nums text-ink-muted">
              {values.description.length}/2000
            </p>
          </FormField>
        </div>
      </section>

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
            disabled={saving || imageLoading || Boolean(errors.image) || categories.length === 0}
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
