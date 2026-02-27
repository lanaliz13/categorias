export default function CategoryGrid({
  categories,
  setPage,
  setSelectedCategory
}) {
  function handleClick(cat) {
    setSelectedCategory(cat);
    setPage("produtos");
  }

  return (
    <div className="category-container">
      {categories.map((cat, index) => (
        <div
          key={index}
          className="category-box"
          onClick={() => handleClick(cat)}
          style={{ cursor: "pointer" }}
        >
          <h3>{cat}</h3>
        </div>
      ))}
    </div>
  );
}