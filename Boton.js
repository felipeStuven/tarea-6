import { useEffect, useState } from "react";

function Boton() {
  const [modoOscuro, setModoOscuro] = useState(false);

  // Este efecto cambia el fondo y el color de texto del body
  useEffect(() => {
    document.body.style.backgroundColor = modoOscuro ? "#1a1a1a" : "#ffffff"
    document.body.style.color = modoOscuro ? "#f0f0f0" : "#000000"
  }, [modoOscuro])

  return (
    <button
      onClick={() => setModoOscuro(!modoOscuro)}
      style={{
        background: modoOscuro ? "#4b0082" : "#e0e0e0",
        color: modoOscuro ? "white" : "black",
        border: "none",
        padding: "10px 20px",
        borderRadius: "10px",
        cursor: "pointer",
        transition: "all 0.3s ease",
      }}
    >
      {modoOscuro ? "Modo nocturno" : "Modo diurno"}
    </button>
  )
}

export default Boton;
