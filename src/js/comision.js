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