import { getIcon } from "../data/categoryIcons";

function CategoryIcon({ name, className }) {
  const Icon = getIcon(name);

  return <Icon className={className} />;
}

export default CategoryIcon;