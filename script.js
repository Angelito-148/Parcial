const obtenerValorInput = () => {
    let inputTexto = document.getElementById("input_equipo");
    let valor =inputTexto.value;
    peticionApi(valor);
}

const peticionApi = (equipo) => {
    const baseUrl = "https://www.thesportsdb.com/api/v1/json/123";
    const endpoint = `/searchteams.php?t=${equipo}`;
    const url = `${baseUrl}${endpoint}`;

    axios.get(url)
        .then((res) => printData(res.data))
        .catch((err) => console.error(err));
};




const printData = (data) => {
    let respuesta = document.getElementById("show-info");
    respuesta.innerHTML = `
        <h2>Equipo: <h3>${data.teams[0].strTeam}</h3></h2>
        <h2>Estadio: <h3>${data.teams[0]['strStadium']}</h3></h2>
        <h2>Capacidad: <h3>${data.teams[0]['intStadiumCapacity']}</h3></h2>
        <h1><img src="${data.teams[0]['strBadge']}" alt="Escudo de ${data.teams[0].strTeam}" width=100px></h1>
        
    `;
    
}

