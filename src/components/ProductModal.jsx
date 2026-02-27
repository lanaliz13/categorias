import { useState, useEffect } from "react";

export default function ProductModal({
  onClose,
  onSave,
  categories,
  selectedCategory,
  product
}) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState(
    selectedCategory || ""
  );

  useEffect(() => {
    if (product) {
      setName(product.name);
      setPrice(product.price);
      setCategory(product.category);
    }
  }, [product]);

  function handleSubmit(e) {
    e.preventDefault();
    if (!name || !price || !category) return;

    onSave({ name, price, category });
  }

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>{product ? "Editar Produto" : "Adicionar Produto"}</h3>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Nome"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="number"
            placeholder="Preço"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">Categoria</option>
            {categories.map((cat, index) => (
              <option key={index} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <button type="submit" className="btn-dark">
            {product ? "Salvar Alterações" : "Criar Produto"}
          </button>
        </form>

        <button className="close-btn" onClick={onClose}>
          Fechar
        </button>
      </div>
    </div>
  );
}