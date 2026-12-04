const traducoes = {
    pt: {
        logo_titulo: "Portfólio de Mari",
        nav_inicio: "Início",
        nav_sobre: "Sobre",
        nav_projetos: "Projetos",
        nav_contatos: "Contatos",

        titulo_quem_sou: "Quem sou eu?",
        bio_1: "· Me chamo Mariana Santo e atualmente estou cursando o primeiro período de Ciência da Computação na CESAR School.",
        bio_2: "· Sempre tive muita curiosidade pelo processo de criação de jogos e por entender como os computadores funcionam.",
        bio_3: "· Até o momento, desenvolvi uma boa base em Python, JavaScript, C++ (voltado para o Arduino), HTML e CSS.",
        titulo_jogos: "Jogos",
        sub_jogos: "Meus favoritos:",
        titulo_playlist: "Minha Playlist",
        titulo_hobbies: "Meus Hobbies",
        sub_hobbies: "Meus passatempos:",
        hob_musica: "Ouvir música",
        hob_volei: "Jogar vôlei",
        hob_desenhar: "Desenhar",
        hob_jogar: "Jogar",

        titulo_ferramentas: "Ferramentas",
        sub_ferramentas: "Algumas ferramentas do meu dia a dia:",
        titulo_linguagens: "Linguagens",
        sub_linguagens: "Linguagens estudadas até o momento:",
        titulo_interesses: "Interesses",
        sub_interesses: "Áreas de interesse:",
        int_jogos: "· Desenvolvimento de Jogos",
        int_cg: "· Computação Gráfica",
        int_es: "· Engenharia de Software",
        int_sec: "· Cibersegurança",
        int_emb: "· Sistemas Embarcados",
        titulo_certificados: "Certificados",
        cert_scrum: "Gestão ágil de projetos com Scrum e Kanban",

        btn_detalhes: "+ Ver mais detalhes",
        btn_ocultar: "- Ocultar detalhes",
        link_github: "Ver código no GitHub →",
        label_como: "Como funciona:",
        label_tech: "Tecnologias utilizadas:",

        proj1_resumo: "Semáforo com adaptações de acessibilidade para pessoas com algum nível de deficiência visual.",
        proj1_sobre: "Sobre o NoisyLight",
        proj1_como: "Ao ser acionado, o botão emite uma vibração padronizada e um alerta sonoro que ajusta o volume automaticamente ao ruído da via, indicando se a travessia está aberta ou fechada. Além disso, uma fita de LED instalada no piso acompanha o estado do sinal para reforçar a orientação visual.",

        proj2_resumo: "Sistema de autenticação para instituições educacionais que avalia o nível de risco de cada tentativa de login, ajudando a prevenir invasões e acessos não autorizados.",
        proj2_sobre: "Sobre o Sentinela.log",
        proj2_como: "Por meio de análise de logs e comportamento de acesso, o sistema classifica tentativas suspeitas de login.",

        proj3_resumo: "Durante a travessia por uma densa floresta, a destemida aventureira Meimei se depara com uma torre abandonada que exerce sobre ela uma atração inexplicável...",
        proj3_sobre: "Sobre o The Echoes of the Tower",
        proj3_como: "O jogo foi feito em formato de plataforma 2D. O objetivo é completar todas as fases utilizando os power-ups e completando os desafios.",
        proj1_tech: "C++, Arduino, Git Hub e VS Code.",
        proj2_tech: "Python, Git Hub e VS Code.",
        proj3_tech: "Bitsy.tuxedo e JavaScript.",

        titulo_contatos: "Contatos",
        sub_contatos: "Você pode me contatar pelo:",
        rodape_contatos: "Estou aberta a conversas sobre a área de tecnologia e sobre outros assuntos!!"
    },
    en: {
        logo_titulo: "Mari's Portfolio",
        nav_inicio: "Home",
        nav_sobre: "About",
        nav_projetos: "Projects",
        nav_contatos: "Contact",

        titulo_quem_sou: "Who am I?",
        bio_1: "· My name is Mariana Santo and I am currently a first-semester Computer Science student at CESAR School.",
        bio_2: "· I have always been deeply curious about the game creation process and understanding how computers work.",
        bio_3: "· So far, I have built a solid foundation in Python, JavaScript, C++ (focused on Arduino), HTML, and CSS.",
        titulo_jogos: "Games",
        sub_jogos: "My favorites:",
        titulo_playlist: "My Playlist",
        titulo_hobbies: "My Hobbies",
        sub_hobbies: "My pastimes:",
        hob_musica: "Listening to music",
        hob_volei: "Playing volleyball",
        hob_desenhar: "Drawing",
        hob_jogar: "Gaming",

        titulo_ferramentas: "Tools",
        sub_ferramentas: "Some of my day-to-day tools:",
        titulo_linguagens: "Languages",
        sub_linguagens: "Programming languages studied so far:",
        titulo_interesses: "Interests",
        sub_interesses: "Areas of interest:",
        int_jogos: "· Game Development",
        int_cg: "· Computer Graphics",
        int_es: "· Software Engineering",
        int_sec: "· Cybersecurity",
        int_emb: "· Embedded Systems",
        titulo_certificados: "Certificates",
        cert_scrum: "Agile Project Management with Scrum and Kanban",

        btn_detalhes: "+ View more details",
        btn_ocultar: "- Hide details",
        link_github: "View code on GitHub →",
        label_como: "How it works:",
        label_tech: "Technologies used:",

        proj1_resumo: "Traffic light with accessibility adaptations for people with visual impairments.",
        proj1_sobre: "About NoisyLight",
        proj1_como: "When pressed, the button emits a standardized vibration and an audio alert that automatically adjusts its volume to street noise, indicating whether the crossing is open or closed. Additionally, a floor-mounted LED strip mirrors the signal state to reinforce visual guidance.",

        proj2_resumo: "Authentication system for educational institutions that evaluates the risk level of each login attempt, helping prevent intrusions and unauthorized access.",
        proj2_sobre: "About Sentinela.log",
        proj2_como: "Through log and access behavior analysis, the system classifies suspicious login attempts.",

        proj3_resumo: "While crossing a dense forest, the fearless adventurer Meimei stumbles upon an abandoned tower that exerts an inexplicable pull over her...",
        proj3_sobre: "About The Echoes of the Tower",
        proj3_como: "The game was built in a 2D platformer format. The goal is to complete all stages using power-ups and overcoming challenges.",
        proj1_tech: "C++, Arduino, Git Hub and VS Code.",
        proj2_tech: "Python, Git Hub and VS Code.",
        proj3_tech: "Bitsy.tuxedo and JavaScript.",

        titulo_contatos: "Contact",
        sub_contatos: "You can reach me on:",
        rodape_contatos: "I'm open to conversations about technology and other topics!!"
    }
};

let idiomaAtual = localStorage.getItem("idiomaPortfolio") || "pt";

function mais_detalhes(botao) {
    const outro_cartao = botao.nextElementSibling;
    outro_cartao.classList.toggle("aberto");

    if (outro_cartao.classList.contains("aberto")) {
        botao.textContent = traducoes[idiomaAtual].btn_ocultar;
    } else {
        botao.textContent = traducoes[idiomaAtual].btn_detalhes;
    }
}

function aplicarIdioma(idioma) {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
        const chave = el.getAttribute("data-i18n");
        if (traducoes[idioma] && traducoes[idioma][chave]) {
            el.textContent = traducoes[idioma][chave];
        }
    });

    document.querySelectorAll(".btn-detalhes").forEach((botao) => {
        const aberto = botao.nextElementSibling.classList.contains("aberto");
        botao.textContent = aberto ? traducoes[idioma].btn_ocultar : traducoes[idioma].btn_detalhes;
    });

    const botaoIdioma = document.getElementById("btn-idioma");
    if (botaoIdioma) {
        botaoIdioma.textContent = idioma === "pt" ? "🌐 EN" : "🌐 PT";
    }

    document.documentElement.lang = idioma === "pt" ? "pt-BR" : "en";
}

function alternarIdioma() {
    idiomaAtual = idiomaAtual === "pt" ? "en" : "pt";
    localStorage.setItem("idiomaPortfolio", idiomaAtual);
    aplicarIdioma(idiomaAtual);
}

document.addEventListener("DOMContentLoaded", () => {
    aplicarIdioma(idiomaAtual);
});