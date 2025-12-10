import { useEffect, useState } from "react";
import { getDoc, doc } from "firebase/firestore";
import { db } from "../firebase";
import { updateSolicitud } from "../data/firestoreService";
import { useParams, useNavigate } from "react-router-dom";
import "./editarSolicitud.css";

export default function EditarSolicitud() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(null);

  useEffect(() => {
    const cargar = async () => {
      const ref = doc(db, "solicitudes", id);
      const snap = await getDoc(ref);
      setForm(snap.data());
    };
    cargar();
  }, [id]);

  if (!form) return <p>Cargando...</p>;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const guardar = async (e) => {
    e.preventDefault();
    await updateSolicitud(id, form);
    navigate("/solicitudes");
  };

  return (
    <div className="editar-container">
      <h2>Editar Solicitud</h2>

      <form onSubmit={guardar}>

        <div className="editar-grupo">
          <label>Nombre</label>
          <input
            type="text"
            name="nombre"
            value={form.nombre}
            onChange={handleChange}
          />
        </div>

        <div className="editar-grupo">
          <label>Cédula</label>
          <input
            type="text"
            name="cedula"
            value={form.cedula}
            onChange={handleChange}
          />
        </div>

        <div className="editar-grupo">
          <label>Ingresos</label>
          <input
            type="number"
            name="ingresos"
            value={form.ingresos}
            onChange={handleChange}
          />
        </div>

        <div className="editar-grupo">
          <label>Monto Solicitado</label>
          <input
            type="number"
            name="monto"
            value={form.monto}
            onChange={handleChange}
          />
        </div>

        <div className="editar-grupo">
          <label>Destino del Crédito</label>
          <input
            type="text"
            name="destino"
            value={form.destino}
            onChange={handleChange}
          />
        </div>

        <div className="editar-grupo">
          <label>Estado</label>
          <select name="estado" value={form.estado} onChange={handleChange}>
            <option value="Pendiente">Pendiente</option>
            <option value="Aprobado">Aprobado</option>
            <option value="Rechazado">Rechazado</option>
          </select>
        </div>

        <button className="editar-boton" type="submit">
          Actualizar
        </button>

      </form>
    </div>
  );
}
