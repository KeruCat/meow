import { useState } from "react";
import CategoryIcon from "../../CategoryIcon";
import FormField from "../FormField";
import { iconNames } from "../../../data/categoryIcons";

function CategoryForm({
  initial,
  otherNames,
  canRename = true,
  submitLabel,
  saving = false,
  serverError = "",
  onSubmit,
  onCancel
}) {
  const [name, setName] = useState(initial.name);
  const [icon, setIcon] = useState(initial.icon);
  const [error, setError] = useState("");

  function validate(value) {
    if (!value) return "Введите название категории";

    const exists = otherNames.some((other) => other.toLowerCase() === value.toLowerCase());
    if (exists) return "Категория с таким названием уже есть";

    return "";
  }

  function handleSubmit(e) {
    e.preventDefault();

    const trimmed = name.trim();
    const message = validate(trimmed);

    setError(message);

    if (!message) {
      onSubmit({ name: trimmed, icon });
    }
  }


  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <FormField
        id="category-name"
        label="Название"
        required
        error={error}
        helpText={!canRename ? "Название нельзя изменить, пока в категории есть оборудование." : ""}
      >
        <input
          id="category-name"
          type="text"
          autoFocus
          maxLength={30}
          value={name}
          disabled={!canRename}
          onChange={(e) => setName(e.target.value)}
          placeholder="Например, Видео"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "category-name-error" : undefined}
          className="mt-2 w-full rounded-lg border border-line bg-page px-3 py-2 text-sm text-ink outline-none placeholder:text-ink-muted/60 focus:border-accent disabled:cursor-not-allowed disabled:opacity-60"
        />
      </FormField>

      <fieldset>
        <legend className="text-sm font-medium text-ink">Иконка</legend>

        <div className="mt-2 grid grid-cols-4 gap-2">
          {iconNames.map((iconName) => {
            const active = iconName === icon;

            return (
              <button
                key={iconName}
                type="button"
                onClick={() => setIcon(iconName)}
                aria-pressed={active}
                aria-label={iconName}
                className={`flex h-11 items-center justify-center rounded-lg border transition-colors ${
                  active
                    ? "border-accent bg-page text-accent"
                    : "border-line text-ink-muted hover:border-accent hover:text-accent"
                }`}
              >
                <CategoryIcon name={iconName} className="h-5 w-5" />
              </button>
            );
          })}
        </div>
      </fieldset>

      {serverError && (
        <p role="alert" className="text-sm text-red-400">
          {serverError}
        </p>
      )}

      <div className="flex justify-end gap-2">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-line px-4 py-2 text-sm text-ink transition-colors hover:border-accent hover:text-accent"
        >
          Отмена
        </button>

        <button
          type="submit"
          disabled={saving}
          className="rounded-lg bg-accent px-4 py-2 text-sm font-bold text-page transition-colors hover:bg-accent-dim disabled:cursor-not-allowed disabled:opacity-60"
        >
          {saving ? "Сохраняем…" : submitLabel}
        </button>
      </div>
    </form>
  );
}

export default CategoryForm;