const perguntas = [
    {
        pergunta: "A Caatinga é um bioma exclusivo de qual país?",
        respostas: ["Argentina", "Bolívia", "Chile", "Brasil"],
        correta: "Brasil"
    },
    {
        pergunta: "Qual é a principal característica do clima da Caatinga?",
        respostas: ["Frio e chuvoso", "Temperado", "Quente e seco", "Frio e seco"],
        correta: "Quente e seco"
    },
    {
        pergunta: "Em qual região do Brasil a Caatinga está mais presente?",
        respostas: ["Norte", "Centro-Oeste", "Nordeste", "Sudeste"],
        correta: "Nordeste"
    },
    {
        pergunta: "O nome “Caatinga” significa?",
        respostas: ["Terra seca", "Floresta escura", "Mata branca", "Campo verde"],
        correta: "Mata branca"
    },
    {
        pergunta: "Qual desses animais é típico da Caatinga?",
        respostas: ["Onça-pintada", "Lobo-guará", "Tatu-bola", "Urso"],
        correta: "Tatu-bola"
    },
    {
        pergunta: "Qual ave é símbolo da Caatinga e conhecida por migrar em períodos de seca?",
        respostas: ["Tucano", "Asa-branca", "Beija-flor", "Coruja"],
        correta: "Asa-branca"
    },
    {
        pergunta: "Como muitos animais da Caatinga se adaptam à seca?",
        respostas: ["Precisam de muita água", "Vivem somente em rios", "São migratórios ou noturnos", "Não sobrevivem à seca"],
        correta: "São migratórios ou noturnos"
    },
    {
        pergunta: "Qual réptil pode ser encontrado na Caatinga?",
        respostas: ["Jacaré-açu", "Cobra coral", "Crocodilo-do-nilo", "Anaconda"],
        correta: "Cobra coral"
    },
    {
        pergunta: "O que é energia eólica?",
        respostas: ["Energia produzida pelo sol", "Energia gerada pela água", "Energia obtida do vento", "Energia produzida pelo carvão"],
        correta: "Energia obtida do vento"
    },
    {
        pergunta: "Por que o Nordeste brasileiro é uma região favorável para a energia eólica?",
        respostas: ["Porque possui florestas densas", "Porque tem clima frio", "Porque tem ventos constantes e fortes", "Porque chove muito"],
        correta: "Porque tem ventos constantes e fortes"
    },
];

// Variáveis para armazenar o índice da pergunta atual e a pontuação
let indicePerguntaAtual = 0;
let pontuacao = 0;

// Selecionando os elementos HTML que serão manipulados pelo JavaScript
const elementoPergunta = document.getElementById("pergunta");
const botoesResposta = document.querySelectorAll(".botao-resposta");
const botaoProximo = document.getElementById("botao-proximo");
const containerResultado = document.getElementById("resultado");
const elementoPontuacao = document.getElementById("pontuacao");

// Função para iniciar o quiz, exibindo a primeira pergunta
function iniciarQuiz() {
    indicePerguntaAtual = 0;
    pontuacao = 0;
    botaoProximo.style.display = "none";
    containerResultado.style.display = "none";
    exibirPergunta();
}

// Função para exibir a pergunta atual e as respostas
function exibirPergunta() {
    resetarEstado(); // Reseta o estado dos botões a cada nova pergunta
    const perguntaAtual = perguntas[indicePerguntaAtual]; // Obtém a pergunta atual
    elementoPergunta.innerText = perguntaAtual.pergunta; // Exibe a pergunta

    // Exibe as respostas nos botões
    botoesResposta.forEach((botao, index) => {
        botao.innerText = perguntaAtual.respostas[index];
        botao.addEventListener("click", selecionarResposta); // Adiciona o evento de clique
    });
}

// Função para resetar o estado dos botões entre as perguntas
function resetarEstado() {
    botaoProximo.style.display = "none"; // Esconde o botão de próxima pergunta
    botoesResposta.forEach(botao => {
        botao.disabled = false; // Habilita os botões
        botao.classList.remove("correto", "incorreto"); // Remove as classes de estilo de resposta
    });
}

// Função para processar a resposta selecionada pelo usuário
function selecionarResposta(e) {
    const botaoSelecionado = e.target; // Identifica o botão clicado
    const respostaCorreta = botaoSelecionado.innerText === perguntas[indicePerguntaAtual].correta; // Verifica se a resposta está correta
    if (respostaCorreta) {
        botaoSelecionado.classList.add("correto"); // Aplica estilo de resposta correta
        pontuacao++; // Incrementa a pontuação
    } else {
        botaoSelecionado.classList.add("incorreto"); // Aplica estilo de resposta incorreta
    }

    // Desativa todos os botões de resposta após a seleção
    botoesResposta.forEach(botao => botao.disabled = true);

    botaoProximo.style.display = "block"; // Exibe o botão para ir para a próxima pergunta
}

// Função para exibir o resultado final do quiz
function exibirResultado() {
    containerResultado.style.display = "block"; // Exibe o resultado
    elementoPontuacao.innerText = `${pontuacao} de ${perguntas.length}`; // Exibe a pontuação
}

// Evento para avançar para a próxima pergunta
botaoProximo.addEventListener("click", () => {
    indicePerguntaAtual++; // Avança para a próxima pergunta
    if (indicePerguntaAtual < perguntas.length) {
        exibirPergunta(); // Exibe a próxima pergunta
    } else {
        exibirResultado(); // Exibe o resultado final quando as perguntas acabarem
    }
});

// Inicializa o quiz ao carregar a página
iniciarQuiz();

        

        

        

        

        
    
