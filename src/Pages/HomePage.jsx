import Hero from "../Components/Hero/Hero";
import Features from "../Components/Features/Features";
import CategoryRows from "../Components/Equipment/CategoryRows";
import Loader from "../Components/Status/Loader";
import ErrorMessage from "../Components/Status/ErrorMessage";
import { useEquipment } from "../hooks/useEquipment";
import { useCategories } from "../hooks/useCategories";

function HomePage() {
  const equipmentState = useEquipment();
  const categoriesState = useCategories();
  const { equipment } = equipmentState;
  const { categories } = categoriesState;

  const loading = equipmentState.loading || categoriesState.loading;
  const error = equipmentState.error || categoriesState.error;

  function reload() {
    equipmentState.reload();
    categoriesState.reload();
  }

  return (
    <>
      <Hero categories={categories} equipmentCount={loading ? "—" : equipment.length} />
      <Features />

      {loading && <Loader />}
      {error && <ErrorMessage message={error} onRetry={reload} />}
      {!loading && !error && (
        <CategoryRows equipment={equipment} categories={categories} />
      )}
    </>
  );
}

export default HomePage;
