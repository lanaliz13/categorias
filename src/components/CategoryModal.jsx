import { useState } from "react";

export default function CategoryModal({ onClose, onSave }) {
  const [name, setName] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!name) return;
    onSave(name);
  }

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>Nova Categoria</h3>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Nome"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <button type="submit" className="btn-dark">
            Criar Categoria
          </button>
        </form>

        <button className="close-btn" onClick={onClose}>
          Fechar
        </button>
      </div>
    </div>
  );
}