import { useState } from "react";

const EMPTY_FORM = {
  name: "",
  category: "",
  pricePerDay: "",
  total: "",
  description: "",
};

const inputClassName =
  "mt-2 w-full rounded-lg border border-line bg-page px-3 py-2.5 text-sm text-ink outline-none transition-colors placeholder:text-ink-muted/60 focus:border-accent disabled:cursor-not-allowed disabled:opacity-60";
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
  const [errors, setErrors] = useState({});

  function handleChange(event) {
    const { name, value } = event.target;

    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => {
      if (!current[name]) return current;
      const next = { ...current };
      delete next[name];
      return next;
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();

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
      image: initial?.image ?? "",
      description: values.description.trim(),
    };

    const succeeded = await onSubmit(payload);

    if (succeeded && !isEditing) {
      setValues(EMPTY_FORM);
      setErrors({});
    }
  }

  function fieldError(name) {
    return errors[name] ? `${name}-error` : undefined;
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="rounded-xl border border-line bg-card p-5 sm:p-6">
        <div className="mb-6">
          <h2 className="text-base font-bold text-ink">Основная информация</h2>
          <p className="mt-1 text-sm text-ink-muted">
            {isEditing
              ? "Измените данные выбранной позиции оборудования."
              : "Заполните сведения о новой позиции оборудования."}
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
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
            <div className="flex items-center justify-between gap-3">
              <label htmlFor="equipment-description" className={labelClassName}>
                Описание
              </label>
              <span className="text-xs text-ink-muted">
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
            disabled={saving || categories.length === 0}
            className="inline-flex items-center justify-center rounded-lg bg-accent px-5 py-2.5 text-sm font-bold text-page transition-colors hover:bg-accent-dim disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? (isEditing ? "Сохраняем…" : "Добавляем…") : (submitLabel ?? (isEditing ? "Сохранить изменения" : "Добавить товар"))}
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
