function recomendar(){
    const nombre = document.getElementById("nombre").value;
    const edad = document.getElementById("edad").value;
    const accion = document.getElementById("accion").value;
    const comedia = document.getElementById("comedia").value;
    const drama = document.getElementById("drama").value;
    const cf = document.getElementById("cf").value;
    const terror = document.getElementById("terror").value;

    const generos = {Accion: accion, Comedia: comedia, Drama: drama, CienciaFiccion: cf, Terror: terror};

    let generoFavorito = "";
    let puntuacionMax = 0;

    for (let genero in generos) {
        if (parseInt(generos[genero]) > puntuacionMax) {
            puntuacionMax = parseInt(generos[genero]);
            generoFavorito = genero;
        }
    }

    let recomendacion = "";

    const peliculas = "";

    if (edad >= 18){
        peliculas = {
            Accion: ["John Wick", "Mad Max: Furia en el camino", "Rápidos y Furiosos", "Gladiador", "El Transportador", "Duro de Matar", "Terminator", "Matrix", "300", "Venganza", "El Justiciero", "Transformers", "El Hombre de Acero", "Capitán América: El Soldado del Invierno", "Top Gun: Maverick", "Búsqueda Implacable", "Jack Reacher", "Kingsman: El Servicio Secreto", "El Protegido", "Sicario"],
            Comedia: ["¿Qué pasó ayer?", "Son como niños", "Scary Movie", "Supercool", "La Máscara", "Ace Ventura", "Un espía y medio", "Mi pobre angelito", "Click: perdiendo el control", "Una esposa de mentira", "Norbit", "Ted", "Papá por siempre", "Los Cazafantasmas", "Zoolander", "Una noche en el museo", "Legalmente rubia", "El dictador", "Pixels", "Dos tontos muy tontos"],
            Drama: ["The Shawshank Redemption", "Forrest Gump", "The Green Mile", "Titanic", "A Beautiful Mind", "The Pursuit of Happyness", "Fight Club", "The Social Network", "Joker", "Whiplash", "Good Will Hunting", "12 Years a Slave", "The Pianist", "American Beauty", "Manchester by the Sea"],
            CienciaFiccion: ["Interstellar", "Inception", "The Matrix", "Avatar", "Blade Runner 2049", "The Martian", "Star Wars: A New Hope", "Jurassic Park", "Ready Player One", "Gravity", "Edge of Tomorrow", "Elysium", "District 9", "Ex Machina", "Pacific Rim"],
            Terror: ["The Conjuring", "Insidious", "The Exorcist", "A Nightmare on Elm Street", "Halloween", "The Texas Chainsaw Massacre", "It", "Hereditary", "The Ring", "Annabelle", "Paranormal Activity", "Sinister", "The Nun", "The Babadook", "Saw"]
        };
    }else if(edad < 18){
        peliculas = {
            Accion: ["John Wick"],
            Comedia: ["¿Qué pasó ayer?", "Son como niños", "Scary Movie", "Supercool", "La Máscara", "Ace Ventura", "Un espía y medio", "Mi pobre angelito", "Click: perdiendo el control", "Una esposa de mentira", "Norbit", "Ted", "Papá por siempre", "Los Cazafantasmas", "Zoolander", "Una noche en el museo", "Legalmente rubia", "El dictador", "Pixels", "Dos tontos muy tontos"],
            Drama: ["The Shawshank Redemption", "Forrest Gump", "The Green Mile", "Titanic", "A Beautiful Mind", "The Pursuit of Happyness", "Fight Club", "The Social Network", "Joker", "Whiplash", "Good Will Hunting", "12 Years a Slave", "The Pianist", "American Beauty", "Manchester by the Sea"],
            CienciaFiccion: ["Interstellar", "Inception", "The Matrix", "Avatar", "Blade Runner 2049", "The Martian", "Star Wars: A New Hope", "Jurassic Park", "Ready Player One", "Gravity", "Edge of Tomorrow", "Elysium", "District 9", "Ex Machina", "Pacific Rim"],
            Terror: ["The Conjuring", "Insidious", "The Exorcist", "A Nightmare on Elm Street", "Halloween", "The Texas Chainsaw Massacre", "It", "Hereditary", "The Ring", "Annabelle", "Paranormal Activity", "Sinister", "The Nun", "The Babadook", "Saw"]
        };
    }else if (edad == ""){
        console.log("Ingrese su edad")
    }

    const peliculasDelGenero = peliculas[generoFavorito];
    recomendacion = peliculasDelGenero[Math.floor(Math.random() * peliculasDelGenero.length)];

    document.getElementById("resultado").innerHTML =
        `${nombre}, tu genero favorito es: <b> ${generoFavorito} </b> así que te recomendamos ver <b>${recomendacion}</b>`;
}

const usuarios = {
    Ana:   {Accion:5, Comedia:5, Drama:1, CienciaFiccion:4, Terror:1},
    Luis:  {Accion:1, Comedia:5, Drama:2, CienciaFiccion:1, Terror:2},
    Marta: {Accion:2, Comedia:1, Drama:5, CienciaFiccion:2, Terror:1},
    Juan:  {Accion:4, Comedia:2, Drama:1, CienciaFiccion:5, Terror:1},
    Sara:  {Accion:1, Comedia:3, Drama:2, CienciaFiccion:1, Terror:5}
};

function ver(){
    const nombre = document.getElementById("usuario").value;
    const datosUsuario = usuarios[nombre];

    let generoFavorito = "";
    let puntuacionMax = 0;

    for (let genero in datosUsuario) {
        if (datosUsuario[genero] > puntuacionMax) {
            puntuacionMax = datosUsuario[genero];
            generoFavorito = genero;
        }
    }

    const peliculas = {
        Accion: ["John Wick", "Mad Max: Furia en el camino", "Rápidos y Furiosos", "Gladiador", "El Transportador", "Duro de Matar", "Terminator", "Matrix", "300", "Venganza", "El Justiciero", "Transformers", "El Hombre de Acero", "Capitán América: El Soldado del Invierno", "Top Gun: Maverick", "Búsqueda Implacable", "Jack Reacher", "Kingsman: El Servicio Secreto", "El Protegido", "Sicario"],
        Comedia: ["¿Qué pasó ayer?", "Son como niños", "Scary Movie", "Supercool", "La Máscara", "Ace Ventura", "Un espía y medio", "Mi pobre angelito", "Click: perdiendo el control", "Una esposa de mentira", "Norbit", "Ted", "Papá por siempre", "Los Cazafantasmas", "Zoolander", "Una noche en el museo", "Legalmente rubia", "El dictador", "Pixels", "Dos tontos muy tontos"],
        Drama: ["The Shawshank Redemption", "Forrest Gump", "The Green Mile", "Titanic", "A Beautiful Mind", "The Pursuit of Happyness", "Fight Club", "The Social Network", "Joker", "Whiplash", "Good Will Hunting", "12 Years a Slave", "The Pianist", "American Beauty", "Manchester by the Sea"],
        CienciaFiccion: ["Interstellar", "Inception", "The Matrix", "Avatar", "Blade Runner 2049", "The Martian", "Star Wars: A New Hope", "Jurassic Park", "Ready Player One", "Gravity", "Edge of Tomorrow", "Elysium", "District 9", "Ex Machina", "Pacific Rim"],
        Terror: ["The Conjuring", "Insidious", "The Exorcist", "A Nightmare on Elm Street", "Halloween", "The Texas Chainsaw Massacre", "It", "Hereditary", "The Ring", "Annabelle", "Paranormal Activity", "Sinister", "The Nun", "The Babadook", "Saw"]
    };

    const peliculasDelGenero = peliculas[generoFavorito];
    let recomendacion = peliculasDelGenero[Math.floor(Math.random() * peliculasDelGenero.length)];

    document.getElementById("traer").innerHTML =
        `El género favorito de ${nombre} es: <b> ${generoFavorito} </b>, se le recomienda ver <b>${recomendacion}</b>`;
}