function Filtros({ filtro, setFiltro }) {
  return (
    <div style={{ margin: "20px 0" }}>
      <button onClick={() => setFiltro("todas")}>
        Todas
      </button>

      <button onClick={() => setFiltro("ativas")}>
        Ativas
      </button>

      <button onClick={() => setFiltro("concluidas")}>
        Concluídas
      </button>
    </div>
  );
}

export default Filtros;