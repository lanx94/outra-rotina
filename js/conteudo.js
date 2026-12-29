/*
  CONTEÚDO DO APP
  Todos os textos ficam neste arquivo. Para mudar uma pergunta ou um contato,
  mexa só aqui, sem tocar no app.js.

  Base teórica, em ordem de importância:
  1. O Poder do Hábito (Charles Duhigg)
  2. Nação Dopamina (Anna Lembke)
  3. Mindset (Carol Dweck)
  As ideias foram escritas com palavras próprias e a fonte aparece na tela.
  Regra do projeto: nenhum dado ou afirmação de saúde entra sem fonte.
*/

/* Fontes de saúde usadas fora dos livros */
const FONTES = {
  omsAlcool: { nome: "Organização Mundial da Saúde, Alcohol", link: "https://www.who.int/news-room/fact-sheets/detail/alcohol" },
  omsApostas: { nome: "Organização Mundial da Saúde, Gambling, 2024", link: "https://www.who.int/news-room/fact-sheets/detail/gambling" },
  omsJogos: { nome: "Organização Mundial da Saúde, Gaming disorder", link: "https://www.who.int/standards/classifications/frequently-asked-questions/gaming-disorder" },
  inca: { nome: "Instituto Nacional de Câncer (INCA), Tabagismo", link: "https://www.gov.br/inca/pt-br/assuntos/causas-e-prevencao-do-cancer/tabagismo" },
  senad: { nome: "Secretaria Nacional Antidrogas, Cartilha sobre maconha, cocaína e inalantes, 2005", link: "https://saude.sp.gov.br/resources/ses/perfil/cidadao/orientacao/cartilha_sobre_maconha_cocaina_e_inalantes.pdf" },
  ismp: { nome: "ISMP Brasil, boletim sobre benzodiazepínicos, 2020", link: "https://proqualis.fiocruz.br/sites/proqualis.fiocruz.br/files/BENZODIAZEP%C3%8DNICOS%20ERROS%20DE%20MEDICA%C3%87%C3%83O%2C%20RISCOS%20E%20PR%C3%81TICAS%20SEGURAS%20NA%20UTILIZA%C3%87%C3%83O.pdf" },
  cid11: { nome: "Kraus e outros, World Psychiatry, 2018", link: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5775124/" },
  cleveland: { nome: "Cleveland Clinic, Box breathing", link: "https://health.clevelandclinic.org/box-breathing-benefits" },
  /* Dados em números, aprovados por Lucas em 29/12/2026 */
  lenadAlcool: { nome: "Unifesp, LENAD III, álcool", link: "https://lenad.uniad.org.br/cadernos-lenad/alcool_vf2-161025.pdf" },
  lenadTabaco: { nome: "Unifesp, LENAD III, tabaco", link: "https://lenad.uniad.org.br/cadernos-lenad/Caderno-LENAD-III-tabaco-defs.pdf" },
  lenadCannabis: { nome: "Unifesp, LENAD III, cannabis", link: "https://lenad.uniad.org.br/cadernos-lenad/cannabis_SPA-exAT.pdf" },
  lenadCocaina: { nome: "Unifesp, LENAD III, cocaína e crack", link: "https://lenad.uniad.org.br/cadernos-lenad/cocaina_crack_vf_04_300725.pdf" },
  lenadApostas: { nome: "Unifesp, LENAD III, jogos de aposta", link: "https://lenad.uniad.org.br/cadernos-lenad/Caderno-Jogos-de-Aposta-LENAD-III.pdf" },
  lnud: { nome: "Fiocruz, III Levantamento Nacional sobre o Uso de Drogas", link: "https://www.arca.fiocruz.br/handle/icict/34614" },
  vigitel: { nome: "Ministério da Saúde, Vigitel Brasil 2006-2024", link: "https://www.gov.br/saude/pt-br/centrais-de-conteudo/publicacoes/svsa/vigitel/vigitel-brasil-2006-2024.pdf/@@download/file" },
  incaNota: { nome: "INCA, nota técnica do Dia Nacional de Combate ao Fumo 2026", link: "https://ninho.inca.gov.br/jspui/handle/123456789/18212" },
  brandao: { nome: "Brandão e outros, Journal of Addictive Diseases, 2022", link: "https://pubmed.ncbi.nlm.nih.gov/34515623/" },
  bothe: { nome: "Bőthe e outros, Addiction, 2024", link: "https://researchonline.jcu.edu.au/82594/" },
  caixa: { nome: "Caixa, Mega-Sena", link: "https://loterias.caixa.gov.br/Paginas/Mega-Sena.aspx" },
  mp1407: { nome: "Presidência da República, MP 1.407/2026", link: "https://portaldalegislacao.presidencia.gov.br/ccivil_03/_ato2023-2026/2026/mpv/mpv1407.htm" },
  mp1394: { nome: "Presidência da República, MP 1.394/2026", link: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/mpv/mpv1394.htm" },
  fazenda: { nome: "Ministério da Fazenda, balanço das apostas em 2025", link: "https://www.gov.br/fazenda/pt-br/assuntos/noticias/2026/janeiro/em-um-ano-de-mercado-regulado-spa-registra-mais-de-25-mil-sites-ilegais-bloqueados" },
  portaria1207: { nome: "Portaria SPA/MF 1.207/2024, Anexo I, item 28, reproduzida pelo BNLData (site do setor)", link: "https://bnldata.com.br/legislacao/portaria-spa-mf-no-1-207-de-29-de-julho-de-2024-estabelece-os-requisitos-tecnicos-dos-jogos-on-line-e-dos-estudios-de-jogos-ao-vivo/" }
};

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
      texto: "O álcool está ligado a acidentes de trânsito, quedas e outros ferimentos. Se for beber, não dirija.",
      fonte: "omsAlcool"
    },
    abstinencia: "Quem bebe muito ou todos os dias não deve parar de uma vez por conta própria. Em casos de dependência grave, a falta repentina do álcool pode até matar. Procure um posto de saúde ou CAPS para parar com segurança.",
    fonteAbstinencia: ["dopamina", "capítulo 4"],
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
      texto: "Você marcou que o uso vem logo ao acordar ou organiza o seu dia. Vale contar isso a um profissional de saúde.",
      fonte: null
    },
    abstinencia: "Com algumas drogas, como opioides e calmantes, parar de uma vez pode ser perigoso. Converse com um posto de saúde ou CAPS antes. Para o cigarro, o SUS oferece tratamento gratuito.",
    fonteAbstinencia: ["dopamina", "capítulo 4"],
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
      texto: "Com calmantes e remédios para dormir, o uso prolongado pode levar à dependência. Um profissional precisa acompanhar.",
      fonte: "ismp"
    },
    semPlano: true, // trocar um remédio por conta própria é perigoso, então este tema não monta plano
    abstinencia: "Não pare nem mude a dose por conta própria. Parar calmantes, remédios para dormir ou opioides de uma vez pode ser muito perigoso. Fale com quem receitou ou com um posto de saúde. Se você toma como o médico orientou e tem dúvidas, leve suas respostas para a próxima consulta.",
    fonteAbstinencia: ["dopamina", "capítulo 4"],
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
    ajuda: ["susapostas", "ja", "caps"]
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
      texto: "Dar cada vez mais prioridade ao jogo do que às outras atividades é um dos sinais que a Organização Mundial da Saúde usa para definir o transtorno do jogo eletrônico.",
      fonte: "omsJogos"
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
      texto: "Com estímulos fortes e repetidos, a capacidade de sentir prazer diminui. E quanto mais fácil o acesso, maior o risco de dependência.",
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
    texto: "Todo hábito começa com uma deixa, um aviso que liga o piloto automático. Quem reconhece a sua deixa e a sua recompensa já está a meio caminho de mudar.",
    fonte: ["habito", "capítulos 1 e 3"]
  },
  automatico: {
    titulo: "Virou automático",
    texto: "Para poupar esforço, o cérebro transforma o que se repete em rotina. Por isso você age antes de pensar.",
    fonte: ["habito", "capítulo 1"]
  },
  recompensa: {
    titulo: "O hábito alivia alguma coisa",
    texto: "Muitas vezes a pessoa não busca o hábito em si, e sim descanso, companhia ou fuga de um problema. Dá para buscar isso de outro jeito.",
    fonte: ["habito", "capítulo 3"]
  },
  controle: {
    titulo: "Passa do que você planejou",
    texto: "Com o hábito instalado, a vontade aparece junto com a deixa. Escrever antes o que fazer nessa hora ajuda a cumprir o que você planejou.",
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
    texto: "Enquanto o hábito está ativo, é difícil enxergar tudo o que ele custa. Se já houve prejuízo, converse com um profissional.",
    fonte: ["dopamina", "capítulo 4"]
  },
  segredo: {
    titulo: "Você tem escondido",
    texto: "Contar a verdade para alguém de confiança ajuda a ter consciência do que se faz e aproxima as pessoas.",
    fonte: ["dopamina", "capítulo 8"]
  }
};

const RESULTADOS = {
  poucos: {
    titulo: "Você marcou poucos sinais",
    texto: "Pelo que você respondeu, este hábito não parece estar no comando. Vale continuar de olho."
  },
  alguns: {
    titulo: "Alguns sinais pedem atenção",
    texto: "Seu hábito já mostra pontos que merecem cuidado. Este é um bom momento para entender o que o dispara e testar outra rotina."
  },
  muitos: {
    titulo: "Vários sinais pedem atenção",
    texto: "Você marcou vários sinais de que este hábito está pesando. Você não precisa resolver isso sem apoio. O próximo passo que sugerimos é conversar com um profissional ou um grupo."
  }
};

/* ---------- Área "Entenda o hábito" ---------- */
const ENTENDER = [
  { titulo: "Como um hábito se forma",
    texto: "O cérebro procura poupar esforço. Quando algo se repete, ele monta um ciclo: a deixa avisa, a rotina acontece e a recompensa mostra que vale a pena guardar. Com o tempo, o ciclo roda quase sozinho e o cérebro deixa de participar por completo da decisão.",
    fontes: [["habito", "capítulo 1"]] },
  { titulo: "Por que a vontade aparece do nada",
    texto: "Ela não vem do nada. O cérebro aprende a esperar a recompensa assim que percebe a deixa. Por isso pessoas, lugares e coisas ligadas ao hábito acendem o desejo antes de você fazer qualquer coisa.",
    fontes: [["habito", "capítulo 2"], ["dopamina", "capítulo 3"]] },
  { titulo: "Por que o prazer vai ficando menor",
    texto: "Prazer e desconforto funcionam como uma balança que tenta voltar ao meio. Com a repetição, o prazer fica mais fraco e mais curto, e o desconforto depois dele fica mais forte e mais longo. A pessoa precisa de mais para sentir o mesmo e, depois, repete só para se sentir normal.",
    fontes: [["dopamina", "capítulo 3"]] },
  { titulo: "Quando o hábito vira problema",
    texto: "Para os jogos eletrônicos, a Organização Mundial da Saúde observa três sinais: perder o controle, dar cada vez mais prioridade ao jogo e continuar mesmo com prejuízos. Nas apostas, também conta perder o controle e continuar apesar das consequências. Quem avalia é um profissional.",
    fontes: ["omsJogos", "omsApostas"] },
  { titulo: "Por que só força de vontade não basta",
    texto: "No auge da vontade é quase impossível escolher com calma. Por isso funciona melhor criar barreiras antes, enquanto a cabeça está fria. Escrever um plano para os momentos difíceis também ajuda.",
    fontes: [["dopamina", "capítulo 5"], ["habito", "capítulo 5"]] },
  { titulo: "O que ajuda a mudar",
    texto: "A regra principal é manter a deixa e a recompensa e trocar a rotina. Para a mudança durar, a pessoa também precisa acreditar que ela é possível, e isso fica mais fácil em grupo, mesmo que o grupo seja só mais uma pessoa.",
    fontes: [["habito", "capítulo 3"]] },
  { titulo: "E se eu escorregar?",
    texto: "Hábitos antigos não somem por completo e podem voltar. Quem acha que força de vontade é algo que se tem ou não se tem costuma se culpar e parar por aí. Ajuda mais mudar a estratégia e continuar cuidando da mudança.",
    fontes: [["habito", "capítulo 1"], ["mindset", "capítulo 8"]] }
];

/*
  Problemas de cada tema.
  "numeros": dados do Brasil. "mundo": dados do livro Nação Dopamina, que não são do Brasil.
  Formato: { valor: "...", texto: "...", publico: "quem foi medido e o ano", fonte: "chave de FONTES", ["chave", "página"] ou ["livro", "capítulo"] }
*/
const PROBLEMAS = {
  alcool: {
    ciclo: ["Fim de um dia estressante", "Beber", "Relaxar e esquecer as preocupações"],
    itens: [
      { titulo: "No corpo", texto: "Aumenta o risco de doenças do fígado e do coração e de vários tipos de câncer, como os de mama, fígado e intestino.", fonte: "omsAlcool" },
      { titulo: "Na mente", texto: "Está ligado a depressão, ansiedade e dependência.", fonte: "omsAlcool" },
      { titulo: "Na segurança", texto: "Contribui para acidentes de trânsito, quedas, afogamentos, violência e suicídio.", fonte: "omsAlcool" },
      { titulo: "Na vida", texto: "O uso pesado por muito tempo pode trazer problemas na família, no trabalho e com dinheiro.", fonte: "omsAlcool" },
      { titulo: "Bom saber", texto: "Não existe forma de beber totalmente sem risco. O risco muda com a quantidade, a frequência, a idade e a saúde de cada um.", fonte: "omsAlcool" }
    ], numeros: [
      { valor: "11,5%", texto: "Têm transtorno por uso de álcool: cerca de 1 em cada 9 pessoas. A conta inclui casos leves.", publico: "14 anos ou mais, 2023", fonte: ["lenadAlcool", "p. 9 e 69"] },
      { valor: "1,5%", texto: "Têm dependência de álcool, um critério mais restrito: cerca de 2,3 milhões de pessoas. Como o critério e o público são outros, não dá para comparar com o número de cima.", publico: "12 a 65 anos, 2015", fonte: ["lnud", "p. 126"] }
    ], mundo: [
      { valor: "+84%", texto: "Foi quanto a dependência de álcool subiu entre as mulheres. Entre pessoas acima de 65 anos, subiu 50%.", publico: "Estados Unidos, 2002 a 2013", fonte: ["dopamina", "capítulo 1"] },
      { valor: "80%", texto: "Dos homens internados em um estudo, 80% já não tinham critérios de depressão clínica depois de um mês sem beber.", publico: "Estudo de Schuckit, ano não informado", fonte: ["dopamina", "capítulo 4"] },
      { valor: "1,5%", texto: "Das doenças no mundo são atribuídas ao álcool e às drogas ilícitas. Nos Estados Unidos, são mais de 5%.", publico: "Mundo e Estados Unidos, ano não informado", fonte: ["dopamina", "capítulo 1"] }
    ]
  },
  drogas: {
    ciclo: ["Uma pausa no trabalho", "Fumar", "Alguns minutos de descanso e conversa"],
    itens: [
      { titulo: "Cigarro", texto: "O tabagismo é uma doença crônica causada pela dependência da nicotina. Ele contribui para vários tipos de câncer e para outras doenças, como infecções respiratórias e osteoporose. A fumaça também faz mal a quem está perto.", fonte: "inca" },
      { titulo: "Cigarro eletrônico", texto: "A fabricação, a importação e a venda são proibidas no Brasil pela Anvisa (RDC 855/2024).", fonte: "inca" },
      { titulo: "Maconha", texto: "Pode causar dependência. O uso crônico prejudica a memória e irrita as vias respiratórias. Em doses altas, pode provocar confusão, pânico e alucinações.", fonte: "senad" },
      { titulo: "Cocaína e crack", texto: "Causam dependência. Aceleram o coração e aumentam a pressão. Quando o efeito passa, podem vir exaustão e depressão, o que empurra para um novo uso. A overdose pode matar.", fonte: "senad" },
      { titulo: "Inalantes", texto: "Podem causar morte súbita e, em quem usa há muito tempo, danos ao cérebro que não têm volta.", fonte: "senad" }
    ], numeros: [
      { valor: "11,7%", texto: "Fumam cigarro.", publico: "14 anos ou mais, 2023", fonte: ["lenadTabaco", "p. 56"] },
      { valor: "11,5%", texto: "Dos adultos das capitais fumam.", publico: "Capitais e Distrito Federal, 2024", fonte: ["vigitel", "p. 100"] },
      { valor: "3,2%", texto: "Têm dependência de nicotina: cerca de 4,9 milhões de pessoas.", publico: "12 a 65 anos, 2015", fonte: ["lnud", "p. 98"] },
      { valor: "477", texto: "Mortes por dia ligadas ao tabaco.", publico: "Brasil, estudo de 2024", fonte: ["incaNota", "p. 6 do PDF"] },
      { valor: "1,2%", texto: "Têm transtorno por uso de maconha: cerca de 2 milhões de pessoas.", publico: "14 anos ou mais, 2023", fonte: ["lenadCannabis", "p. 87"] },
      { valor: "0,72%", texto: "Têm dependência de cocaína ou crack: cerca de 1,19 milhão de pessoas.", publico: "14 anos ou mais, 2023", fonte: ["lenadCocaina", "p. 58 do PDF"] }
    ], mundo: [
      { valor: "6 milhões", texto: "De mortes estimadas por ano ligadas ao cigarro. São vendidos 6,5 trilhões de cigarros por ano.", publico: "Mundo, ano não informado", fonte: ["dopamina", "capítulo 1"] },
      { valor: "+150%", texto: "Foi quanto a nicotina aumentou a liberação de dopamina. O chocolate aumentou 55%, o sexo 100%, a cocaína 225% e a anfetamina 1.000%.", publico: "Estudo em ratos", fonte: ["dopamina", "capítulo 3"] }
    ]
  },
  medicamentos: {
    ciclo: ["Deitar e não conseguir dormir", "Tomar um calmante por conta própria", "Alívio rápido"],
    aviso: "As informações abaixo são sobre os benzodiazepínicos, um grupo de calmantes e remédios para dormir. Outros remédios têm outros riscos.",
    itens: [
      { titulo: "Perde o efeito", texto: "O corpo se acostuma e, com o tempo, o remédio ajuda menos na ansiedade e no sono.", fonte: "ismp" },
      { titulo: "Causa dependência", texto: "Na retirada podem aparecer ansiedade, insônia, irritação, tremor, suor e coração acelerado.", fonte: "ismp" },
      { titulo: "Na mente", texto: "O uso prolongado pode prejudicar a memória e a atenção e causar confusão mental.", fonte: "ismp" },
      { titulo: "Bom saber", texto: "A retirada é lenta, com redução da dose ao longo de semanas. Só faça isso com um profissional de saúde.", fonte: "ismp" }
    ], numeros: [
      { valor: "2,1 milhões", texto: "Usaram calmantes (benzodiazepínicos) sem receita ou fora da prescrição em 12 meses.", publico: "12 a 65 anos, 2015", fonte: ["lnud", "p. 100"] },
      { valor: "2,2 milhões", texto: "Usaram opiáceos sem receita ou fora da prescrição em 12 meses.", publico: "12 a 65 anos, 2015", fonte: ["lnud", "p. 100"] },
      { valor: "0,2%", texto: "Têm dependência de calmantes.", publico: "12 a 65 anos, 2015", fonte: ["lnud", "p. 132"] }
    ], mundo: [
      { valor: "+67%", texto: "Foi quanto cresceu o número de adultos com receita de benzodiazepínicos: de 8,1 para 13,5 milhões.", publico: "Estados Unidos, 1996 a 2013", fonte: ["dopamina", "capítulo 2"] },
      { valor: "1 em cada 10", texto: "Ou mais: é a parte das pessoas que toma antidepressivo.", publico: "Estados Unidos, ano não informado", fonte: ["dopamina", "capítulo 2"] }
    ]
  },
  apostas: {
    lei: { texto: "As bets, que são as apostas esportivas e os jogos online, estão proibidas no Brasil desde 25 de setembro de 2026 por uma medida provisória, que ainda depende do Congresso. A proibição não atinge a Mega-Sena.", fonte: "mp1394" },
    ciclo: ["Uma notificação do aplicativo", "Apostar", "A emoção de talvez ganhar"],
    itens: [
      { titulo: "No dinheiro", texto: "Pode levar à pobreza, porque tira da casa o dinheiro de itens essenciais.", fonte: "omsApostas" },
      { titulo: "Nas relações", texto: "Os danos incluem fim de relacionamentos e violência na família.", fonte: "omsApostas" },
      { titulo: "Na mente", texto: "Está ligada a mais casos de transtornos mentais e de suicídio. Se você pensa nisso, ligue 188 agora.", fonte: "omsApostas" },
      { titulo: "O truque do “quase”", texto: "Em um estudo, o cérebro de jogadores com problema reagiu à quase vitória de um jeito parecido com a vitória. Caça-níqueis foram reprogramados para mostrar mais “quases”.", fonte: ["habito", "capítulo 9"] }
    ], numeros: [
      { valor: "17,6%", texto: "Apostaram no último ano: cerca de 28 milhões de pessoas.", publico: "14 anos ou mais, 2023", fonte: ["lenadApostas", "p. 32"] },
      { valor: "7,3%", texto: "Têm jogo de risco ou problemático: cerca de 10,9 milhões de pessoas.", publico: "14 anos ou mais, 2023", fonte: ["lenadApostas", "p. 40 e 41"] },
      { valor: "0,8%", texto: "Têm provável transtorno do jogo: cerca de 1,4 milhão de pessoas.", publico: "14 anos ou mais, 2023", fonte: ["lenadApostas", "p. 40"] },
      { valor: "55,2%", texto: "Dos adolescentes que apostaram no último ano têm jogo de risco ou problemático. Entre quem usa sites de apostas esportivas, são 66,8%.", publico: "Quem apostou no último ano, 2023", fonte: ["lenadApostas", "p. 43 e 48"] }
    ], mundo: [
      { valor: "Perder também prende", texto: "Pessoas com jogo patológico tiveram aumento marcante de dopamina também ao perder. A liberação foi maior quando a chance de ganhar era perto de 50%.", publico: "Estudo de Linnet e colegas, 2010", fonte: ["dopamina", "capítulo 3"] }
    ], banca: true
  },
  videogames: {
    ciclo: ["Tédio depois da aula ou do trabalho", "Jogar", "Desafio e companhia online"],
    itens: [
      { titulo: "Quando é transtorno", texto: "A Organização Mundial da Saúde reconhece o transtorno do jogo eletrônico: perder o controle, colocar o jogo acima de outras atividades e continuar apesar dos prejuízos.", fonte: "omsJogos" },
      { titulo: "No que reparar", texto: "Observe o tempo que você passa jogando e mudanças na sua saúde física, na sua mente e na convivência com as pessoas.", fonte: "omsJogos" },
      { titulo: "Bom saber", texto: "Jogar não é doença. Os estudos indicam que o transtorno atinge só uma pequena parte de quem joga.", fonte: "omsJogos" }
    ], numeros: [
      { valor: "28,17%", texto: "Dos alunos ouvidos tinham uso problemático de videogames. Este número não vale para o país inteiro. Não encontramos pesquisa nacional sobre o tema.", publico: "3.939 alunos do 8º ano, publicado em 2022", fonte: "brandao" }
    ]
  },
  pornografia: {
    ciclo: ["Estar só, à noite, com o celular", "Ver pornografia", "Aliviar a tensão ou a solidão"],
    itens: [
      { titulo: "O que a medicina reconhece", texto: "A classificação internacional de doenças (CID-11) descreve o transtorno do comportamento sexual compulsivo: não conseguir controlar impulsos sexuais repetidos por cerca de seis meses ou mais, a ponto de descuidar da saúde.", fonte: "cid11" },
      { titulo: "O que ainda se discute", texto: "Os especialistas ainda debatem se esse transtorno deve ser chamado de vício. Na CID-11 ele aparece como transtorno do controle de impulsos.", fonte: "cid11" },
      { titulo: "Acesso fácil", texto: "Quanto mais fácil o acesso a algo que dá prazer rápido, maior o risco de dependência.", fonte: ["dopamina", "capítulo 1"] },
      { titulo: "Bom saber", texto: "Sentir culpa por motivo moral, sozinho, não quer dizer que a pessoa tem um transtorno.", fonte: "cid11" }
    ], numeros: [
      { valor: "6,3%", texto: "Dos participantes tinham risco de uso problemático de pornografia. Este número não vale para o país inteiro. Não encontramos pesquisa nacional sobre o tema. Outros dois questionários do mesmo estudo deram 17,7% e 24,9%.", publico: "3.324 participantes do Brasil, publicado em 2024", fonte: ["bothe", "p. 9 do PDF"] }
    ]
  }
};

/*
  Por que a banca sempre ganha. As contas foram feitas para o app com os dados oficiais das fontes.
  A parte dos prêmios da Mega-Sena vem da MP 1.407, de 10/12/2026, e pode mudar.
*/
const BANCA = {
  intro: "Quem organiza o jogo devolve em prêmios menos do que recebe. Quanto mais a pessoa joga, mais a perda dela se aproxima dessa diferença.",
  topicos: [
    { titulo: "Mega-Sena: qual é a chance?",
      texto: "A aposta de 6 números custa R$ 6,00.",
      tabela: [["Aposta", "Preço", "Chance na sena"], ["6 números", "R$ 6,00", "1 em 50.063.860"], ["7 números", "R$ 42,00", "1 em 7.151.980"], ["15 números", "R$ 30.030,00", "1 em 10.003"]],
      lista: ["Com 6 números, a chance é de 1 em 154.518 na quina e de 1 em 2.332 na quadra.", "<b>Jogar mais números não dá vantagem.</b> Com 7 números a chance é 7 vezes maior, e o preço também."],
      fontes: ["caixa"] },
    { titulo: "Mega-Sena: para onde vai o dinheiro?",
      texto: "Só 41,68% do dinheiro arrecadado vai para prêmios, já contando o imposto de renda.",
      calculo: true,
      lista: ["<b>Em média, cada aposta de R$ 6,00 perde R$ 3,50.</b> A conta é 6,00 × 41,68% = R$ 2,50 de volta.", "<b>Uma vida apostando:</b> uma aposta simples nos 3 sorteios da semana, por 50 anos, custa R$ 46.800. A chance de acertar a sena ao menos uma vez é de cerca de 1 em 6.419, ou 0,016%.", "<b>Todas as combinações:</b> custariam R$ 300.383.160.", "<b>Compare:</b> tirar 25 caras seguidas na moeda (1 em 33.554.432) é mais provável do que acertar a sena com uma aposta simples."],
      fontes: ["mp1407", "caixa"] },
    { titulo: "Bets: quanto as pessoas perderam?",
      texto: "Em 2025, 25,2 milhões de brasileiros apostaram nas empresas autorizadas, que ficaram com cerca de R$ 37 bilhões depois de pagar os prêmios.",
      calculo: true,
      lista: ["<b>Perda média:</b> cerca de R$ 1.468 por apostador no ano."],
      fontes: ["fazenda"] },
    { titulo: "Bets: e se eu reapostar o que sobrou?",
      texto: "As regras de 2024 exigiam que cada jogo online devolvesse, em teoria, pelo menos 85% do valor apostado. Com esse mínimo, quem começa com R$ 1.000 e reaposta tudo fica, em média, com:",
      calculo: true,
      tabela: [["Rodadas", "Sobra média"], ["1", "R$ 850,00"], ["5", "R$ 443,71"], ["10", "R$ 196,87"], ["20", "R$ 38,76"]],
      lista: ["É uma média matemática. Uma pessoa pode ganhar em uma rodada, mas o conjunto dos apostadores perde."],
      fontes: ["portaria1207"] }
  ]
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
    cuidado: "Vá no seu ritmo, sem forçar. Se ficar desconfortável, pare e respire normalmente.",
    fonte: "cleveland"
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
  tempo: { texto: "Tempo", exemplo: "Definir dias e horários em que não vou fazer." },
  regra: { texto: "Regra clara", exemplo: "Decidir antes o que está fora: certos lugares, valores ou companhias." }
};

/* ---------- Onde buscar ajuda (conferido em dezembro de 2026) ----------
   A autoexclusão das bets saiu daqui: a plataforma está indisponível desde a MP 1.394/2026,
   que proibiu as bets. A MP depende de votação no Congresso até março de 2027; conferir de novo depois.
   Aviso: https://www.gov.br/fazenda/pt-br/composicao/orgaos/secretaria-de-premios-e-apostas/autoexclusao */
const AJUDA = {
  caps: { nome: "CAPS", texto: "Centros de Atenção Psicossocial do SUS. Atendem problemas de saúde mental e com álcool e outras drogas, de graça. Você pode ir direto ou ser encaminhado por outro serviço de saúde." },
  ubs: { nome: "Posto de saúde (UBS)", texto: "Atendimento gratuito do SUS perto de casa. Conte o que está acontecendo e peça orientação em saúde mental." },
  fumo: { nome: "Parar de fumar pelo SUS", texto: "Vá a um posto de saúde e diga que quer parar de fumar. O tratamento é gratuito, com acompanhamento e remédio quando for indicado." },
  aa: { nome: "Alcoólicos Anônimos", texto: "Grupos gratuitos de apoio para quem quer parar de beber.", link: "https://www.aa.org.br", rotulo: "Abrir aa.org.br" },
  na: { nome: "Narcóticos Anônimos", texto: "Grupos gratuitos de apoio para quem quer parar de usar drogas.", link: "https://www.na.org.br", rotulo: "Abrir na.org.br" },
  ja: { nome: "Jogadores Anônimos", texto: "Grupos gratuitos, com reuniões presenciais e online. Procure por “Jogadores Anônimos” e o nome da sua cidade." },
  susapostas: { nome: "Consulta online do SUS sobre apostas", texto: "No aplicativo Meu SUS Digital, entre em “Miniapps” e toque em “Problemas com jogos de apostas?”. Você responde a um autoteste anônimo e, se o risco for moderado ou elevado, é encaminhado para consulta por vídeo, gratuita e sigilosa. Precisa de conta gov.br." }
};

/* ---------- Referências (ABNT) ---------- */
const REFERENCIAS = [
  "DUHIGG, Charles. <b>O poder do hábito</b>: por que fazemos o que fazemos na vida e nos negócios. Tradução: Rafael Mantovani. Rio de Janeiro: Objetiva, 2012.",
  "LEMBKE, Anna. <b>Nação dopamina</b>: por que o excesso de prazer está nos deixando infelizes e o que podemos fazer para mudar. Tradução: Elisa Nazarian. São Paulo: Vestígio, 2022.",
  "DWECK, Carol S. <b>Mindset</b>: a nova psicologia do sucesso. Tradução: S. Duarte. Rio de Janeiro: Objetiva, 2017."
];
