import { FaTrash, FaEdit } from "react-icons/fa";

export default function CategoryCard({ category, onDelete, onEdit }) {
  return (
    <div className="card">
      <h3>{category.name}</h3>
      <p>{category.description}</p>
      <p>Status: {category.status ? "Active" : "Inactive"}</p>

      <div className="card-buttons">
        <button onClick={() => onEdit(category)}>
          <FaEdit />
        </button>
        <button onClick={() => onDelete(category.id)}>
          <FaTrash />
        </button>
      </div>
    </div>
  );
}