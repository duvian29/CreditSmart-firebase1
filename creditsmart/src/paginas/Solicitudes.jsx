// src/paginas/Solicitudes.jsx
import { useEffect, useState } from "react";
import { getSolicitudes, deleteSolicitud } from "../data/firestoreService";
import { useNavigate } from "react-router-dom";
import "./Solicitudes.css";


export default function Solicitudes() {
  const [solicitudes, setSolicitudes] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const cargar = async () => {
    const data = await getSolicitudes();
    setSolicitudes(data);
    setLoading(false);
  };

  useEffect(() => {
    cargar();
  }, []);

  const eliminar = async (id) => {
    if (!confirm("¿Eliminar solicitud?")) return;
    await deleteSolicitud(id);
    cargar();
  };

  if (loading) return <p>Cargando solicitudes...</p>;

  return (
  <div className="solicitudes-container">
    <h2>Solicitudes Registradas</h2>

    {solicitudes.length === 0 ? (
      <p>No hay solicitudes.</p>
    ) : (
      <ul className="solicitudes-lista">
        {solicitudes.map((s) => (
          <li key={s.id} className="solicitud-item">
            <div className="solicitud-info">
              <strong>{s.nombre}</strong> pidió <strong>${s.monto}</strong> — 
              Estado: <b>{s.estado}</b>
            </div>

            <div className="solicitud-botones">
              <button 
                className="btn-editar"
                onClick={() => navigate(`/editar-solicitud/${s.id}`)}
              >
                Editar
              </button>

              <button 
                className="btn-eliminar"
                onClick={() => eliminar(s.id)}
              >
                Eliminar
              </button>
            </div>
          </li>
        ))}
      </ul>
    )}
  </div>
);

}
