import { useState } from "react";
import {
  productsStyle,
  productArticleStyle,
  productPStyle,
  labelStyle,
  buttonMargenStyle,
} from "../styles/layout";

type Guia = {
  remitente: string;
  destinatario: string;
  origen: string;
  destino: string;
  peso: string;
  fecha: string;
  estado: string;
};

const guiaVacia: Guia = {
  remitente: "",
  destinatario: "",
  origen: "",
  destino: "",
  peso: "",
  fecha: "",
  estado: "",
};

const Cambios = () => {
  const [numeroGuia, setNumeroGuia] = useState("");
  const [guiaActual, setGuiaActual] = useState<string | null>(null);
  const [guia, setGuia] = useState<Guia>(guiaVacia);
  const [mensaje, setMensaje] = useState("");
  const [mostrarFormulario, setMostrarFormulario] = useState(false);

  const buscarGuia = () => {
    setMensaje("");

    if (numeroGuia.trim() === "") {
      setMensaje("⚠️ Ingrese un número de guía.");
      return;
    }

    const datos = localStorage.getItem(numeroGuia);

    if (!datos) {
      setMostrarFormulario(false);
      setMensaje("❌ La guía no existe.");
      return;
    }

    const guiaData: Guia = JSON.parse(datos);
    setGuiaActual(numeroGuia);
    setGuia(guiaData);
    setMostrarFormulario(true);
  };

  const guardarCambios = () => {
    const todosConValor = Object.values(guia).every(
      (valor) => valor !== ""
    );

    if (!todosConValor) {
      setMensaje("⚠️ Todos los campos son obligatorios.");
      return;
    }

    if (guiaActual) {
      localStorage.setItem(guiaActual, JSON.stringify(guia));
      setMostrarFormulario(false);
      setMensaje("✅ Cambios guardados exitosamente.");
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setGuia({ ...guia, [name]: value });
  };

  return (
    <main style={productsStyle}>
      
      <div>
        <h1>Modificación de guía</h1>

        <label>Número de Guía:</label>
        <input
          type="text"
          value={numeroGuia}
          onChange={(e) => setNumeroGuia(e.target.value)}
        />
        <button onClick={buscarGuia}>Buscar</button>

        {mensaje && <p>{mensaje}</p>}
      </div>

      <article style={productArticleStyle}>

        {mostrarFormulario && (
          <>
            <h3>Detalle de la Guía</h3>
            <div style={productPStyle} >
              <div>
                <label style={labelStyle} >Remitente</label>
                <input
                  name="remitente"
                  value={guia.remitente}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label style={labelStyle} >Destinatario</label>
                <input
                  name="destinatario"
                  value={guia.destinatario}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label style={labelStyle}  >Origen</label>
                <input
                  name="origen"
                  value={guia.origen}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label style={labelStyle}>Destino</label>
                <input
                  name="destino"
                  value={guia.destino}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label style={labelStyle} >Peso (kg)</label>
                <input
                  type="number"
                  name="peso"
                  value={guia.peso}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label style={labelStyle} >Fecha</label>
                <input
                  type="date"
                  name="fecha"
                  value={guia.fecha}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label style={labelStyle} >Estado</label>
                <select
                  name="estado"
                  value={guia.estado}
                  onChange={handleChange}
                >
                  <option value="">-Seleccione-</option>
                  <option value="Inicial">Inicial</option>
                  <option value="En tránsito">En tránsito</option>
                  <option value="Entregada">Entregada</option>
                </select>
              </div>
            </div>
          </>
        )}
      </article>
      <div>
        <p> </p>
        <p> </p>
        {mostrarFormulario && (
          <button onClick={guardarCambios} style={buttonMargenStyle}>
            Guardar Cambios
          </button> 
        )}
      </div>  

    </main>
  );
};

export default Cambios;
