const musica = document.getElementById("musica");
const entrar = document.getElementById("entrar");
const entrada = document.getElementById("entrada");
const tocar = document.getElementById("tocar");
const volume = document.getElementById("volume");
const discoLink = document.getElementById("discoLink");

musica.volume = Number(volume.value);
entrar.addEventListener("click", () => {
    musica.play().catch(erro => console.error("Erro ao tocar a música:", erro));
    entrada.classList.add("sumir");
});

tocar.addEventListener("click", () => {
    musica.paused ? musica.play() : musica.pause();
});


volume.addEventListener("input", () => {
    musica.volume = Number(volume.value);
});

const outro = document.getElementById("outro");

musica.addEventListener("play", () => {
    tocar.classList.add("tocando");
    outro.classList.add("tocando");
});

musica.addEventListener("pause", () => {
    tocar.classList.remove("tocando");
    outro.classList.remove("tocando");
});

const ID = "587327238509297679";

async function carregarPerfil() {
    try {
        const res = await fetch(`https://api.lanyard.rest/v1/users/${ID}`);
        const json = await res.json();

        if (!json.success) {
            document.getElementById("nome").textContent = "Perfil não encontrado";
            return;
        }

        const data = json.data;
        const user = data.discord_user;
        const atividades = data.activities;

        document.getElementById("avatar").src =
            `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.png?size=128`;

        document.getElementById("nome").textContent =
            user.global_name || user.username;

        const nomes = {
            online: "Online",
            idle: "Ausente",
            dnd: "Não perturbe",
            offline: "Offline"
        };
        document.getElementById("status").textContent = nomes[data.discord_status];

        const custom = atividades.find(a => a.type === 4);
        document.getElementById("personalizado").textContent =
            custom ? `${custom.emoji?.name ?? ""} ${custom.state ?? ""}` : "";

        const principal = atividades.find(a => a.type !== 4);
        const texto = document.getElementById("atividade");

        if (data.listening_to_spotify) {
            texto.textContent = `Ouvindo ${data.spotify.song} - ${data.spotify.artist}`;
        } else if (principal) {
            const verbos = {
                0: "Jogando",
                1: "Transmitindo",
                2: "Ouvindo",
                3: "Assistindo",
                5: "Competindo em"
            };
            texto.textContent = `${verbos[principal.type] ?? ""} ${principal.name}`;
        } else {
            texto.textContent = "";
        }

        const disco = document.getElementById("disco");
        const capa = document.getElementById("capa");

        if (data.listening_to_spotify) {
            capa.src = data.spotify.album_art_url;
            discoLink.href = `https://open.spotify.com/track/${data.spotify.track_id}`;
            disco.style.display = "block";
        } else {
            disco.style.display = "none";
            discoLink.removeAttribute("href");
        }
    } catch (erro) {
        console.error("Erro ao carregar o perfil:", erro);
    }
}

carregarPerfil();
setInterval(carregarPerfil, 30000);
