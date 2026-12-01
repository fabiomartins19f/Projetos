"use strict";

// Elementos da página usados nas interações de tema, menu e rolagem.
const themeButton = document.querySelector("#theme");
const menuButton = document.querySelector("#menu-toggle");
const navigation = document.querySelector("nav");
const progressBar = document.querySelector("#progress");

function getElement(id) {
    return document.getElementById(id);
}

// Guarda o tema no navegador para as próximas visitas.
function saveThemePreference(isLight) {
    try {
        localStorage.setItem("portfolio-theme", isLight ? "light" : "dark");
    } catch {
        // Se o armazenamento falhar, o tema ainda funciona durante a visita.
    }
}

// Aplica o tema salvo e atualiza o estado acessível do botão.
function restoreThemePreference() {
    try {
        if (localStorage.getItem("portfolio-theme") === "light") {
            document.body.classList.add("light");
            themeButton?.setAttribute("aria-pressed", "true");
        }
    } catch {
        // Se o armazenamento estiver bloqueado, o tema padrão permanece ativo.
    }
}

// O IntersectionObserver detecta quando uma seção entra na área visível da página.
function initializeAnimations() {
    if (!("IntersectionObserver" in window)) {
        document.querySelectorAll(".reveal").forEach((element) => {
            element.classList.add("shown");
        });
        return;
    }

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) {
                    return;
                }

                entry.target.classList.add("shown");
                // Cada seção deixa de ser observada após receber a classe shown.
                observer.unobserve(entry.target);
            });
        },
        { threshold: 0.08 }
    );

    document.documentElement.classList.add("js");
    document.querySelectorAll(".reveal").forEach((element) => {
        observer.observe(element);
    });
}

// Alterna a classe light no body, usada pelo CSS para aplicar a paleta clara.
function toggleTheme() {
    if (!themeButton) {
        return;
    }

    const isLight = document.body.classList.toggle("light");
    themeButton.setAttribute("aria-pressed", String(isLight));
    saveThemePreference(isLight);
}

// Fecha o menu e informa às tecnologias assistivas que ele está recolhido.
function closeMenu() {
    if (!navigation || !menuButton) {
        return;
    }

    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
}

// Alterna a classe open e mantém o estado acessível do botão sincronizado.
function toggleMenu() {
    if (!navigation || !menuButton) {
        return;
    }

    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
}

// Os atributos recebidos indicam onde ler a categoria do botão e a de cada cartão.
function initializeFilters(buttonAttribute, itemAttribute) {
    const buttons = document.querySelectorAll(`[${buttonAttribute}]`);
    const items = document.querySelectorAll(`[${itemAttribute}]`);

    buttons.forEach((button) => {
        button.addEventListener("click", () => {
            const selection = button.getAttribute(buttonAttribute);

            buttons.forEach((option) => {
                option.setAttribute("aria-pressed", String(option === button));
            });

            items.forEach((item) => {
                // all aceita qualquer categoria. O atributo hidden cuida da visibilidade.
                const matchesSelection =
                    selection === "all" ||
                    item.getAttribute(itemAttribute) === selection;

                item.hidden = !matchesSelection;
            });
        });
    });
}

// Usa a altura do documento menos a da janela para calcular o total que pode ser rolado.
function updateProgress() {
    if (!progressBar) {
        return;
    }

    const scrollableHeight = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
    );
    const progress = (window.scrollY / scrollableHeight) * 100;

    progressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
}

// O limite de 12 segundos permite tratar serviços lentos como falhas de carregamento.
async function fetchJson(url) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 12000);

    try {
        const response = await fetch(url, { signal: controller.signal });

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        return await response.json();
    } finally {
        clearTimeout(timeout);
    }
}

// Confere o formato da data, a contagem de contribuições e o nível de atividade.
function isValidContribution(day) {
    const validDate = /^\d{4}-\d{2}-\d{2}$/.test(day.date);
    const validCount = Number.isInteger(day.count) && day.count >= 0;
    const validLevel =
        Number.isInteger(day.level) && day.level >= 0 && day.level <= 4;

    return validDate && validCount && validLevel;
}

// Cria as células do calendário em ordem de data e calcula os totais.
function renderContributionCalendar(days) {
    if (
        !Array.isArray(days) ||
        !days.length ||
        !days.every(isValidContribution)
    ) {
        throw new Error("Calendário inválido");
    }

    const sortedDays = [...days].sort((a, b) => a.date.localeCompare(b.date));
    const grid = getElement("gh-grid");
    const detail = getElement("gh-day-detail");
    const fragment = document.createDocumentFragment();
    // getUTCDay retorna 0 para domingo. O valor indica quantas células vazias abrir na primeira coluna.
    const offset = new Date(`${sortedDays[0].date}T00:00:00Z`).getUTCDay();

    for (let index = 0; index < offset; index += 1) {
        fragment.append(document.createElement("span"));
    }

    sortedDays.forEach((day) => {
        const cell = document.createElement("span");
        const date = day.date.split("-").reverse().join("/");
        const label = `${date}: ${day.count} contribuição(ões)`;

        cell.className = "gh-day";
        // O CSS lê data-level para aplicar a mesma escala de opacidade da legenda.
        cell.dataset.level = String(day.level);
        cell.title = label;
        cell.setAttribute("aria-label", label);
        cell.addEventListener("pointerenter", () => {
            detail.textContent = label;
        });
        cell.addEventListener("click", () => {
            detail.textContent = label;
        });

        fragment.append(cell);
    });

    // O fragmento reúne as células antes de atualizar a grade na página.
    grid.replaceChildren(fragment);

    const totalContributions = sortedDays.reduce(
        (sum, day) => sum + day.count,
        0
    );
    const activeDays = sortedDays.filter((day) => day.count > 0).length;

    getElement("gh-total").textContent =
        totalContributions.toLocaleString("pt-BR");
    getElement("gh-active").textContent = activeDays.toLocaleString("pt-BR");
    getElement("gh-calendar").hidden = false;
    getElement("gh-legend").hidden = false;
}

// A API do GitHub fornece o total de repositórios. Um serviço separado fornece as contribuições por dia.
async function loadGithubActivity() {
    const user = "fabiomartins19f";
    const status = getElement("gh-status");
    const profileRequest = fetchJson(`https://api.github.com/users/${user}`)
        .then((profile) => {
            if (Number.isInteger(profile.public_repos)) {
                getElement("gh-repos").textContent =
                    profile.public_repos.toLocaleString("pt-BR");
            }
        })
        .catch(() => {
            // Se a consulta falhar, o total de repositórios fica com o valor inicial.
        });

    try {
        const data = await fetchJson(
            `https://github-contributions-api.jogruber.de/v4/${user}?y=last`
        );

        renderContributionCalendar(data.contributions);
        status.textContent =
            "Dados do calendário público consultados nesta visita. " +
            "O serviço pode apresentar dados em cache.";
    } catch {
        // Se a consulta falhar, tenta carregar uma imagem do calendário.
        const fallback = getElement("gh-fallback");
        const image = getElement("gh-fallback-image");

        image.onload = () => {
            fallback.hidden = false;
        };
        image.onerror = () => {
            fallback.hidden = true;
        };
        image.src = `https://ghchart.rshah.org/777777/${user}`;
        status.textContent =
            "Totais temporariamente indisponíveis. " +
            "Consulte o calendário oficial no perfil do GitHub.";
    }

    await profileRequest;
}

// Inicializa o tema, as animações e os filtros após a leitura do HTML.
restoreThemePreference();
initializeAnimations();
initializeFilters("data-filter", "data-kind");
initializeFilters("data-skill-filter", "data-skill");

themeButton?.addEventListener("click", toggleTheme);
menuButton?.addEventListener("click", toggleMenu);

// Selecionar um link ou pressionar Escape fecha o menu.
document.querySelectorAll("#nav-links a").forEach((link) => {
    link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeMenu();
    }
});

// Fecha o menu quando a janela cruza o ponto de quebra de 740 px.
const mobileViewport = window.matchMedia("(max-width: 740px)");

if (mobileViewport.addEventListener) {
    mobileViewport.addEventListener("change", closeMenu);
} else if (mobileViewport.addListener) {
    mobileViewport.addListener(closeMenu);
}

// Recalcula a barra de progresso na rolagem e ao redimensionar a janela.
window.addEventListener("scroll", updateProgress, { passive: true });
window.addEventListener("resize", updateProgress);
updateProgress();
loadGithubActivity();
