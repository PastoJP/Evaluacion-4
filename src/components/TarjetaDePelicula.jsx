function TarjetaDePelicula({ entradas }) {
  const precioPorEntrada = 5000;
  const total = precioPorEntrada * entradas;

  return (
    <div style={{ border: "1px solid #ddd", borderRadius: "8px", overflow: "hidden", maxWidth: "400px" }}>
      <img
        src="https://upload.wikimedia.org/wikipedia/en/1/13/Toy_Story.jpg"
        alt="Toy Story"
        style={{ width: "100%", height: "220px", objectFit: "cover" }}
      />
      <div style={{ padding: "1rem" }}>
        <h2>Toy Story</h2>
        <p>Precio por entrada: ${precioPorEntrada.toLocaleString("es-CL")}</p>
        <p>Entradas: {entradas}</p>
        <p><strong>Total a pagar: ${total.toLocaleString("es-CL")}</strong></p>
      </div>
    </div>
  );
}

export default TarjetaDePelicula;