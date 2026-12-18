document.addEventListener("DOMContentLoaded", () => {
    const pistaEquipo = document.querySelector(".pistaEquipo");
    if (!pistaEquipo) return;

    const btnPrev = document.querySelector(".btnPrev");
    const btnNext = document.querySelector(".btnNext");
    const puntos = Array.from(document.querySelectorAll(".puntoEquipo"));
    const fichasOriginales = Array.from(pistaEquipo.querySelectorAll(".fichaIntegrante"));
    const totalOriginales = fichasOriginales.length;

    if (totalOriginales > 1) {
        // Clonamos el último al inicio y el primero al final para un loop continuo en la misma dirección
        const clonUltimo = fichasOriginales[totalOriginales - 1].cloneNode(true);
        const clonPrimero = fichasOriginales[0].cloneNode(true);

        clonUltimo.dataset.clon = "true";
        clonPrimero.dataset.clon = "true";

        pistaEquipo.insertBefore(clonUltimo, fichasOriginales[0]);
        pistaEquipo.appendChild(clonPrimero);

        // 0 = clon del último | 1..totalOriginales = integrantes reales | totalOriginales + 1 = clon del primero
        let indiceVisual = 1;
        let enTransicion = false;

        function obtenerIndiceReal(visualIdx) {
            if (visualIdx === 0) return totalOriginales - 1;
            if (visualIdx === totalOriginales + 1) return 0;
            return visualIdx - 1;
        }

        function actualizarPuntos(visualIdx) {
            const indiceReal = obtenerIndiceReal(visualIdx);
            puntos.forEach((punto, idx) => {
                punto.classList.toggle("activo", idx === indiceReal);
            });
        }

        function moverA(visualIdx, animar = true) {
            pistaEquipo.style.transition = animar ? "transform 0.35s ease" : "none";
            if (!animar) {
                void pistaEquipo.offsetWidth;
            }
            pistaEquipo.style.transform = `translateX(-${visualIdx * 100}%)`;
            indiceVisual = visualIdx;
            actualizarPuntos(indiceVisual);
        }

        // Posición inicial en el primer integrante real
        moverA(1, false);

        pistaEquipo.addEventListener("transitionend", (evento) => {
            if (evento.target !== pistaEquipo || evento.propertyName !== "transform") return;

            if (indiceVisual === 0) {
                moverA(totalOriginales, false);
            } else if (indiceVisual === totalOriginales + 1) {
                moverA(1, false);
            }
            enTransicion = false;
        });

        if (btnNext) {
            btnNext.addEventListener("click", () => {
                if (enTransicion || indiceVisual >= totalOriginales + 1) return;
                enTransicion = true;
                moverA(indiceVisual + 1, true);
            });
        }

        if (btnPrev) {
            btnPrev.addEventListener("click", () => {
                if (enTransicion || indiceVisual <= 0) return;
                enTransicion = true;
                moverA(indiceVisual - 1, true);
            });
        }

        puntos.forEach((punto) => {
            punto.addEventListener("click", () => {
                if (enTransicion) return;
                const idxReal = Number(punto.dataset.indice);
                if (!Number.isNaN(idxReal) && idxReal >= 0 && idxReal < totalOriginales) {
                    const destinoVisual = idxReal + 1;
                    if (destinoVisual !== indiceVisual) {
                        enTransicion = true;
                        moverA(destinoVisual, true);
                    }
                }
            });
        });
    }

    // Copiar color al hacer clic en una muestra de la paleta (incluyendo clones)
    pistaEquipo.addEventListener("click", (evento) => {
        const muestra = evento.target.closest(".muestraColor");
        if (!muestra) return;

        const codigoColor = muestra.dataset.color;
        if (!codigoColor || !navigator.clipboard) return;

        navigator.clipboard.writeText(codigoColor).then(() => {
            muestra.classList.add("copiado");
            setTimeout(() => {
                muestra.classList.remove("copiado");
            }, 1200);
        }).catch(() => {});
    });
});
