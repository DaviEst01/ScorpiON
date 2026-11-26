const inputFoto = document.getElementById("foto");
const previa = document.getElementById("previa");
const btnIdentificar = document.getElementById("btnIdentificar");
const resultado = document.getElementById("resultado");
const textoUpload = document.getElementById("textoUpload");
const btnHospital = document.getElementById("btnHospital");
const btnCamera = document.getElementById("btnCamera");

// Mostra a prévia da foto escolhida
inputFoto.addEventListener("change", () => {
    const arquivo = inputFoto.files[0];
    if (!arquivo) return;

    previa.src = URL.createObjectURL(arquivo);
    previa.hidden = false;
    textoUpload.textContent = "Trocar foto";
    btnIdentificar.disabled = false;
    resultado.hidden = true;
});

// Identificação (simulada: aqui entraria a IA do aplicativo)
btnIdentificar.addEventListener("click", () => {
    btnIdentificar.disabled = true;
    resultado.hidden = false;
    resultado.textContent = "Analisando a foto...";

    setTimeout(() => {
        resultado.innerHTML =
            "<strong>Espécie provável: Tityus serrulatus (escorpião-amarelo)</strong><br>" +
            "É a espécie de maior risco no Brasil. Se houve picada, procure um hospital agora.";
        btnIdentificar.disabled = false;
        btnHospital.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 1500);
});

// Abre o mapa com hospitais próximos
btnHospital.addEventListener("click", () => {
    const busca = "https://www.google.com/maps/search/hospital+pronto+socorro";
    if (!navigator.geolocation) {
        window.open(busca, "_blank");
        return;
    }
    navigator.geolocation.getCurrentPosition(
        (pos) => {
            const { latitude, longitude } = pos.coords;
            window.open(`${busca}/@${latitude},${longitude},14z`, "_blank");
        },
        () => window.open(busca, "_blank")
    );
});

// Botão da câmera: abre a câmera no celular ou o seletor de arquivos no computador
btnCamera.addEventListener("click", () => {
    inputFoto.setAttribute("capture", "environment");
    inputFoto.click();
    document.getElementById("identificar").scrollIntoView({ behavior: "smooth" });
});
