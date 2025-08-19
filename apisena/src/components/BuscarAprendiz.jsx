import React, { useEffect, useState } from "react";
import DataTable from "react-data-table-component";

export default function BuscarAprendiz() {
  const [data, setData] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  // filtros individuales
  const [filtroGlobal, setFiltroGlobal] = useState("");
  const [filtroSede, setFiltroSede] = useState("");
  const [filtroPrograma, setFiltroPrograma] = useState("");
  const [filtroEstado, setFiltroEstado] = useState("");

  // columnas de la tabla
  const columnas = [
    { name: "Documento", selector: (row) => row.NUMERO_DOCUMENTO, sortable: true },
    { name: "Nombre", selector: (row) => `${row.NOMBRE} ${row.PRIMER_APELLIDO} ${row.SEGUNDO_APELLIDO}`, sortable: true },
    { name: "Programa", selector: (row) => row.PROGRAMA, sortable: true },
    { name: "Estado Aprendiz", selector: (row) => row.ESTADO_APRENDIZ, sortable: true },
    { name: "Ficha", selector: (row) => row.FICHA, sortable: true },
    { name: "Sede", selector: (row) => row.SEDE, sortable: true },
    { name: "Regional", selector: (row) => row.REGIONAL, sortable: true },
  ];

  // cargar datos del API
  useEffect(() => {
    const fetchData = async () => {
      try {
        const url =
          "https://raw.githubusercontent.com/CesarMCuellarCha/apis/main/SENA-CTPI.matriculados.json";
        const res = await fetch(url);
        if (!res.ok) throw new Error("Error al consultar el API");

        const json = await res.json();
        setData(json);
      } catch (err) {
        setError("Error al cargar los datos");
      } finally {
        setCargando(false);
      }
    };

    fetchData();
  }, []);

  // obtener listas únicas para selects
  const sedesUnicas = [...new Set(data.map((item) => item.SEDE))];
  const programasUnicos = [...new Set(data.map((item) => item.PROGRAMA))];
  const estadosUnicos = [...new Set(data.map((item) => item.ESTADO_APRENDIZ))];

  // aplicar filtros
  const datosFiltrados = data.filter((item) => {
    const cumpleGlobal = Object.values(item).some((valor) =>
      valor?.toString().toLowerCase().includes(filtroGlobal.toLowerCase())
    );

    const cumpleSede = filtroSede ? item.SEDE === filtroSede : true;
    const cumplePrograma = filtroPrograma ? item.PROGRAMA === filtroPrograma : true;
    const cumpleEstado = filtroEstado ? item.ESTADO_APRENDIZ === filtroEstado : true;

    return cumpleGlobal && cumpleSede && cumplePrograma && cumpleEstado;
  });

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Listado de Aprendices</h2>

      {/* Filtro global */}
      <input
        type="text"
        placeholder="Buscar en todos los campos..."
        value={filtroGlobal}
        onChange={(e) => setFiltroGlobal(e.target.value)}
        style={{
          padding: "8px",
          marginBottom: "15px",
          width: "300px",
          display: "block",
        }}
      />

      {/* Filtros individuales */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "15px" }}>
        <select value={filtroSede} onChange={(e) => setFiltroSede(e.target.value)}>
          <option value="">Todas las Sedes</option>
          {sedesUnicas.map((sede) => (
            <option key={sede} value={sede}>
              {sede}
            </option>
          ))}
        </select>

        <select value={filtroPrograma} onChange={(e) => setFiltroPrograma(e.target.value)}>
          <option value="">Todos los Programas</option>
          {programasUnicos.map((prog) => (
            <option key={prog} value={prog}>
              {prog}
            </option>
          ))}
        </select>

        <select value={filtroEstado} onChange={(e) => setFiltroEstado(e.target.value)}>
          <option value="">Todos los Estados</option>
          {estadosUnicos.map((est) => (
            <option key={est} value={est}>
              {est}
            </option>
          ))}
        </select>
      </div>

      {cargando ? (
        <p>Cargando datos...</p>
      ) : error ? (
        <p style={{ color: "red" }}>{error}</p>
      ) : (
        <DataTable
          columns={columnas}
          data={datosFiltrados}
          pagination
          highlightOnHover
          striped
          persistTableHead
        />
      )}
    </div>
  );
}
