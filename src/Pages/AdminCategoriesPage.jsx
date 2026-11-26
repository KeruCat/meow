import { useCallback, useEffect, useMemo, useState } from "react";
import { Plus } from "lucide-react";
import AdminPageHeader from "../Components/Admin/AdminPageHeader";
import CategoryTable from "../Components/Admin/Categories/CategoryTable";
import CategoryForm from "../Components/Admin/Categories/CategoryForm";
import Modal from "../Components/Admin/Modal";
import ConfirmDialog from "../Components/Admin/ConfirmDialog";
import SearchField from "../Components/Catalog/SearchField";
import Loader from "../Components/Status/Loader";
import ErrorMessage from "../Components/Status/ErrorMessage";
import { useEquipment } from "../hooks/useEquipment";
import { useCategories } from "../hooks/useCategories";
import { createCategory, updateCategory, deleteCategory } from "../api/categories";
import { iconNames } from "../data/categoryIcons";
import { getCategoryStats } from "../utils/categoryStats";

function AdminCategoriesPage() {
  const equipmentState = useEquipment();
  const categoriesState = useCategories();

  const { equipment } = equipmentState;
  const { categories, setCategories } = categoriesState;

  const loading = equipmentState.loading || categoriesState.loading;
  const error = equipmentState.error || categoriesState.error;

  const [search, setSearch] = useState("");
  const [formState, setFormState] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [notice, setNotice] = useState("");
  const [saving, setSaving] = useState(false);
  const [actionError, setActionError] = useState("");

  useEffect(() => {
    if (!notice) return;

    const timer = setTimeout(() => setNotice(""), 3000);
    return () => clearTimeout(timer);
  }, [notice]);

  const stats = useMemo(() => getCategoryStats(categories, equipment), [categories, equipment]);

  const visible = useMemo(() => {
    const query = search.trim().toLowerCase();
    return stats.filter(({ name }) => name.toLowerCase().includes(query));
  }, [stats, search]);

  const closeForm = useCallback(() => setFormState(null), []);
  const closeDelete = useCallback(() => setDeleteTarget(null), []);

  function reload() {
    equipmentState.reload();
    categoriesState.reload();
  }

  function openForm(state) {
    setActionError("");
    setFormState(state);
  }

  function openDelete(category) {
    setActionError("");
    setDeleteTarget(category);
  }

  async function handleSubmit(values) {
    setSaving(true);
    setActionError("");

    try {
      if (formState.mode === "add") {
        const created = await createCategory(values);

        setCategories((prev) => [...prev, created]);
        setNotice("Категория добавлена");
      } else {
        const updated = await updateCategory(formState.category.id, values);

        setCategories((prev) => prev.map((category) => (category.id === updated.id ? updated : category)));
        setNotice("Изменения сохранены");
        if (updated.name !== formState.category.name) {
          equipmentState.reload();
        }
      }

      setFormState(null);
    } catch (err) {
      setActionError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    setSaving(true);
    setActionError("");

    try {
      await deleteCategory(deleteTarget.id);

      setCategories((prev) => prev.filter((category) => category.id !== deleteTarget.id));
      setDeleteTarget(null);
      setNotice("Категория удалена");
    } catch (err) {
      setActionError(err.message);
    } finally {
      setSaving(false);
    }
  }

  const editing = formState?.mode === "edit" ? formState.category : null;

  return (
    <div>
      <AdminPageHeader
        title="Категории"
        description="Управление категориями оборудования и их загрузкой."
      >
        <button
          type="button"
          onClick={() => openForm({ mode: "add" })}
          className="flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-bold text-page transition-colors hover:bg-accent-dim"
        >
          <Plus className="h-4 w-4" />
          Добавить категорию
        </button>
      </AdminPageHeader>

      <div className="mt-6 max-w-sm">
        <SearchField
          value={search}
          onChange={setSearch}
          placeholder="Поиск по названию категории"
        />
      </div>

      {notice && (
        <p
          role="status"
          className="mt-4 rounded-lg border border-accent/40 bg-card px-4 py-2 text-sm text-accent"
        >
          {notice}
        </p>
      )}

      <div className="mt-4">
        {loading && <Loader />}
        {error && <ErrorMessage message={error} onRetry={reload} />}
        {!loading && !error && (
          <CategoryTable
            categories={visible}
            onEdit={(category) => openForm({ mode: "edit", category })}
            onDelete={openDelete}
          />
        )}
      </div>

      {formState && (
        <Modal
          title={editing ? "Изменение категории" : "Новая категория"}
          onClose={closeForm}
        >
          <CategoryForm
            initial={editing ?? { name: "", icon: iconNames[0] }}
            otherNames={categories
              .filter((category) => category.id !== editing?.id)
              .map((category) => category.name)}
            submitLabel={editing ? "Сохранить" : "Добавить"}
            saving={saving}
            serverError={actionError}
            onSubmit={handleSubmit}
            onCancel={closeForm}
          />
        </Modal>
      )}

      {deleteTarget &&
        (deleteTarget.positions > 0 ? (
          <ConfirmDialog
            title="Удаление невозможно"
            message={`В категории «${deleteTarget.name}» есть оборудование (${deleteTarget.positions} поз.). Сначала удалите или перенесите его.`}
            onCancel={closeDelete}
          />
        ) : (
          <ConfirmDialog
            title="Удалить категорию?"
            message={`Категория «${deleteTarget.name}» будет удалена.`}
            busy={saving}
            error={actionError}
            onConfirm={handleDelete}
            onCancel={closeDelete}
          />
        ))}
    </div>
  );
}

export default AdminCategoriesPage;