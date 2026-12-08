
document.querySelectorAll(".proyecto__link").forEach(enlace => {

    const url = new URL(enlace.href);

    const nombreNovena = url.searchParams.get("novena");
    const numeroDia = url.searchParams.get("dia");

    if (!nombreNovena || !numeroDia) {
        return;
    }

    const clave = `novena_${nombreNovena}_dia_${numeroDia}`;

    if (localStorage.getItem(clave) === "leido") {

        enlace.classList.add("leido");

    } else {

        enlace.classList.remove("leido");

    }

});
