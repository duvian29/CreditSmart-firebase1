import { useState } from "react";
import { addSolicitud } from "../data/firestoreService";
import { useNavigate } from "react-router-dom";

export default function CrearSolicitud() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    nombre: "",
    cedula: "",
    ingresos: "",
    monto: "",
    destino: "",
    estado: "Pendiente",
    fecha: new Date().toISOString(),
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const guardar = async (e) => {
    e.preventDefault();
    await addSolicitud(form);
    navigate("/solicitudes");
  };

  return (
    <div>
      <h2>Crear Solicitud</h2>

      <form onSubmit={guardar}>
        <input 
          type="text"
          name="nombre"
          placeholder="Nombre"
          onChange={handleChange}
          required
        />

        <input 
          type="text"
          name="cedula"
          placeholder="Cédula"
          onChange={handleChange}
          required
        />

        <input 
          type="number"
          name="ingresos"
          placeholder="Ingresos"
          onChange={handleChange}
          required
        />

        <input 
          type="number"
          name="monto"
          placeholder="Monto Solicitado"
          onChange={handleChange}
          required
        />

        <input 
          type="text"
          name="destino"
          placeholder="Destino del Crédito"
          onChange={handleChange}
        />

        <button type="submit">Guardar</button>
      </form>
    </div>
  );
}
