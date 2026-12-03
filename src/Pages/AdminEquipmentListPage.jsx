import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus } from "lucide-react";
import AdminPageHeader from "../Components/Admin/AdminPageHeader";
import EquipmentTable from "../Components/Admin/Equipment/EquipmentTable";
import EquipmentDetails from "../Components/Admin/Equipment/EquipmentDetails";
import EquipmentForm from "../Components/Admin/Equipment/EquipmentForm";
import SearchField from "../Components/Catalog/SearchField";
import Modal from "../Components/Admin/Modal";
import ConfirmDialog from "../Components/Admin/ConfirmDialog";
import Loader from "../Components/Status/Loader";
import ErrorMessage from "../Components/Status/ErrorMessage";
import { useEquipment } from "../hooks/useEquipment";
import { useCategories } from "../hooks/useCategories";
import { equipmentApi } from "../api";

function AdminEquipmentListPage() {
  const navigate = useNavigate();
  const equipmentState = useEquipment();
  const categoriesState = useCategories();
  const { equipment, loading: equipmentLoading, error: equipmentError, reload: reloadEquipment } = equipmentState;
  const { categories, loading: categoriesLoading, error: categoriesError, reload: reloadCategories } = categoriesState;

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [detailsTarget, setDetailsTarget] = useState(null);
  const [editTarget, setEditTarget] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [saving, setSaving] = useState(false);
  const [actionError, setActionError] = useState("");
  const [notice, setNotice] = useState("");

  const loading = equipmentLoading || categoriesLoading;
  const error = equipmentError || categoriesError;

  useEffect(() => {
    if (!notice) return undefined;
    const timer = setTimeout(() => setNotice(""), 3500);
    return () => clearTimeout(timer);
  }, [notice]);

  const visibleEquipment = useMemo(() => {
    const query = search.trim().toLocaleLowerCase("ru");

    return equipment.filter((item) => {
      const matchesName = !query || item.name.toLocaleLowerCase("ru").includes(query);
      const matchesCategory = category === "all" || item.category === category;
      return matchesName && matchesCategory;
    });
  }, [equipment, search, category]);

  const reload = useCallback(() => {
    reloadEquipment();
    reloadCategories();
  }, [reloadEquipment, reloadCategories]);

  function openEdit(item) {
    setActionError("");
    setEditTarget(item);
  }

  function closeEdit() {
    if (saving) return;
    setEditTarget(null);
    setActionError("");
  }

  function openDelete(item) {
    setActionError("");
    setDeleteTarget(item);
  }

  function closeDelete() {
    if (saving) return;
    setDeleteTarget(null);
    setActionError("");
  }

  async function handleEdit(values) {
    setSaving(true);
    setActionError("");

    try {
      const updated = await equipmentApi.updateEquipment(editTarget.id, values);
      setEditTarget(null);
      setNotice(`Изменения товара «${updated.name}» сохранены.`);
      reloadEquipment();
      return true;
    } catch (err) {
      setActionError(err.message);
      return false;
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return;

    setSaving(true);
    setActionError("");

    try {
      await equipmentApi.deleteEquipment(deleteTarget.id);
      setNotice(`Товар «${deleteTarget.name}» удалён.`);
      setDeleteTarget(null);
      reloadEquipment();
    } catch (err) {
      setActionError(err.message);
    } finally {
      setSaving(false);
    }
  }

  const filtersActive = search.trim() !== "" || category !== "all";
  const emptyText = filtersActive
    ? "По заданным условиям товары не найдены. Измените поисковый запрос или категорию."
    : "Товаров пока нет. Добавьте первую позицию оборудования.";

  return (
    <div>
      <AdminPageHeader
        title="Управление товарами"
        description="Просмотр, поиск и управление позициями оборудования."
      >
        <button
          type="button"
          onClick={() => navigate("/admin/equipment/add")}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-bold text-page transition-colors hover:bg-accent-dim"
        >
          <Plus className="h-4 w-4" />
          Добавить товар
        </button>
      </AdminPageHeader>

      <div className="mt-6 grid gap-3 md:grid-cols-[minmax(0,1fr)_240px]">
        <SearchField
          value={search}
          onChange={setSearch}
          placeholder="Поиск по названию товара"
        />
        <label className="relative block">
          <span className="sr-only">Фильтр по категории</span>
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="min-h-11 w-full appearance-none rounded-lg border border-line bg-card px-3 py-2.5 pr-9 text-base text-ink outline-none transition-colors focus:border-accent sm:text-sm"
          >
            <option value="all">Все категории</option>
            {categories.map((item) => (
              <option key={item.id} value={item.name}>{item.name}</option>
            ))}
          </select>
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-ink-muted">⌄</span>
        </label>
      </div>

      {notice && (
        <p role="status" className="mt-4 rounded-lg border border-accent/40 bg-card px-4 py-2 text-sm text-accent">
          {notice}
        </p>
      )}

      {actionError && !editTarget && !deleteTarget && (
        <p role="alert" className="mt-4 rounded-lg border border-red-400/40 bg-card px-4 py-2 text-sm text-red-400">
          {actionError}
        </p>
      )}

      <div className="mt-4">
        {loading && <Loader text="Загружаем товары…" />}
        {error && <ErrorMessage message={error} onRetry={reload} />}
        {!loading && !error && (
          <>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
              <p>Всего записей: <span className="font-semibold tabular-nums text-ink">{equipment.length}</span></p>
              {filtersActive && <p>Найдено: <span className="font-semibold tabular-nums text-ink">{visibleEquipment.length}</span> из {equipment.length}</p>}
            </div>
            <EquipmentTable
              equipment={visibleEquipment}
              onView={setDetailsTarget}
              onEdit={openEdit}
              onDelete={openDelete}
              emptyText={emptyText}
            />
          </>
        )}
      </div>

      {detailsTarget && (
        <Modal title="Информация о товаре" onClose={() => setDetailsTarget(null)} maxWidth="max-w-xl">
          <EquipmentDetails equipment={detailsTarget} />
        </Modal>
      )}

      {editTarget && (
        <Modal title="Редактирование товара" onClose={closeEdit} maxWidth="max-w-2xl">
          <EquipmentForm
            key={editTarget.id}
            categories={categories}
            initial={editTarget}
            saving={saving}
            serverError={actionError}
            submitLabel="Сохранить изменения"
            onSubmit={handleEdit}
            onCancel={closeEdit}
          />
        </Modal>
      )}

      {deleteTarget && (
        <ConfirmDialog
          title="Удалить товар?"
          message={`Товар «${deleteTarget.name}» будет удалён из списка оборудования. Это действие нельзя отменить.`}
          busy={saving}
          error={actionError}
          onConfirm={handleDelete}
          onCancel={closeDelete}
        />
      )}
    </div>
  );
}

export default AdminEquipmentListPage;
