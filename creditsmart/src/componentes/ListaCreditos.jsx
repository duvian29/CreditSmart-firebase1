import { useEffect, useState } from "react";
import { getCreditos, deleteCredito } from "../data/firestoreService";

function ListaCreditos() {
  const [creditos, setCreditos] = useState([]);
  const [loading, setLoading] = useState(true);

  const cargarCreditos = async () => {
    try {
      const data = await getCreditos();
      setCreditos(data);
      setLoading(false);
    } catch (error) {
      console.error("Error cargando créditos:", error);
    }
  };

  useEffect(() => {
    cargarCreditos();
  }, []);

  const eliminar = async (id) => {
    if (!confirm("¿Eliminar este crédito?")) return;
    await deleteCredito(id);
    cargarCreditos();
  };

  if (loading) return <p>Cargando créditos...</p>;

  return (
    <div>
      <h2>Lista de Créditos</h2>

      {creditos.length === 0 ? (
        <p>No hay créditos registrados.</p>
      ) : (
        <ul>
          {creditos.map((item) => (
            <li key={item.id}>
              <strong>{item.nombre}</strong> — ${item.monto}
              <button onClick={() => eliminar(item.id)} style={{ marginLeft:10 }}>
                Eliminar
              </button>
              <button style={{ marginLeft:10 }}>Editar</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ListaCreditos;
