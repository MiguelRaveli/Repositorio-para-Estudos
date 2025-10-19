import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Botao from "./components/Botao";
import Imagem from "./components/Imagem";

function App() {
  const [estado, setEstado] = useState(false);

  return (
    <>
      <div className="main">
        {estado ? (
          <Imagem src="lampada_acesa.jpg" alt="Lampada Acesa" />
        ) : (
          <Imagem src="lampada_apagada.jpg" alt="Lampada Apagada" />
        )}
        <Botao onClick={() => setEstado(!estado)}>
          {estado ? "Apagar" : "Acender"}
        </Botao>
      </div>
    </>
  );
}

export default App;
