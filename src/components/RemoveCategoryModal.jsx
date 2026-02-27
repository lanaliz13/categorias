export default function RemoveCategoryModal({
  categories,
  onClose,
  onRemove
}) {
  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>Remover Categoria</h3>

        {categories.map((cat, index) => (
          <div key={index} className="remove-item">
            <span>{cat}</span>
            <button onClick={() => onRemove(cat)}>🗑</button>
          </div>
        ))}

        <button className="btn-dark" onClick={onClose}>
          Fechar
        </button>
      </div>
    </div>
  );
}