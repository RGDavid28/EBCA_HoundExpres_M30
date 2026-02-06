
import { useState } from "react";
import {
  productsStyle,
  productArticleStyle,
  productDisplayStyle,
  buttonMargenStyle,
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

const Consulta = () => {
  const [numeroGuia, setNumeroGuia] = useState("");
  const [guiaEncontrada, setGuiaEncontrada] = useState<Guia | null>(null);
  const [mensaje, setMensaje] = useState("");
  const [mostrarOtraGuia, setMostrarOtraGuia] = useState(false);

  const buscarGuia = () => {
    setMensaje("");
    setGuiaEncontrada(null);
    setMostrarOtraGuia(false);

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
    setMostrarOtraGuia(true);
  };

  const otraGuia = () => {
    setNumeroGuia("");
    setGuiaEncontrada(null);
    setMensaje("");
    setMostrarOtraGuia(false);
  };

  return (
    <main style={productsStyle}>
      <div>
        <h2>Consulta de Guía</h2>

        <div>
          <label>Número de la guía:</label>
          <input
            type="text"
            value={numeroGuia}
            onChange={(e) => setNumeroGuia(e.target.value)}
          />
          <button onClick={buscarGuia}>Buscar</button>
        
          {mensaje && (
            <div style={{ marginTop: "10px", color: "red" }}>
              {mensaje}
            </div>
          )}
        </div>
      </div>
      <article style={productArticleStyle}>
        {guiaEncontrada && (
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
      </article>
      <div>
        {mostrarOtraGuia && (
          <button onClick={otraGuia} style={buttonMargenStyle} >
            Otra Guía
          </button>
        )}
      </div>  
    </main>
  );
};

export default Consulta;
