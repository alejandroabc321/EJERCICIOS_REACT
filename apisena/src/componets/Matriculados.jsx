import React, { useState } from "react";

export default function BuscarAprendiz() {
  const [documento, setDocumento] = useState("");
  const [resultado, setResultado] = useState(null);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");

  const buscarAprendiz = async () => {
    if (!documento.trim()) {
      setError("Por favor ingresa un número de documento.");
      return;
    }
    setError("");
    setCargando(true);
    setResultado(null);

    try {
      // URL del API
      const url =
        "https://raw.githubusercontent.com/CesarMCuellarCha/apis/main/SENA-CTPI.matriculados.json";

      const res = await fetch(url);
      if (!res.ok) throw new Error("Error al consultar el API");

      const data = await res.json();

      // Buscar el aprendiz por documento
      const aprendiz = data.find(
        (item) => item.NUMERO_DOCUMENTO.toString() === documento.trim()
      );

      if (aprendiz) {
        setResultado(aprendiz);
      } else {
        setError("No se encontró ningún aprendiz con ese documento.");
      }
    } catch (err) {
      setError("Error al conectar con el servidor.");
    } finally {
      setCargando(false);
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Buscar Aprendiz</h2>
      <input
        type="text"
        placeholder="Número de documento"
        value={documento}
        onChange={(e) => setDocumento(e.target.value)}
        style={{ padding: "8px", marginRight: "10px" }}
      />
      <button onClick={buscarAprendiz} style={{ padding: "8px 15px" }}>
        Buscar
      </button>

      {cargando && <p>Cargando datos...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {resultado && (
        <div style={{ marginTop: "20px" }}>
          <h3>Resultado:</h3>
          <p>
            <b>Nombre:</b> {resultado.NOMBRE} {resultado.PRIMER_APELLIDO}{" "}
            {resultado.SEGUNDO_APELLIDO}
          </p>
          <p>
            <b>Programa:</b> {resultado.PROGRAMA}
          </p>
          <p>
            <b>Estado:</b> {resultado.ESTADO_APRENDIZ}
          </p>
        </div>
      )}
    </div>
  );
}
