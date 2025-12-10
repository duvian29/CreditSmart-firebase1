import { BrowserRouter, Routes, Route } from "react-router-dom";
import Inicio from "../paginas/inicio.jsx";
import Solicitar from "../paginas/solicitar.jsx";
import Simular from "../paginas/simular.jsx";
import ListaCreditos from "../componentes/ListaCreditos.jsx";
import Solicitudes from "../paginas/Solicitudes.jsx";
import CrearSolicitud from "../paginas/CrearSolicitud.jsx";
import EditarSolicitud from "../paginas/EditarSolicitud.jsx";


export default function AppRouter() {
  return (
    
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/solicitar" element={<Solicitar />} />
        <Route path="/simular" element={<Simular />} />
        <Route path="/creditos" element={<ListaCreditos />} />
        <Route path="/solicitudes" element={<Solicitudes />} />
        <Route path="/crear-solicitud" element={<CrearSolicitud />} />
        <Route path="/editar-solicitud/:id" element={<EditarSolicitud />} />

      </Routes>
    </BrowserRouter>
  );
}
