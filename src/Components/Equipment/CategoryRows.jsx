import CategoryRow from "./CategoryRow";
import { categories } from "../../data/categories";

function CategoryRows() {
  return (
    <>
      {categories.map(({ id, name, icon }) => (
        <CategoryRow key={id} name={name} icon={icon} />
      ))}
    </>
  );
}

export default CategoryRows;