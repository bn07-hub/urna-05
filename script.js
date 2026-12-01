const somConfirma = new Audio('/static/confirma.mp3');

function tocarSomConfirma() {
    somConfirma.currentTime = 0;
    somConfirma.play();
}


document.addEventListener("DOMContentLoaded", () => {

    // 1. MÁSCARA DO CPF
    const cpfInput = document.getElementById("cpf");

    if (cpfInput) {
        cpfInput.addEventListener("input", (e) => {
            let value = e.target.value.replace(/\D/g, "").slice(0, 11);

            if (value.length > 9) {
                value = value.replace(
                    /^(\d{3})(\d{3})(\d{3})(\d{1,2})$/,
                    "$1.$2.$3-$4"
                );
            } else if (value.length > 6) {
                value = value.replace(
                    /^(\d{3})(\d{3})(\d{1,3})$/,
                    "$1.$2.$3"
                );
            } else if (value.length > 3) {
                value = value.replace(
                    /^(\d{3})(\d{1,3})$/,
                    "$1.$2"
                );
            }

            e.target.value = value;
        });
    }

    // 2. IDENTIFICAR A TELA DA URNA
    const formUrna = document.getElementById("form-urna");
    if (!formUrna) return;

    const digitos = [...document.querySelectorAll(".digito")];
    const campoVoto = document.getElementById("campo-voto");
    const botoesTeclas = document.querySelectorAll(".teclas");
    const btnBranco = document.getElementById("branco");
    const btnCorrigir = document.getElementById("corrigir");

    const areaCandidato = document.getElementById("candidato-info");
    const fotoCandidato = document.getElementById("foto-candidato");
    const nomeCandidato = document.getElementById("nome-candidato");
    const partidoCandidato = document.getElementById("partido-candidato");

    let posicaoAtual = 0;
    let eVotoBranco = false;

    // 3. DEPUTADOS ESTADUAIS
    const candidatosEstaduais = {
        "12345": {
            nome: "Francisco do PT",
            partido: "PT",
            foto: "/static/deputados_estaduais/franciscodopt.jpg"
        },
        "54321": {
            nome: "Adjunto Dias",
            partido: "PL",
            foto: "/static/deputados_estaduais/adjuntodias.png"
        },
        "10010": {
            nome: "Divaneide Basílio",
            partido: "PT",
            foto: "/static/deputados_estaduais/divaneidebasilio.jpg"
        }
    };

    // 4. DEPUTADOS FEDERAIS
    const candidatosFederais = {
        "1234": {
            nome: "Agenor Neto",
            partido: "MDB",
            foto: "/static/deputados_federais/agenorneto.jpg"
        },
        "4321": {
            nome: "Alcides Fernandes",
            partido: "PL",
            foto: "/static/deputados_federais/alcidesfernandes.jpg"
        },
        "1010": {
            nome: "Alysson Aguiar",
            partido: "PCdoB",
            foto: "/static/deputados_federais/alyssonaguiar.png"
        }
    };

    // 5. SENADORES
    const candidatosSenadores = {
        "111": {
            nome: "Alan Rick",
            partido: "Republicanos",
            foto: "/static/senadores/alanrick.jpg"
        },
        "222": {
            nome: "Damares Alves",
            partido: "Republicanos",
            foto: "/static/senadores/damaresalves.jpg"
        },
        "333": {
            nome: "Sérgio Petecão",
            partido: "PSD",
            foto: "/static/senadores/sergiopetecao.jpg"
        }
    };

    // 6. GOVERNADORES
    const candidatosGovernadores = {
        "56": {
            nome: "Cleciou Luis",
            partido: "Solidariedade",
            foto: "/static/governadores/clecioluis.jpg"
        },
        "87": {
            nome: "Gladson Cameli",
            partido: "PP",
            foto: "/static/governadores/gladsoncameli.jpg"
        },
        "98": {
            nome: "Paulo Dantas",
            partido: "MDB",
            foto: "/static/governadores/paulodantas.jpg"
        }
    };

    // 7. PRESIDENTES
    // Números de exemplo baseados nas candidaturas de 2022.
    const candidatosPresidentes = {
        "13": {
            nome: "Luiz Inácio Lula da Silva",
            partido: "PT",
            foto: "/static/presidentes/luladasilva.jpg"
        },
        "22": {
            nome: "Flávio Bolsonaro",
            partido: "PL",
            foto: "/static/presidentes/flaviobolsonaro.jpg"
        },
        "70": {
            nome: "Augusto Cury",
            partido: "Avante",
            foto: "/static/presidentes/augustocury.jpg"
        },
        "14": {
            nome: "Renan Santos",
            partido: "Missão",
            foto: "/static/presidentes/renansantos.jpg"
        },
        "55": {
            nome: "Ronaldo Caiado",
            partido: "PSD",
            foto: "/static/presidentes/ronaldocaiado.jpg"
        }
    };

    // 8. IDENTIFICAR O CARGO DA TELA
    const tituloTela = document.querySelector(".input");

    const textoTela = tituloTela
        ? tituloTela.textContent.trim()
        : "";

    let candidatos = {};

    if (textoTela.includes("Deputado Estadual")) {
        candidatos = candidatosEstaduais;
    } else if (textoTela.includes("Deputado Federal")) {
        candidatos = candidatosFederais;
    } else if (textoTela.includes("Senador")) {
        candidatos = candidatosSenadores;
    } else if (textoTela.includes("Governador")) {
        candidatos = candidatosGovernadores;
    } else if (textoTela.includes("Presidente")) {
        candidatos = candidatosPresidentes;
    }

    // 9. MOSTRAR FOTO, NOME E PARTIDO
    function atualizarCandidato() {
        if (
            !areaCandidato ||
            !fotoCandidato ||
            !nomeCandidato ||
            !partidoCandidato
        ) {
            return;
        }

        const numero = digitos
            .map(input => input.value)
            .join("");

        const candidato = candidatos[numero];

        if (numero.length === digitos.length && candidato) {
            fotoCandidato.onerror = () => {
                console.error(
                    "Erro ao carregar a foto:",
                    candidato.foto
                );
            };

            fotoCandidato.src = candidato.foto;
            fotoCandidato.alt = candidato.nome;

            nomeCandidato.textContent = candidato.nome;
            partidoCandidato.textContent =
                "Partido: " + candidato.partido;

            areaCandidato.hidden = false;
        } else {
            areaCandidato.hidden = true;
            fotoCandidato.removeAttribute("src");
            nomeCandidato.textContent = "";
            partidoCandidato.textContent = "";
        }
    }

    // 10. LIMPAR OS DÍGITOS
    function limparDigitos() {
        digitos.forEach(input => {
            input.value = "";
        });

        posicaoAtual = 0;
        eVotoBranco = false;

        if (campoVoto) campoVoto.value = "";

        if (areaCandidato) areaCandidato.hidden = true;
        if (fotoCandidato) fotoCandidato.removeAttribute("src");
        if (nomeCandidato) nomeCandidato.textContent = "";
        if (partidoCandidato) partidoCandidato.textContent = "";
    }

    // 11. TECLADO NUMÉRICO
    botoesTeclas.forEach(botao => {
        botao.addEventListener("click", () => {
            if (
                posicaoAtual < digitos.length &&
                !eVotoBranco
            ) {
                digitos[posicaoAtual].value =
                    botao.textContent.trim();

                posicaoAtual++;
                atualizarCandidato();
            }
        });
    });

    // 12. VOTO EM BRANCO
    if (btnBranco) {
        btnBranco.addEventListener("click", () => {
            limparDigitos();

            eVotoBranco = true;

            if (campoVoto) {
                campoVoto.value = "BRANCO";
            }

            formUrna.requestSubmit();
        });
    }

    // 13. CORRIGIR
    if (btnCorrigir) {
        btnCorrigir.addEventListener("click", () => {
            limparDigitos();
        });
    }

     // 14. CONFIRMAR VOTO
    formUrna.addEventListener("submit", (e) => {
        // 1. Impede a página de mudar imediatamente para dar tempo do som tocar
        e.preventDefault();

        // Se for voto em branco
        if (eVotoBranco) {
            tocarSomConfirma();
            setTimeout(() => {
                formUrna.submit();
            }, 1200);
            return;
        }

        // Pega o número digitado
        const numeroCompleto = digitos
            .map(input => input.value)
            .join("");

        // Verifica se todos os campos foram preenchidos
        if (numeroCompleto.length < digitos.length) {
            alert("Digite o número completo do candidato!");
            return;
        }

        // Preenche o campo oculto com o número do voto (caso o seu backend use ele)
        if (campoVoto) {
            campoVoto.value = numeroCompleto;
        }

        // 2. Toca o som da urna
        tocarSomConfirma();

        // 3. Espera 1,2 segundo (1200ms) para o som tocar inteiro e envia o voto
        setTimeout(() => {
            formUrna.submit();
        }, 1200);
    });

}); // <-- Fecha o DOMContentLoaded do início do arquivo
