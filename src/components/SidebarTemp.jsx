export default function SidebarTemp({ setPage }) {
  return (
    <div className="sidebar">
      <div className="profile">
        <div className="avatar"></div>
        <h3>Gerente</h3>
        <span>Francisco</span>
      </div>

      <nav>
        <ul>
          <li onClick={() => setPage("categorias")}>
            Categorias
          </li>

          <li onClick={() => setPage("produtos")}>
            Produtos
          </li>
        </ul>
      </nav>
    </div>
  );
}