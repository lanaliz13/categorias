import { useState } from "react";
import "./App.css";
import Sidebar from "./components/SidebarTemp";
import CategoryGrid from "./components/CategoryGrid";
import CategoryModal from "./components/CategoryModal";
import RemoveCategoryModal from "./components/RemoveCategoryModal";
import Products from "./components/Products";

function App() {
  const [page, setPage] = useState("categorias");

  const [categories, setCategories] = useState([
    "Entradas",
    "Principais",
    "Sobremesas",
    "Bebidas"
  ]);

  const [products, setProducts] = useState([]);

  const [selectedCategory, setSelectedCategory] = useState(null);

  const [showAddModal, setShowAddModal] = useState(false);
  const [showRemoveModal, setShowRemoveModal] = useState(false);

  function addCategory(name) {
    setCategories([...categories, name]);
    setShowAddModal(false);
  }

  function removeCategory(name) {
    setCategories(categories.filter(cat => cat !== name));
  }

  return (
    <div className="layout">
      <Sidebar setPage={setPage} />

      <div className="content">
        {page === "categorias" && (
          <>
            <div className="content-header">
              <div>
                <h2>Categorias</h2>
                <span className="subtitle">Clique para ver os produtos</span>
              </div>

              <div className="header-buttons">
                <button
                  className="btn-danger"
                  onClick={() => setShowRemoveModal(true)}
                >
                  Remover Categoria
                </button>

                <button
                  className="btn-success"
                  onClick={() => setShowAddModal(true)}
                >
                  Adicionar Categoria
                </button>
              </div>
            </div>

            <CategoryGrid
              categories={categories}
              setPage={setPage}
              setSelectedCategory={setSelectedCategory}
            />
          </>
        )}

        {page === "produtos" && (
          <Products
            categories={categories}
            products={products}
            setProducts={setProducts}
            selectedCategory={selectedCategory}
            setPage={setPage}
          />
        )}
      </div>

      {showAddModal && (
        <CategoryModal
          onClose={() => setShowAddModal(false)}
          onSave={addCategory}
        />
      )}

      {showRemoveModal && (
        <RemoveCategoryModal
          categories={categories}
          onClose={() => setShowRemoveModal(false)}
          onRemove={removeCategory}
        />
      )}
    </div>
  );
}

export default App;