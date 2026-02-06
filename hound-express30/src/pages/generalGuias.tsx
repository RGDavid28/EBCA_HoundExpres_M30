import { useState } from "react";
import {
  listaG,
  productArticleStyle,
  productPStyle,
  buttonEstadoStyle,
} from "../styles/layout";

type Totales = {
  inicial: number;
  transito: number;
  entregado: number;
};

const GeneralGuias = () => {
  const [totales, setTotales] = useState<Totales>({
    inicial: 0,
    transito: 0,
    entregado: 0,
  });

  const obtenerResumen = () => {
    const nuevosTotales: Totales = {
      inicial: 0,
      transito: 0,
      entregado: 0,
    };

    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);

      if (!key) continue;

      try {
        const data = JSON.parse(localStorage.getItem(key) as string);

        if (data && data.estado) {
          if (data.estado === "Inicial") {
            nuevosTotales.inicial++;
          }
          if (data.estado === "En tránsito") {
            nuevosTotales.transito++;
          }
          if (data.estado === "Entregada") {
            nuevosTotales.entregado++;
          }
        }
      } catch (error) {
        console.warn(`Clave ignorada: ${key}`);
      }
    }

    setTotales(nuevosTotales);
  };

  return (
    <main style={listaG}>
      <p>Estado general de las Guías</p>
      <article style={productArticleStyle}>
        <div style={productPStyle}>
          <h1>Panel de Guías por Estado</h1>
          <div>
            <p>Inicial: {totales.inicial}</p>
            <p>Tránsito: {totales.transito}</p>
            <p>Entregado: {totales.entregado}</p>
          </div>
        </div>
      </article>
      
      <button onClick={obtenerResumen} style={buttonEstadoStyle} >
            Obtener resumen
      </button>

    </main>
  );
};

export default GeneralGuias;
