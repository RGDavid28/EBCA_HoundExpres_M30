import { useState } from "react";
import {
  productsStyle,
  productArticleStyle,
  productPStyle,
  labelStyle,
  espinputStyle,
} from "../styles/layout";

interface Guia {
  numeroGuia: string;
  remitente: string;
  destinatario: string;
  origen: string;
  destino: string;
  peso: string;
  fecha: string;
  estado: string;
}

const Alta = () => {
  const [guia, setGuia] = useState<Guia>({
    numeroGuia: "",
    remitente: "",
    destinatario: "",
    origen: "",
    destino: "",
    peso: "",
    fecha: "",
    estado: "",
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (Object.values(guia).some(c => c.trim() === "")) {
      alert("Todos los campos son obligatorios");
      return;
    }

    const llave = guia.numeroGuia;

    if (localStorage.getItem(llave)) {
      alert("La guía ya existe");
      return;
    }

    const { numeroGuia, ...guiaGuardada } = guia;
    localStorage.setItem(llave, JSON.stringify(guiaGuardada));

    alert("Guía registrada con éxito");

    setGuia({
      numeroGuia: "",
      remitente: "",
      destinatario: "",
      origen: "",
      destino: "",
      peso: "",
      fecha: "",
      estado: "",
    });
  };

  return (
    <main style={productsStyle}>
      <article> </article>
      <article style={productArticleStyle}>
        <h1>Alta de Guías</h1>

        <form style={productPStyle} onSubmit={handleSubmit}>
          <div className="field">
            <label style={labelStyle}>Número de Guía</label>
            <input
              value={guia.numeroGuia}
              onChange={e => setGuia({ ...guia, numeroGuia: e.target.value })}
            />
          </div>
          <div className="field">
            <label style={labelStyle}>Remitente</label>
            <input
              value={guia.remitente}
              onChange={e => setGuia({ ...guia, remitente: e.target.value })}
            />
          </div>
          <div className="field">
            <label style={labelStyle}>Destinatario</label>
            <input
              value={guia.destinatario}
              onChange={e => setGuia({ ...guia, destinatario: e.target.value })}
            />
          </div>
          <div className="field">
            <label style={labelStyle}>Origen</label>
            <input
              value={guia.origen}
              onChange={e => setGuia({ ...guia, origen: e.target.value })}
            />
          </div>

          <div className="field">
            <label style={labelStyle}>Destino</label>
            <input
              value={guia.destino}
              onChange={e => setGuia({ ...guia, destino: e.target.value })}
            />
          </div>

          <label style={labelStyle}>Peso</label>
          <input
            type="number"
            value={guia.peso}
            onChange={e => setGuia({ ...guia, peso: e.target.value })}
          />

          <div className="field">
            <label style={labelStyle}>Fecha</label>
            <input
              type="date"
              style={espinputStyle}
              value={guia.fecha}
              onChange={e => setGuia({ ...guia, fecha: e.target.value })}
            />
          </div>
          <div className="field">
            <label style={labelStyle}>Estado</label>
            <select
              style={espinputStyle}
              value={guia.estado}
              onChange={e => setGuia({ ...guia, estado: e.target.value })}
            >
              <option value="">-Seleccione-</option>
              <option value="Inicial">Inicial</option>
              <option value="En tránsito">En tránsito</option>
              <option value="Entregada">Entregada</option>
            </select>
          </div>
          <p> </p>
          <div className="field">
              <p> </p> 
              <button type="submit">Guardar Guía</button>
          </div>    
        </form>
      </article>
      <article> </article>
    </main>
  );
};

export default Alta;



