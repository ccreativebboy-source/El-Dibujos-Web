//musica automatica
document.addEventListener("DOMContentLoaded", () => {
    const musica = document.getElementById("musica-comision");
    if (!musica) return;

    musica.volume = 0.7; // Volumen inicial al 40% para no saturar

    const iniciarMusica = () => {
        musica.play().then(() => {
            // Una vez que suena, quitamos los listeners
            document.removeEventListener("click", iniciarMusica);
            document.removeEventListener("keydown", iniciarMusica);
            document.removeEventListener("wheel", iniciarMusica);
        }).catch(() => {
            // El navegador aún espera interacción del usuario
        });
    };

    // Intento automático al cargar
    iniciarMusica();

    // Respaldo al primer clic, tecla o scroll con la rueda
    document.addEventListener("click", iniciarMusica);
    document.addEventListener("keydown", iniciarMusica);
    document.addEventListener("wheel", iniciarMusica);
});

// Sonido de efecto boton y cálculo de precios extra
document.addEventListener("DOMContentLoaded", () => {
    const botones = document.querySelectorAll(".boton-sonido");
    const precios = document.querySelectorAll(".precio");
    const btnExtra = document.getElementById("btn-extra");
    const btnMascota = document.getElementById("btn-mascota");

    const volumenEfectos = 0.3; // <-- Cambia este valor entre 0.0 y 1.0
    const precioMascota = 3000; // Extra de mascota en CLP

    // Función para recalcular todos los precios en pantalla
    const actualizarPrecios = () => {
        const extraActivo = btnExtra && btnExtra.classList.contains("activo");
        const mascotaActiva = btnMascota && btnMascota.classList.contains("activo");

        precios.forEach((el) => {
            let total = parseInt(el.dataset.base, 10);

            if (extraActivo) {
                total += parseInt(el.dataset.extra, 10);
            }
            if (mascotaActiva) {
                total += precioMascota;
            }

            // Formatea con punto de miles (ej: 6.800$)
            el.textContent = total.toLocaleString("es-CL") + "$";
        });
    };

    botones.forEach((boton) => {
        const sonidoActivar = document.getElementById(boton.dataset.activar);
        const sonidoRevertir = document.getElementById(boton.dataset.revertir);

        if (sonidoActivar) sonidoActivar.volume = volumenEfectos;
        if (sonidoRevertir) sonidoRevertir.volume = volumenEfectos;

        boton.addEventListener("click", () => {
            // Alterna la clase 'activo'
            const estaActivo = boton.classList.toggle("activo");

            // Reproduce el sonido correspondiente
            if (estaActivo) {
                if (sonidoRevertir) {
                    sonidoRevertir.pause();
                    sonidoRevertir.currentTime = 0;
                }
                if (sonidoActivar) {
                    sonidoActivar.currentTime = 0;
                    sonidoActivar.play();
                }
            } else {
                if (sonidoActivar) {
                    sonidoActivar.pause();
                    sonidoActivar.currentTime = 0;
                }
                if (sonidoRevertir) {
                    sonidoRevertir.currentTime = 0;
                    sonidoRevertir.play();
                }
            }

            // Actualiza los precios de la tabla
            actualizarPrecios();
        });
    });
});
