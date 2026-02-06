import { useState } from "react";
import {
  productsStyle,
  productArticleStyle,
  productPStyle,
  productDisplayStyle,
} from "../styles/layout";

interface Guia {
  remitente: string;
  destinatario: string;
  origen: string;
  destino: string;
  peso: string;
  fecha: string;
  estado: string;
}

const Baja = () => {
  const [numeroGuia, setNumeroGuia] = useState("");
  const [guiaEncontrada, setGuiaEncontrada] = useState<Guia | null>(null);
  const [llaveActual, setLlaveActual] = useState("");
  const [mensaje, setMensaje] = useState("");

  const buscarGuia = () => {
    setMensaje("");
    setGuiaEncontrada(null);

    if (!numeroGuia.trim()) {
      setMensaje("⚠️ Ingresa un número de guía.");
      return;
    }

    const guia = localStorage.getItem(numeroGuia.trim());

    if (!guia) {
      setMensaje("❌ La guía no existe.");
      return;
    }

    const guiaParseada: Guia = JSON.parse(guia);
    setGuiaEncontrada(guiaParseada);
    setLlaveActual(numeroGuia.trim());
  };

  const eliminarGuia = () => {
    if (!guiaEncontrada || !llaveActual) return;

    localStorage.removeItem(llaveActual);
    setGuiaEncontrada(null);
    setLlaveActual("");
    setMensaje("✅ La guía fue eliminada correctamente.");
  };

  return (
    <main style={productsStyle}>

      <div>
          <h2>Baja de Guía</h2>

          <label>Número de la guía:</label>
          <input
            type="text"
            value={numeroGuia}
            onChange={(e) => setNumeroGuia(e.target.value)}
          />
          <button onClick={buscarGuia}>Buscar</button>

          {mensaje && <p>{mensaje}</p>}
          
      </div>
      
      <article>
        <div>
          {guiaEncontrada && (
//            productPStyle o productPStyle
            <div style={productDisplayStyle}>
              <h3>Detalle de la Guía</h3>
              <p><strong>Remitente:</strong> {guiaEncontrada.remitente}</p>
              <p><strong>Destinatario:</strong> {guiaEncontrada.destinatario}</p>
              <p><strong>Origen:</strong> {guiaEncontrada.origen}</p>
              <p><strong>Destino:</strong> {guiaEncontrada.destino}</p>
              <p><strong>Peso:</strong> {guiaEncontrada.peso}</p>
              <p><strong>Fecha:</strong> {guiaEncontrada.fecha}</p>
              <p><strong>Estado:</strong> {guiaEncontrada.estado}</p>

            </div>
          )}
        </div>  
      </article>
      <div>
        <p> </p>
        <p> </p> 
       {guiaEncontrada && (
          <button onClick={eliminarGuia}>Eliminar Guía</button>
        )} 
      </div>
    </main>
  );
};

export default Baja;
