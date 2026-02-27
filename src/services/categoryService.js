let categories = [
  { id: 1, name: "Entradas", status: true, description: "Pratos iniciais" },
  { id: 2, name: "Principais", status: true, description: "Pratos principais" },
  { id: 3, name: "Sobremesas", status: true, description: "Doces e sobremesas" },
  { id: 4, name: "Bebidas", status: true, description: "Bebidas em geral" },
  { id: 5, name: "Vegetarianos", status: false, description: "Opções sem carne" }
];

export function getCategories() {
  return categories;
}

export function addCategory(category) {
  const newCategory = {
    ...category,
    id: Date.now()
  };
  categories.push(newCategory);
  return newCategory;
}

export function deleteCategory(id) {
  categories = categories.filter(cat => cat.id !== id);
}

export function updateCategory(updatedCategory) {
  categories = categories.map(cat =>
    cat.id === updatedCategory.id ? updatedCategory : cat
  );
}