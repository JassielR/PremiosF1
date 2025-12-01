POSICION = 1;

let audio = new Audio("musica/Way down We Go.mp3");
audio.loop = true;

let reproduciendo = false;

function musica() {
    const boton = document.getElementById("buttonmusic");
    const icono = boton.querySelector("i");
    const texto = boton.querySelector("span");

    if (!reproduciendo) {
        audio.play();

        icono.classList.remove("fa-circle-play");
        icono.classList.add("fa-circle-pause");

        texto.textContent = "Way down We Go";

        boton.classList.add("reproduciendo");
        reproduciendo = true;
    } else {
        audio.pause();

        icono.classList.remove("fa-circle-pause");
        icono.classList.add("fa-circle-play");

        texto.textContent = "MÚSICA";

        boton.classList.remove("reproduciendo");
        reproduciendo = false;
    }
}



CATORCE      = ' <h2>LEWIS HAMILTON - 2014</h2> ';
QUINCE       = ' <h2>LEWIS HAMILTON - 2015</h2> ';
DIECISÉIS    = ' <h2>NICO ROSBERG - 2016</h2> ';
DIECISIETE   = ' <h2>LEWIS HAMILTON - 2017</h2> ';
DIECIOCHO    = ' <h2>LEWIS HAMILTON - 2018</h2> ';
DIECINUEVE   = ' <h2>LEWIS HAMILTON - 2019</h2> ';
VEINTE       = ' <h2>LEWIS HAMILTON - 2020</h2> ';
VEINTIUNO    = ' <h2>MAX VERSTAPPEN - 2021</h2> ';
VEINTIDÓS    = ' <h2>MAX VERSTAPPEN - 2022</h2> ';
VEINTITRÉS   = ' <h2>MAX VERSTAPPEN - 2023</h2> ';
VEINTICUATRO = ' <h2>MAX VERSTAPPEN - 2024</h2> ';
VEINTICINCO  = ' <h2>¿2025?</h2> ';

CAMPEONES = [
    "CAMPEONES",
    CATORCE,
    QUINCE,
    DIECISÉIS,
    DIECISIETE,
    DIECIOCHO,
    DIECINUEVE,
    VEINTE,
    VEINTIUNO,
    VEINTIDÓS,
    VEINTITRÉS,
    VEINTICUATRO,
    VEINTICINCO
];




CATORCHEI        = '<img src="imagenes/2014.jpg">';
QUINCEI         = '<img src="imagenes/2015.jfif">';
DIECISÉISI      = '<img src="imagenes/2016.avif">';
DIECISIETEI     = '<img src="imagenes/2017.jpg">';
DIECIOCHOI      = '<img src="imagenes/2018.jpg">';
DIECINUEVEI     = '<img src="imagenes/2019.avif">';
VEINTEI         = '<img src="imagenes/2020.avif">';
VEINTIUNOI      = '<img src="imagenes/2021.jpg">';
VEINTIDÓSI      = '<img src="imagenes/2022.webp">';
VEINTITRÉSI     = '<img src="imagenes/2023.jpg">';
VEINTICUATROI   = '<img src="imagenes/2024.jpg">';
VEINTICINCOI    = '<img src="imagenes/2025.jpg">';

IMAGENES = [
    "IMAGENES",
    CATORCHEI,
    QUINCEI,
    DIECISÉISI,
    DIECISIETEI,
    DIECIOCHOI,
    DIECINUEVEI,
    VEINTEI,
    VEINTIUNOI,
    VEINTIDÓSI,
    VEINTITRÉSI,
    VEINTICUATROI,
    VEINTICINCOI
];




function actualizarBotones() {
    const btnAtras = document.getElementById("atras");
    const btnAdelante = document.getElementById("adelante");


    if (POSICION === 1) {
        btnAtras.classList.add("oculto");
    } else {
        btnAtras.classList.remove("oculto");
    }


    if (POSICION === IMAGENES.length - 1) {
        btnAdelante.classList.add("oculto");
    } else {
        btnAdelante.classList.remove("oculto");
    }
}




function atras() {

    POSICION = POSICION - 1;

    document.getElementById("contenedorimg").innerHTML = IMAGENES[POSICION];
    document.getElementById("subtitle").innerHTML = CAMPEONES[POSICION];

    actualizarBotones();
}



function casa() {
    location.reload();
}



function adelante() {

    POSICION = POSICION + 1;

    document.getElementById("contenedorimg").innerHTML = IMAGENES[POSICION];
    document.getElementById("subtitle").innerHTML = CAMPEONES[POSICION];

    actualizarBotones();
}




actualizarBotones();
