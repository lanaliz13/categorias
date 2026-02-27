import { useState } from "react";
import ProductModal from "./ProductModal";

export default function Products({
  categories,
  products,
  setProducts,
  selectedCategory,
  setPage
}) {
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  function addOrUpdateProduct(product) {
    if (editingProduct) {
      const updated = products.map((p) =>
        p === editingProduct ? product : p
      );
      setProducts(updated);
    } else {
      setProducts([...products, product]);
    }

    setEditingProduct(null);
    setShowModal(false);
  }

  function handleEdit(product) {
    setEditingProduct(product);
    setShowModal(true);
  }

  function handleDelete(product) {
    const filtered = products.filter((p) => p !== product);
    setProducts(filtered);
  }

  const filteredProducts = selectedCategory
    ? products.filter((p) => p.category === selectedCategory)
    : products;

  return (
    <>
      <div className="content-header">
        <div>
          <h2>
            Produtos {selectedCategory && `- ${selectedCategory}`}
          </h2>
          <span className="subtitle">
            Produtos da categoria selecionada
          </span>
        </div>

        <div className="header-buttons">
          <button
            className="btn-bk"
            onClick={() => setPage("categorias")}
          >
            Voltar
          </button>

          <button
            className="btn-add"
            onClick={() => {
              setEditingProduct(null);
              setShowModal(true);
            }}
          >
            Adicionar Produto
          </button>
        </div>
      </div>

      <div className="product-list">
        {filteredProducts.length === 0 && (
          <p>Nenhum produto nessa categoria.</p>
        )}

        {filteredProducts.map((prod, index) => (
          <div key={index} className="product-item">
            <div>
              <strong>{prod.name}</strong> | R$ {prod.price}
            </div>

            <div className="product-actions">
              <span
                className="icon edit"
                onClick={() => handleEdit(prod)}
              >
                ✏️
              </span>

              <span
                className="icon delete"
                onClick={() => handleDelete(prod)}
              >
                🗑️
              </span>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <ProductModal
          categories={categories}
          selectedCategory={selectedCategory}
          product={editingProduct}
          onClose={() => {
            setEditingProduct(null);
            setShowModal(false);
          }}
          onSave={addOrUpdateProduct}
        />
      )}
    </>
  );
}