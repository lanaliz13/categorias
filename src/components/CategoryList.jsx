import CategoryCard from "./CategoryCard";

export default function CategoryList({ categories, onDelete, onEdit }) {
  return (
    <div className="list">
      {categories.map(category => (
        <CategoryCard
          key={category.id}
          category={category}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
}