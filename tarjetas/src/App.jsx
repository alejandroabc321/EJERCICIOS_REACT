import Tarjeta from './ejerComponente2';
// Importa el componente `Tarjeta` que acabas de crear.

const App = () => {
  const personas = [
    // Define un array de objetos con los datos de las personas.
    // Cada objeto tiene `nombre`, `edad` y `foto`.
  { nombre: "Pestroski", edad: 65, foto: "/imagenes/img3.jpg" },
  { nombre: "Uuuuuribe", edad: 73, foto: "/imagenes/img2.jpg" },
  { nombre: "pablito", edad: 44, foto: "/imagenes/img1.jpg" },
  ];

  return (
    <>
      <h1 className="text-center fw-bold">LISTA DUEÑOS DE COLOMBIA</h1>
      {personas.map((persona, index) => (
          <Tarjeta key={index} persona={persona} />
        ))}
    </>
  );
};

export default App;
// Exporta el componente `App` para que `main.jsx` lo pueda renderizar.