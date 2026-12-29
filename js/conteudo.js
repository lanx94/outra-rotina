/*
  CONTEÚDO DO APP
  Todos os textos ficam neste arquivo. Para mudar uma pergunta ou um contato,
  mexa só aqui, sem tocar no app.js.

  Base teórica, em ordem de importância:
  1. O Poder do Hábito (Charles Duhigg)
  2. Nação Dopamina (Anna Lembke)
  3. Mindset (Carol Dweck)
  As ideias foram escritas com palavras próprias e a fonte aparece na tela.
*/

const LIVROS = {
  habito: "O Poder do Hábito",
  dopamina: "Nação Dopamina",
  mindset: "Mindset"
};

/* ---------- Temas ---------- */
const TEMAS = {
  alcool: {
    nome: "Álcool",
    rotina: "beber",
    fazendo: "bebendo",
    isso: "à bebida",
    sujeito: "A bebida",
    mais: "Bebo mais do que tinha planejado.",
    tolerancia: "Preciso beber mais do que antes para sentir o mesmo efeito.",
    extra: "Já dirigi, me machuquei ou esqueci o que aconteceu depois de beber.",
    extraSinal: {
      titulo: "A bebida já trouxe risco direto",
      texto: "Acidentes e apagões merecem atenção mesmo quando são raros. Se for beber, não dirija.",
      fonte: null
    },
    abstinencia: "Quem bebe muito ou todos os dias não deve parar de uma vez por conta própria. A falta repentina do álcool pode causar convulsões e até matar. Procure um posto de saúde ou CAPS para parar com segurança.",
    ajuda: ["caps", "aa"]
  },
  drogas: {
    nome: "Cigarro e outras drogas",
    rotina: "usar",
    fazendo: "usando",
    isso: "ao cigarro ou à droga",
    sujeito: "O uso",
    mais: "Uso mais do que tinha planejado.",
    tolerancia: "Preciso usar mais do que antes para sentir o mesmo efeito.",
    extra: "Uso logo que acordo ou organizo o meu dia em torno do uso.",
    extraSinal: {
      titulo: "O dia gira em torno do uso",
      texto: "Quando o hábito passa a definir horários e companhias, ele deixou de ser só um detalhe da rotina.",
      fonte: null
    },
    abstinencia: "Com algumas drogas, como opioides e calmantes, parar de uma vez pode ser perigoso. Converse com um posto de saúde ou CAPS antes. Para o cigarro, o SUS oferece tratamento gratuito.",
    ajuda: ["fumo", "caps", "na"]
  },
  medicamentos: {
    nome: "Medicamentos",
    rotina: "tomar o remédio",
    fazendo: "tomando o remédio",
    isso: "ao remédio",
    sujeito: "O uso do remédio",
    mais: "Tomo mais remédio, ou por mais tempo, do que foi receitado.",
    tolerancia: "Preciso de uma dose maior do que antes para sentir o mesmo efeito.",
    extra: "Uso remédio sem receita, de outra pessoa, ou procuro mais de um médico para conseguir.",
    extraSinal: {
      titulo: "O remédio está sendo usado sem acompanhamento",
      texto: "Sem um profissional acompanhando, fica difícil perceber dose alta, mistura perigosa ou dependência.",
      fonte: null
    },
    semPlano: true, // trocar um remédio por conta própria é perigoso, então este tema não monta plano
    abstinencia: "Não pare nem mude a dose por conta própria. Parar calmantes, remédios para dormir ou opioides de uma vez pode ser muito perigoso. Fale com quem receitou ou com um posto de saúde. Tomar um remédio como o médico orientou não é vício.",
    ajuda: ["caps", "na"]
  },
  apostas: {
    nome: "Apostas",
    rotina: "apostar",
    fazendo: "apostando",
    isso: "às apostas",
    sujeito: "As apostas",
    plural: true,
    mais: "Aposto mais dinheiro ou por mais tempo do que tinha planejado.",
    tolerancia: "Preciso apostar valores maiores do que antes para sentir a mesma emoção.",
    extra: "Aposto de novo para tentar recuperar o que perdi.",
    extraSinal: {
      titulo: "Você tenta recuperar o que perdeu",
      texto: "Quase ganhar continua sendo perder. Só que, para quem tem problema com jogo, o cérebro reage ao “quase” de um jeito parecido com a vitória, e isso empurra para a próxima aposta.",
      fonte: ["habito", "capítulo 9"]
    },
    ajuda: ["autoexclusao", "susapostas", "ja", "caps"]
  },
  videogames: {
    nome: "Videogames",
    rotina: "jogar",
    fazendo: "jogando",
    isso: "ao jogo",
    sujeito: "O jogo",
    mais: "Jogo por mais tempo do que tinha planejado.",
    tolerancia: "Preciso jogar mais do que antes para sentir a mesma satisfação.",
    extra: "Deixo de dormir, comer direito ou ver pessoas para continuar jogando.",
    extraSinal: {
      titulo: "O jogo está tomando o lugar do básico",
      texto: "Sono, comida e convivência costumam ser as primeiras coisas a perder espaço quando um hábito cresce demais.",
      fonte: null
    },
    ajuda: ["caps", "ubs"]
  },
  pornografia: {
    nome: "Pornografia",
    rotina: "ver pornografia",
    fazendo: "vendo pornografia",
    isso: "à pornografia",
    sujeito: "A pornografia",
    mais: "Passo mais tempo vendo do que tinha planejado.",
    tolerancia: "Preciso de mais tempo ou de conteúdos mais intensos para sentir o mesmo.",
    extra: "Isso tem atrapalhado minha vida afetiva, meu desejo ou minha autoestima.",
    extraSinal: {
      titulo: "O hábito está afetando sua vida afetiva",
      texto: "Estímulos intensos e sempre à mão podem deixar os prazeres comuns com menos graça. A facilidade de acesso também aumenta o risco de exagero.",
      fonte: ["dopamina", "capítulos 1 e 3"]
    },
    ajuda: ["ubs", "caps"]
  }
};

/* ---------- Perguntas: as mesmas para todos, com as palavras de cada tema ---------- */
function perguntasDoTema(t) {
  const atrapalhou = t.plural ? "já atrapalharam" : "já atrapalhou";
  return [
    { id: "deixa", texto: `A vontade de ${t.rotina} aparece quase sempre nas mesmas situações: um horário, um lugar, uma pessoa ou uma emoção.` },
    { id: "automatico", texto: `Quando percebo, já estou ${t.fazendo}, sem ter decidido de verdade.` },
    { id: "recompensa", texto: `Recorro ${t.isso} para aliviar estresse, tristeza, tédio ou solidão.` },
    { id: "controle", texto: t.mais },
    { id: "tolerancia", texto: t.tolerancia },
    { id: "falta", texto: `Fico com irritação, ansiedade ou inquietação quando não posso ${t.rotina}.` },
    { id: "problemas", texto: `${t.sujeito} ${atrapalhou} meu dinheiro, meu trabalho, meus estudos ou minhas relações, e mesmo assim continuei.` },
    { id: "segredo", texto: "Escondo ou diminuo o que faço quando alguém pergunta." },
    { id: "extra", texto: t.extra }
  ];
}

const RESPOSTAS = [
  { valor: 0, texto: "Não" },
  { valor: 1, texto: "Às vezes" },
  { valor: 2, texto: "Com frequência" }
];

/* ---------- O que cada sinal quer dizer ---------- */
const SINAIS = {
  deixa: {
    titulo: "Existe um gatilho",
    texto: "Todo hábito começa com uma deixa, um aviso que liga o piloto automático. Saber qual é a sua já é metade do caminho.",
    fonte: ["habito", "capítulos 1 e 3"]
  },
  automatico: {
    titulo: "Virou automático",
    texto: "Para poupar esforço, o cérebro transforma o que se repete em rotina. Por isso você age antes de pensar. Isso não é falta de caráter.",
    fonte: ["habito", "capítulo 1"]
  },
  recompensa: {
    titulo: "O hábito alivia alguma coisa",
    texto: "Muitas vezes a pessoa não busca o hábito em si, e sim descanso, companhia ou fuga de um problema. Essa necessidade é real e pode ser atendida de outro jeito.",
    fonte: ["habito", "capítulo 3"]
  },
  controle: {
    titulo: "Passa do que você planejou",
    texto: "Com o hábito instalado, a vontade chega antes da decisão. Contar só com a força na hora costuma falhar. Um plano pronto ajuda mais.",
    fonte: ["habito", "capítulos 2 e 5"]
  },
  tolerancia: {
    titulo: "Precisa de mais para sentir o mesmo",
    texto: "Prazer e desconforto funcionam como os dois lados de uma balança. Com a repetição, o prazer fica mais curto e mais fraco, e o desconforto depois dele aumenta.",
    fonte: ["dopamina", "capítulo 3"]
  },
  falta: {
    titulo: "Faz falta quando não tem",
    texto: "Irritação e ansiedade podem ser o cérebro reagindo à ausência do estímulo. Nessa hora a pessoa repete o hábito só para voltar a se sentir normal.",
    fonte: ["dopamina", "capítulo 3"]
  },
  problemas: {
    titulo: "Já trouxe prejuízo",
    texto: "Enquanto o hábito está ativo, é difícil enxergar tudo o que ele custa. Continuar apesar do prejuízo é um dos sinais que mais merecem conversa com um profissional.",
    fonte: ["dopamina", "capítulo 4"]
  },
  segredo: {
    titulo: "Você tem escondido",
    texto: "Contar a verdade para alguém de confiança ajuda a ver o próprio comportamento com clareza e aproxima as pessoas.",
    fonte: ["dopamina", "capítulo 8"]
  }
};

const RESULTADOS = {
  poucos: {
    titulo: "Você marcou poucos sinais",
    texto: "Pelo que você respondeu, este hábito não parece estar no comando. Vale continuar de olho, principalmente em fases difíceis."
  },
  alguns: {
    titulo: "Alguns sinais pedem atenção",
    texto: "Seu hábito já mostra pontos que merecem cuidado. Este é um bom momento para entender o que o dispara e testar outra rotina."
  },
  muitos: {
    titulo: "Vários sinais pedem atenção",
    texto: "Você marcou vários sinais de que este hábito está pesando. Você não precisa resolver isso sem apoio. Conversar com um profissional ou um grupo é o melhor próximo passo."
  }
};

/* ---------- Exercícios para a hora da vontade ----------
  Para acrescentar outro exercício de respiração, copie um bloco e mude
  o nome, o texto e as fases. Cada fase tem o texto e a duração em segundos.
  O primeiro da lista é o que abre pelo botão "Estou com vontade agora".
*/
const EXERCICIOS = {
  quadrada: {
    nome: "Respiração quadrática",
    resumo: "Quatro tempos iguais, de 4 segundos cada.",
    voltas: 4,
    fases: [
      { texto: "Puxe o ar", segundos: 4 },
      { texto: "Segure", segundos: 4 },
      { texto: "Solte o ar", segundos: 4 },
      { texto: "Segure vazio", segundos: 4 }
    ],
    cuidado: "Se sentir tontura ou falta de ar, pare e respire normalmente. Se você está grávida ou tem problema no coração ou no pulmão, não segure o ar: só puxe e solte devagar."
  }
};

/* Categorias de gatilho do guia final de O Poder do Hábito */
const REPARE = ["Onde estou?", "Que horas são?", "O que estou sentindo?", "Quem está por perto?", "O que fiz logo antes?"];

/* ---------- Plano: baseado no guia final de O Poder do Hábito ---------- */
const DEIXAS = [
  { id: "lugar", texto: "Um lugar", exemplo: "Ex.: chegar em casa, passar em frente ao bar", inicio: "eu estiver neste lugar" },
  { id: "hora", texto: "Um horário", exemplo: "Ex.: depois do jantar, de madrugada", inicio: "chegar este horário" },
  { id: "emocao", texto: "Uma emoção", exemplo: "Ex.: ansiedade, tédio, solidão", inicio: "eu sentir isto" },
  { id: "pessoas", texto: "Uma companhia", exemplo: "Ex.: um grupo de amigos, ficar só", inicio: "eu estiver com esta companhia" },
  { id: "acao", texto: "Algo que fiz antes", exemplo: "Ex.: receber o salário, pegar o celular", inicio: "isto acontecer" }
];

const RECOMPENSAS = {
  relaxar: { texto: "Relaxar", trocas: ["Respirar devagar por 5 minutos", "Tomar um banho demorado", "Caminhar 15 minutos"] },
  companhia: { texto: "Ter companhia", trocas: ["Ligar para uma pessoa de confiança", "Ir a uma reunião de grupo de apoio", "Chamar alguém para caminhar"] },
  esquecer: { texto: "Esquecer um problema", trocas: ["Escrever o que está me incomodando", "Conversar com alguém sobre o problema", "Arrumar um canto da casa"] },
  emocao: { texto: "Sentir emoção", trocas: ["Praticar um esporte", "Aprender algo que me desafie", "Ouvir música alta e me mexer"] },
  tedio: { texto: "Sair do tédio", trocas: ["Sair para dar uma volta", "Ler ou ouvir um programa", "Fazer algo com as mãos: cozinhar, desenhar, consertar"] }
};

const BARREIRAS = {
  distancia: { texto: "Distância", exemplo: "Tirar de casa, apagar aplicativos, bloquear sites, mudar o caminho." },
  tempo: { texto: "Tempo", exemplo: "Definir dias e horários em que não vou fazer. Esperar 15 minutos antes de decidir." },
  regra: { texto: "Regra clara", exemplo: "Decidir antes o que está fora: certos lugares, valores ou companhias." }
};

/* ---------- Onde buscar ajuda (conferido em dezembro de 2026) ---------- */
const AJUDA = {
  caps: { nome: "CAPS", texto: "Centros de Atenção Psicossocial do SUS. Atendem sofrimento emocional e problemas com álcool e outras drogas, de graça. O posto de saúde do seu bairro informa o mais próximo." },
  ubs: { nome: "Posto de saúde (UBS)", texto: "É a porta de entrada do SUS. Conte o que está acontecendo e peça orientação em saúde mental." },
  fumo: { nome: "Parar de fumar pelo SUS", texto: "Vá a um posto de saúde e diga que quer parar de fumar. O tratamento é gratuito, com acompanhamento e remédio quando for indicado." },
  aa: { nome: "Alcoólicos Anônimos", texto: "Grupos gratuitos de apoio para quem quer parar de beber.", link: "https://www.aa.org.br", rotulo: "Abrir aa.org.br" },
  na: { nome: "Narcóticos Anônimos", texto: "Grupos gratuitos de apoio para quem quer parar de usar drogas.", link: "https://www.na.org.br", rotulo: "Abrir na.org.br" },
  ja: { nome: "Jogadores Anônimos", texto: "Grupos gratuitos, com reuniões presenciais e online. Procure por “Jogadores Anônimos” e o nome da sua cidade." },
  autoexclusao: { nome: "Bloquear meu CPF nas bets", texto: "Serviço gratuito do governo que bloqueia você em todas as casas de apostas autorizadas. Precisa de conta gov.br prata ou ouro.", link: "https://www.gov.br/autoexclusaoapostas", rotulo: "Abrir autoexclusão" },
  susapostas: { nome: "Consulta online do SUS sobre apostas", texto: "No aplicativo Meu SUS Digital, procure “Não Aposte Sua Saúde”. As consultas são gratuitas, sigilosas e por vídeo." }
};

/* ---------- Referências (ABNT) ---------- */
const REFERENCIAS = [
  "DUHIGG, Charles. <b>O poder do hábito</b>: por que fazemos o que fazemos na vida e nos negócios. Tradução: Rafael Mantovani. Rio de Janeiro: Objetiva, 2012.",
  "LEMBKE, Anna. <b>Nação dopamina</b>: por que o excesso de prazer está nos deixando infelizes e o que podemos fazer para mudar. Tradução: Elisa Nazarian. São Paulo: Vestígio, 2022.",
  "DWECK, Carol S. <b>Mindset</b>: a nova psicologia do sucesso. São Paulo: Objetiva, 2017."
];
