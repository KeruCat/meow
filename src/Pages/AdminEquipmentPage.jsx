import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import AdminPageHeader from "../Components/Admin/AdminPageHeader";
import EquipmentForm from "../Components/Admin/Equipment/EquipmentForm";
import Loader from "../Components/Status/Loader";
import ErrorMessage from "../Components/Status/ErrorMessage";
import { useCategories } from "../hooks/useCategories";
import { equipmentApi } from "../api";

function AdminEquipmentPage() {
  const categoriesState = useCategories();
  const { categories, loading, error, reload } = categoriesState;
  const [saving, setSaving] = useState(false);
  const [serverError, setServerError] = useState("");
  const [createdNotice, setCreatedNotice] = useState("");

  async function handleCreate(values) {
    setSaving(true);
    setServerError("");
    setCreatedNotice("");

    try {
      const created = await equipmentApi.createEquipment(values);
      setCreatedNotice(`Товар «${created.name}» успешно добавлен.`);
      return true;
    } catch (err) {
      setServerError(err.message);
      return false;
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-5">
        <Link
          to="/admin/equipment"
          className="inline-flex items-center gap-2 text-sm text-ink-muted transition-colors hover:text-accent"
        >
          <ArrowLeft className="h-4 w-4" />
          Назад к списку товаров
        </Link>
      </div>

      <AdminPageHeader
        title="Добавить товар"
        description="Создание новой позиции оборудования в каталоге."
      />

      {createdNotice && (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-accent/40 bg-card px-4 py-3 text-sm text-accent">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
            <p role="status">{createdNotice}</p>
          </div>
          <Link to="/admin/equipment" className="font-semibold underline underline-offset-4 hover:text-ink">
            Вернуться к списку
          </Link>
        </div>
      )}

      <div className="mt-6">
        {loading && <Loader text="Загружаем категории…" />}
        {error && <ErrorMessage message={error} onRetry={reload} />}
        {!loading && !error && (
          <EquipmentForm
            categories={categories}
            saving={saving}
            serverError={serverError}
            onSubmit={handleCreate}
          />
        )}
      </div>
    </div>
  );
}

export default AdminEquipmentPage;
