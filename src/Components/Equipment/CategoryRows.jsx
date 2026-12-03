import CategoryRow from "./CategoryRow";

function CategoryRows({ equipment = [], categories = [] }) {
  return (
    <>
      {categories.map((category) => (
        <CategoryRow
          key={category.id}
          name={category.name}
          icon={category.icon}
          equipment={equipment}
        />
      ))}
    </>
  );
}

export default CategoryRows;
