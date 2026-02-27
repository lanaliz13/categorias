import { useState, useEffect } from "react";

export default function CategoryForm({ onSave, editingCategory }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState(true);

  useEffect(() => {
    if (editingCategory) {
      setName(editingCategory.name);
      setDescription(editingCategory.description);
      setStatus(editingCategory.status);
    }
  }, [editingCategory]);

  function handleSubmit(e) {
    e.preventDefault();

    const categoryData = {
      id: editingCategory?.id,
      name,
      description,
      status
    };

    onSave(categoryData);

    setName("");
    setDescription("");
    setStatus(true);
  }

  return (
    <form onSubmit={handleSubmit} className="form">
      <input
        type="text"
        placeholder="Category name"
        value={name}
        onChange={e => setName(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={e => setDescription(e.target.value)}
      />

      <select value={status} onChange={e => setStatus(e.target.value === "true")}>
        <option value="true">Active</option>
        <option value="false">Inactive</option>
      </select>

      <button type="submit">
        {editingCategory ? "Update Category" : "Add Category"}
      </button>
    </form>
  );
}