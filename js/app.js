fetch("https://pokeapi.co/api/v2/pokemon/94")
    .then(respuesta => respuesta.json())
    .then(pokemon => {
        console.log("Nombre:", pokemon.name);
        console.log("Peso:", pokemon.weight);
    })
    .catch(error => console.log(error));
