const Tarjeta = ({ persona }) => {
  // `Tarjeta` es el nombre del componente.
  // Recibe un objeto llamado `persona` como `propiedad` (`props`).
  return (
    <div className="card w-50 mt-2" style={{ margin: "0 auto" }}>
      <div className="card-header">
        <h3 className="text-center fw-bold">{persona.nombre}</h3>
      </div>
      <div className="card-body text-center">
        <img src={persona.foto} width="200" height="200" alt={persona.nombre} />
      </div>
      <div className="card-footer">
        <p className="text-center fw-bold">Edad: {persona.edad} años</p>
      </div>
    </div>
  );
};

export default Tarjeta;
// Exporta el componente para que pueda ser usado en otros archivos, como `App.jsx`.