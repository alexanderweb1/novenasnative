console.log("contenido.js está funcionando");

const parametros = new URLSearchParams(window.location.search);

const nombreNovena = parametros.get("novena");
const numeroDia = parametros.get("dia");

console.log("Novena:", nombreNovena);
console.log("Día:", numeroDia);

const datos = datosDias[nombreNovena]?.[numeroDia];

console.log("Datos encontrados:", datos);

if (datos) {
    document.getElementById("titulo-dia").innerHTML = datos.titulo;
    document.getElementById("lectura-biblica").innerHTML = datos.lectura;

    document.title = datos.titulo + " - Novena Bíblica";


    // Comprobar si ya fue leído
    const clave = `novena_${nombreNovena}_dia_${numeroDia}`;

    if (localStorage.getItem(clave) !== "leido") {

        setTimeout(() => {

            localStorage.setItem(clave, "leido");

            console.log("Día marcado como leído:", numeroDia);

        }, 10000); // 10 segundos

    }

} else {
    document.getElementById("titulo-dia").innerHTML = "Día no encontrado";
    document.getElementById("lectura-biblica").innerHTML =
        "No se encontró la información de este día.";

}