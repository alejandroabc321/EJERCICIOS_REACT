import { useState, useEffect } from 'react';

const Paises = () => {
    const [paises, setPaises] = useState([]);
    const [filtro, setFiltro] = useState('');
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        fetch('https://restcountries.com/v3.1/all?fields=name,capital,flags,population,maps')
            .then(res => res.json())
            .then(data => {
                const paisesOrdenados = data.sort((a, b) => 
                    a.name.common.localeCompare(b.name.common)
                );
                setPaises(paisesOrdenados);
                setCargando(false);
            })
            .catch(error => {
                console.error('Error al obtener países:', error);
                setCargando(false);
            });
    }, []);

    const paisesFiltrados = paises.filter(pais => 
        pais.name.common.toLowerCase().includes(filtro.toLowerCase())
    );

    return (
        <div style={{ fontFamily: "sans-serif", padding: "10px" }}>
            <h1><span style={{ verticalAlign: 'middle' }}>🌐</span> Lista de Países</h1>
            <input 
                type="text" 
                placeholder="Buscar país por nombre" 
                value={filtro} 
                onChange={(e) => setFiltro(e.target.value)} 
                style={{ marginBottom: "10px", width: "100%", padding: "5px" }} 
            />
            {cargando ? (
                <p>Cargando países...</p>
            ) : (
                <ul style={{ listStyleType: "none", padding: "0" }}>
                    {paisesFiltrados.map(pais => (
                        <li key={pais.name.common}>
                            <details>
                                <summary style={{ cursor: "pointer", display: "flex", alignItems: "center", marginBottom: "5px" }}>
                                    <img src={pais.flags.png} alt={`Bandera de ${pais.name.common}`} width="30" height="20" style={{ marginRight: "10px" }} />
                                    {pais.name.common}
                                </summary>
                                <div style={{ marginLeft: "40px" }}>
                                    <p>Capital: {pais.capital}</p>
                                    <p>Población: {pais.population}</p>
                                    <p><a href={pais.maps.googleMaps} target="_blank" rel="noopener noreferrer">Mapa en google</a></p>
                                </div>
                            </details>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default Paises;