import { Link } from "react-router-dom";
import { headerStyle, headerMenuStyle, navStyle } from "../styles/layout";
import { logoblanco } from "../assets/Img/index";

const Header = () => {
  return (
    <header>
      <section style={headerStyle}>
        <h1>HOUND EXPRESS</h1>
      </section>

      <section style={headerMenuStyle}>
        <img src={logoblanco} alt="HOUND EXPRESS" width={100} />

        <nav style={navStyle}>
          <Link to="/">Home </Link>
          <Link to="/alta">Alta </Link>
          <Link to="/baja">Baja </Link>
          <Link to="/cambios">Cambios </Link>
          <Link to="/consulta">Consulta </Link>
          <Link to="/lista">ListaGuias </Link>
          <Link to="/generalGuias">Estado General</Link>          
        </nav>
      </section>
    </header>
  );
};

export default Header;

