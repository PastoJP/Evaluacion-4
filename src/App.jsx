import { useState } from "react";
import CineEstrella from "./components/CineEstrella";
import TarjetaDePelicula from "./components/TarjetaDePelicula";

function App() {
  const [entradas, setEntradas] = useState(2);

  return (
    <div style={{ padding: "2rem", maxWidth: "480px", margin: "0 auto" }}>
      <CineEstrella />

      <div style={{ marginBottom: "1rem" }}>
        <label>N° de entradas: </label>
        <input
          type="number"
          min="0"
          value={entradas}
          onChange={(e) => setEntradas(Number(e.target.value))}
        />
      </div>

      <TarjetaDePelicula entradas={entradas} />
    </div>
  );
}

export default App;