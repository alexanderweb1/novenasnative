async function cargarComponente(id, archivo) {

    try {

        const respuesta = await fetch(archivo);

        if (!respuesta.ok) {
            throw new Error("No se pudo cargar: " + archivo);
        }

        const contenido = await respuesta.text();

        document.getElementById(id).innerHTML = contenido;

    } catch (error) {

        console.error(error);

    }

}