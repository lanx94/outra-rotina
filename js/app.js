/*
  FUNCIONAMENTO DO APP
  Cada tela tem um endereço (#/tema/alcool, #/ajuda...). Quando o endereço
  muda, a função navegar() desenha a tela certa.

  Privacidade: as respostas ficam só na variável "estado", na memória do
  celular. Nada é gravado nem enviado. Fechou o app, apagou.
*/

const estado = { tema: null, respostas: {}, plano: {} };
const conteudo = document.getElementById("conteudo");
const telaFeedback = document.getElementById("tela-feedback");

/* Troca caracteres especiais para que um texto digitado nunca vire código na página */
function seguro(texto) {
  const caixa = document.createElement("div");
  caixa.textContent = texto;
  return caixa.innerHTML.replace(/"/g, "&quot;");
}

function desenhar(html) {
  telaFeedback.hidden = true;
  conteudo.hidden = false;
  conteudo.innerHTML = `<div class="tela">${html}</div>`;
}

/* ---------- Peças visuais ---------- */

/* O anel do hábito: três setas (deixa, rotina, recompensa) */
function anel(classe = "") {
  return `
  <svg class="anel ${classe}" viewBox="0 0 320 250" role="img" aria-label="O ciclo do hábito: a deixa leva à rotina, a rotina leva à recompensa, e a recompensa reforça a deixa.">
    <g stroke-width="20" stroke-linejoin="round">
      <g class="arco deixa"><path d="M91.1 161.6A78 78 0 0 1 114.2 61.9" fill="none"/><path class="ponta" d="M127.4 83.2L149.1 47.8L96.6 43.8z"/></g>
      <g class="arco rotina"><path d="M162.7 47.0A78 78 0 0 1 237.6 116.8" fill="none"/><path class="ponta" d="M212.5 117.6L232.3 154.2L262.0 110.7z"/></g>
      <g class="arco recompensa"><path d="M226.1 166.3A78 78 0 0 1 128.3 196.3" fill="none"/><path class="ponta" d="M140.1 174.1L98.5 173.0L121.4 220.5z"/></g>
    </g>
    <g class="anel-texto" text-anchor="middle">
      <text x="42" y="76">Deixa</text>
      <text x="284" y="76">Rotina</text>
      <text x="160" y="243">Recompensa</text>
    </g>
  </svg>`;
}

const ICONES = {
  alcool: '<path d="M7 3h10l-1 7a4 4 0 0 1-8 0z"/><path d="M12 14v6M8 21h8M7.6 7h8.8"/>',
  drogas: '<path d="M2 15h15v4H2zM6 15v4M20 15v4"/><path d="M17 11c0-3 3-2 3-5V4M13 11c0-2 2-2 2-4"/>',
  medicamentos: '<rect x="2" y="8" width="20" height="8" rx="4" transform="rotate(-45 12 12)"/><path d="m9 9 6 6"/>',
  apostas: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8.5 8.5h.01M15.5 8.5h.01M12 12h.01M8.5 15.5h.01M15.5 15.5h.01" stroke-width="2.6"/>',
  videogames: '<path d="M7 7h10a5 5 0 0 1 5 5v2a3.5 3.5 0 0 1-6.5 2h-7A3.5 3.5 0 0 1 2 14v-2a5 5 0 0 1 5-5z"/><path d="M8 10v4M6 12h4M16 11h.01M18 13h.01"/>',
  pornografia: '<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M9.5 9.5l5 5M14.5 9.5l-5 5"/>'
};
function icone(id) {
  return `<svg class="icone" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONES[id]}</svg>`;
}

function fonte(f) {
  if (!f) return "";
  const [chave, local] = Array.isArray(f) ? f : [f, ""];
  const onde = local ? `, ${local}` : "";
  if (LIVROS[chave]) return `<p class="fonte">Fonte: ${LIVROS[chave]}${onde}</p>`;
  return `<p class="fonte">Fonte: <a href="${FONTES[chave].link}" target="_blank" rel="noopener noreferrer">${FONTES[chave].nome}</a>${onde}</p>`;
}

function cartaoAjuda(id) {
  const a = AJUDA[id];
  const link = a.link ? `<a class="link" href="${a.link}" target="_blank" rel="noopener noreferrer">${a.rotulo}</a>` : "";
  return `<li class="contato"><h3>${a.nome}</h3><p>${a.texto}</p>${link}</li>`;
}

const LINHA_CVV = `
  <a class="telefone" href="tel:188"><strong>188</strong><span>CVV. Conversa sigilosa, 24 horas, ligação gratuita</span></a>`;

const ASSINATURA = `
  <footer class="assinatura">
    <img class="so-claro" src="marca/logo-positivo.png" alt="Marineli Systems" width="560" height="230">
    <img class="so-escuro" src="marca/logo-negativo.png" alt="Marineli Systems" width="560" height="230">
  </footer>`;

/* Aviso para quem não pode parar de uma vez */
function avisoDeParada(t) {
  return t.abstinencia ? `<p class="alerta">${t.abstinencia}</p>${fonte(t.fonteAbstinencia)}` : "";
}

/* ---------- Telas ---------- */

function telaInicio() {
  desenhar(`
    <section class="abertura">
      <div>
        <h1 tabindex="-1">Todo hábito é um ciclo. Dá para mudar o caminho.</h1>
        <p>Escolha um tema e responda 9 perguntas rápidas. Você vai entender o que dispara o hábito e o que fazer com isso.</p>
        <a class="botao verde vontade" href="#/vontade">Estou com vontade agora</a>
      </div>
      ${anel("animado")}
    </section>
    <a class="chamada-entender" href="#/entender"><strong>Entenda o hábito</strong><span>Como ele nasce, por que é difícil largar e que problemas pode causar</span></a>
    <h2>Sobre o que você quer pensar?</h2>
    <ul class="temas">
      ${Object.entries(TEMAS).map(([id, t]) => `<li><a href="#/tema/${id}">${icone(id)}<span>${t.nome}</span></a></li>`).join("")}
    </ul>
    <p class="miudo">Sem cadastro. Suas respostas não são salvas nem enviadas. O app não faz diagnóstico.</p>
    <div id="instalar"></div>
    <p class="rodape-links"><a class="link" href="#/sobre">Sobre o app e fontes</a> <a class="link" href="#/feedback">Opinar</a></p>
    ${ASSINATURA}
  `);
  mostrarInstalacao();
}

function telaTema(id) {
  const t = TEMAS[id];
  desenhar(`
    <a class="voltar" href="#/">Trocar de tema</a>
    <h1 tabindex="-1">${t.nome}</h1>
    <p>São 9 perguntas. Pense nos <strong>últimos três meses</strong> e responda com sinceridade. Só você vai ver.</p>
    <p>No final, o app mostra os sinais que você marcou e o que cada um quer dizer. É uma reflexão, não um exame. Só um profissional pode dar diagnóstico.</p>
    ${t.semPlano ? avisoDeParada(t) : ""}
    <button class="botao verde" id="comecar">Começar</button>
    <p><a class="link" href="#/entender/${id}">Antes, quero entender os problemas</a></p>
  `);
  document.getElementById("comecar").onclick = () => {
    estado.tema = id;
    estado.respostas = {};
    estado.plano = {};
    location.hash = `#/pergunta/${id}/1`;
  };
}

function telaPergunta(id, numero) {
  const perguntas = perguntasDoTema(TEMAS[id]);
  const p = perguntas[numero - 1];
  /* Sem as respostas anteriores (página recarregada, por exemplo), recomeça */
  const faltaAlguma = perguntas.slice(0, numero - 1).some(q => !(q.id in estado.respostas));
  if (!p || estado.tema !== id || faltaAlguma) return trocarEndereco(`#/tema/${id}`);

  desenhar(`
    <a class="voltar" href="${numero === 1 ? `#/tema/${id}` : `#/pergunta/${id}/${numero - 1}`}">Voltar</a>
    <div class="progresso" role="progressbar" aria-label="Progresso" aria-valuemin="1" aria-valuemax="${perguntas.length}" aria-valuenow="${numero}">
      ${perguntas.map((_, i) => `<i class="${i < numero ? "feito" : ""}"></i>`).join("")}
    </div>
    <p class="miudo">Pergunta ${numero} de ${perguntas.length}</p>
    <h1 class="pergunta" tabindex="-1">${p.texto}</h1>
    <div class="respostas">
      ${RESPOSTAS.map(r => `<button data-valor="${r.valor}" aria-pressed="${estado.respostas[p.id] === r.valor}">${r.texto}</button>`).join("")}
    </div>
  `);
  conteudo.querySelectorAll(".respostas button").forEach(botao => {
    botao.onclick = () => {
      estado.respostas[p.id] = Number(botao.dataset.valor);
      location.hash = numero < perguntas.length ? `#/pergunta/${id}/${numero + 1}` : `#/resultado/${id}`;
    };
  });
}

/*
  Define qual mensagem aparece no resultado.
  Esta regra foi criada para o projeto e serve só para reflexão.
  Ela não é um teste validado e por isso o app não mostra pontuação.
*/
function calcularNivel(respostas) {
  const valores = Object.values(respostas);
  const soma = valores.reduce((a, b) => a + b, 0);
  const frequentes = valores.filter(v => v === 2).length;
  if (frequentes >= 4 || soma >= 9) return "muitos";
  /* Prejuízo ou risco direto pedem atenção mesmo quando aparecem sozinhos */
  if (soma >= 3 || respostas.problemas > 0 || respostas.extra > 0) return "alguns";
  return "poucos";
}

function respondeuTudo(id) {
  return estado.tema === id && perguntasDoTema(TEMAS[id]).every(p => p.id in estado.respostas);
}

function telaResultado(id) {
  if (!respondeuTudo(id)) return trocarEndereco(`#/tema/${id}`);
  const t = TEMAS[id];
  const nivel = calcularNivel(estado.respostas);
  const r = RESULTADOS[nivel];

  const marcados = perguntasDoTema(t)
    .filter(p => estado.respostas[p.id] > 0)
    .sort((a, b) => estado.respostas[b.id] - estado.respostas[a.id])
    .map(p => ({ ...(p.id === "extra" ? t.extraSinal : SINAIS[p.id]), valor: estado.respostas[p.id] }));

  const listaSinais = marcados.length ? `
    <h2>O que você marcou</h2>
    <ul class="sinais">
      ${marcados.map(s => `
        <li>
          <p class="etiqueta ${s.valor === 2 ? "forte" : ""}">${RESPOSTAS[s.valor].texto}</p>
          <h3>${s.titulo}</h3>
          <p>${s.texto}</p>
          ${fonte(s.fonte)}
        </li>`).join("")}
    </ul>` : "";

  const blocoAjuda = `
    <h2>Com quem conversar</h2>
    ${nivel === "muitos" ? LINHA_CVV : ""}
    <ul class="contatos">${t.ajuda.map(cartaoAjuda).join("")}</ul>`;

  const blocoPlano = t.semPlano ? "" : `
    <section class="chamada">
      <h2>Monte sua outra rotina</h2>
      <p>A regra de O Poder do Hábito é manter o gatilho e a recompensa, e trocar só o que se faz no meio. O app ajuda você a escrever esse plano em 4 passos.</p>
      <a class="botao verde" href="#/plano/${id}">Montar meu plano</a>
    </section>`;

  desenhar(`
    <p class="miudo">${t.nome}</p>
    <h1 tabindex="-1">${r.titulo}</h1>
    <p>${r.texto}</p>
    ${nivel !== "poucos" ? avisoDeParada(t) : ""}
    ${nivel === "muitos" ? blocoAjuda + listaSinais + blocoPlano : listaSinais + blocoPlano + blocoAjuda}
    <p class="ainda">Se já tentou mudar e não deu, troque “eu não consigo” por “<strong>ainda</strong> não consegui”. Força de vontade não é algo que se tem ou não se tem. Ela precisa de ajuda.</p>
    ${fonte(["mindset", "capítulo 8"])}
    <p class="miudo">Este resultado é uma reflexão e não substitui a avaliação de um profissional de saúde.</p>
    <div class="acoes">
      <a class="botao claro" href="#/feedback">Opinar sobre o app</a>
      <a class="link" href="#/">Ver outro tema</a>
    </div>
  `);
}

/* ---------- Plano em 4 passos ---------- */

function opcoes(nome, itens, tipo = "radio") {
  return itens.map(([valor, texto, exemplo]) => `
    <label class="opcao">
      <input type="${tipo}" name="${nome}" value="${seguro(valor)}">
      <span>${texto}${exemplo ? `<small>${exemplo}</small>` : ""}</span>
    </label>`).join("");
}

function telaPlano(id) {
  const t = TEMAS[id];
  if (t.semPlano) return trocarEndereco(`#/tema/${id}`);
  estado.plano = {};
  desenhar(`
    <a class="voltar" href="${respondeuTudo(id) ? `#/resultado/${id}` : `#/tema/${id}`}">Voltar</a>
    <h1 tabindex="-1">Meu plano</h1>
    <p>A rotina que você quer mudar: <strong>${t.rotina}</strong>.</p>
    ${avisoDeParada(t)}
    <form id="form-plano">
      <fieldset class="passo deixa">
        <legend>1. O que costuma disparar a vontade?</legend>
        ${opcoes("deixa", DEIXAS.map(d => [d.id, d.texto, d.exemplo]))}
        <label class="campo">Qual, exatamente?
          <input type="text" name="deixaTexto" maxlength="80" autocomplete="off" placeholder="Ex.: sexta à noite, depois do trabalho">
        </label>
        ${fonte(["habito", "guia final"])}
      </fieldset>

      <fieldset class="passo recompensa">
        <legend>2. O que você busca de verdade?</legend>
        ${opcoes("recompensa", Object.entries(RECOMPENSAS).map(([k, v]) => [k, v.texto]))}
        ${fonte(["habito", "capítulo 3"])}
      </fieldset>

      <fieldset class="passo rotina">
        <legend>3. O que pode entregar isso no lugar?</legend>
        <div id="trocas"><p class="miudo">Responda o passo 2 para ver sugestões.</p></div>
        <label class="campo">Ou escreva a sua
          <input type="text" name="trocaTexto" maxlength="80" autocomplete="off">
        </label>
        ${fonte(["habito", "capítulo 3"])}
      </fieldset>

      <fieldset class="passo">
        <legend>4. Que barreira você vai criar?</legend>
        ${opcoes("barreira", Object.entries(BARREIRAS).map(([k, v]) => [k, v.texto, v.exemplo]), "checkbox")}
        ${fonte(["dopamina", "capítulo 5"])}
      </fieldset>

      <p id="erro-plano" class="erro" role="alert"></p>
      <button class="botao verde" type="submit">Ver meu plano</button>
    </form>
    <div id="plano-pronto"></div>
  `);

  const form = document.getElementById("form-plano");
  form.addEventListener("change", e => {
    if (e.target.name === "recompensa") {
      document.getElementById("trocas").innerHTML =
        opcoes("troca", RECOMPENSAS[e.target.value].trocas.map(x => [x, x]));
    }
  });
  form.addEventListener("submit", e => {
    e.preventDefault();
    montarPlano(new FormData(form), t);
  });
}

function minuscula(texto) {
  return texto.charAt(0).toLowerCase() + texto.slice(1);
}

function montarPlano(dados, t) {
  const deixa = DEIXAS.find(d => d.id === dados.get("deixa"));
  const recompensa = RECOMPENSAS[dados.get("recompensa")];
  const troca = (dados.get("trocaTexto").trim() || dados.get("troca") || "").trim();
  const erro = document.getElementById("erro-plano");

  const faltam = [];
  if (!deixa) faltam.push("o passo 1");
  if (!recompensa) faltam.push("o passo 2");
  if (!troca) faltam.push("o passo 3");
  if (faltam.length) {
    erro.textContent = `Falta responder ${faltam.join(", ").replace(/, ([^,]*)$/, " e $1")}.`;
    return;
  }
  erro.textContent = "";

  const detalhe = dados.get("deixaTexto").trim();
  const barreiras = dados.getAll("barreira").map(b => BARREIRAS[b]);
  const quando = detalhe ? `${deixa.inicio} (${minuscula(detalhe)})` : deixa.inicio;

  const linhas = [
    `Quando ${quando}, em vez de ${t.rotina} eu vou ${"\u201C"}${minuscula(troca)}${"\u201D"}, porque o que eu busco é ${minuscula(recompensa.texto)}.`,
    ...barreiras.map(b => `Barreira de ${minuscula(b.texto)}: ${minuscula(b.exemplo)}`),
    "Se eu escorregar, isso não apaga o que já fiz. Vou olhar o que disparou a vontade e ajustar o plano.",
    "Se ficar pesado, ligo 188 (CVV) ou procuro o posto de saúde."
  ];

  const lugar = document.getElementById("plano-pronto");
  lugar.innerHTML = `
    <section class="plano">
      <h2 tabindex="-1">Seu plano</h2>
      <p class="frase">${seguro(linhas[0])}</p>
      <ul>${linhas.slice(1).map(l => `<li>${seguro(l)}</li>`).join("")}</ul>
      ${fonte(["mindset", "capítulo 8"])}
      <button class="botao" id="copiar">Copiar plano</button>
      <p id="aviso-copia" class="miudo" role="status">O app não salva o plano. Copie se quiser guardar.</p>
      <a class="link" href="#/feedback">Opinar sobre o app</a>
    </section>`;
  lugar.querySelector("h2").focus();

  document.getElementById("copiar").onclick = async () => {
    const aviso = document.getElementById("aviso-copia");
    try {
      await navigator.clipboard.writeText(linhas.join("\n"));
      aviso.textContent = "Plano copiado. Cole onde só você veja.";
    } catch {
      aviso.textContent = "Não deu para copiar. Selecione o texto ou tire um print.";
    }
  };
}

/* ---------- Hora da vontade: respiração guiada ---------- */

let pararExercicio = () => {}; // a tela aberta troca por uma função que desliga a animação

function telaVontade(id) {
  const ex = EXERCICIOS[id];
  const outros = Object.entries(EXERCICIOS).filter(([k]) => k !== id);
  desenhar(`
    <h1 tabindex="-1">Respire comigo antes de decidir</h1>
    <p>${ex.nome}. ${ex.resumo}</p>
    <div class="respiro">
      <svg viewBox="0 0 240 240" aria-hidden="true">
        <rect class="trilho" x="20" y="20" width="200" height="200" rx="12"/>
        <circle class="bolinha" r="13" cx="20" cy="220"/>
      </svg>
      <div class="respiro-texto">
        <strong id="fase" aria-live="assertive">Prepare-se</strong>
        <span id="segundos" aria-hidden="true"></span>
      </div>
    </div>
    <p id="volta" class="miudo centro"></p>
    <div class="acoes"><button class="botao claro" id="pausar">Pausar</button></div>
    <p class="miudo">${ex.cuidado}</p>
    ${fonte(ex.fonte)}
    ${outros.length ? `<h2>Outros exercícios</h2><ul class="contatos">${outros.map(([k, o]) =>
      `<li class="contato"><h3>${o.nome}</h3><p>${o.resumo}</p><a class="link" href="#/vontade/${k}">Fazer este</a></li>`).join("")}</ul>` : ""}
  `);
  rodarExercicio(ex);
}

/* Caminho da bolinha: sobe, anda para a direita, desce e volta para a esquerda */
const CANTOS = [[20, 220], [20, 20], [220, 20], [220, 220]];

function rodarExercicio(ex) {
  const elFase = document.getElementById("fase");
  const elSegundos = document.getElementById("segundos");
  const elVolta = document.getElementById("volta");
  const botao = document.getElementById("pausar");
  const bolinha = conteudo.querySelector(".bolinha");
  const semMovimento = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const duracaoVolta = ex.fases.reduce((soma, f) => soma + f.segundos, 0);
  let tempo = -3; // 3 segundos para a pessoa se ajeitar
  let anterior = null;
  let pausado = false;
  let quadro = 0;
  let faseAtual = null;
  let telaAcesa = null;
  let ativo = true;

  /* Pede para o celular não apagar a tela durante o exercício */
  navigator.wakeLock?.request("screen").then(t => {
    if (ativo) telaAcesa = t; else t.release();
  }).catch(() => {});

  pararExercicio = () => {
    ativo = false;
    cancelAnimationFrame(quadro);
    telaAcesa?.release();
    pararExercicio = () => {};
  };

  function passo(agora) {
    if (!ativo) return;
    /* O limite evita um salto quando a pessoa sai do app e volta */
    if (anterior !== null && !pausado) tempo += Math.min((agora - anterior) / 1000, 0.25);
    anterior = agora;

    if (tempo < 0) {
      elSegundos.textContent = Math.ceil(-tempo);
    } else {
      const volta = Math.floor(tempo / duracaoVolta);
      if (volta >= ex.voltas) {
        pararExercicio();
        return telaDepoisDeRespirar();
      }
      let resto = tempo % duracaoVolta;
      let i = 0;
      while (resto >= ex.fases[i].segundos) resto -= ex.fases[i++].segundos;

      const chave = `${volta}-${i}`;
      if (chave !== faseAtual) {
        faseAtual = chave;
        elFase.textContent = ex.fases[i].texto;
        elVolta.textContent = `Volta ${volta + 1} de ${ex.voltas}`;
        navigator.vibrate?.(60); // ajuda quem está de olhos fechados (Android)
      }
      elSegundos.textContent = Math.ceil(ex.fases[i].segundos - resto);

      const [x1, y1] = CANTOS[i % 4];
      const [x2, y2] = CANTOS[(i + 1) % 4];
      const parte = semMovimento ? 0 : resto / ex.fases[i].segundos;
      bolinha.setAttribute("cx", x1 + (x2 - x1) * parte);
      bolinha.setAttribute("cy", y1 + (y2 - y1) * parte);
    }
    quadro = requestAnimationFrame(passo);
  }

  botao.onclick = () => {
    pausado = !pausado;
    botao.textContent = pausado ? "Continuar" : "Pausar";
  };
  quadro = requestAnimationFrame(passo);
}

function telaDepoisDeRespirar() {
  desenhar(`
    <h1 tabindex="-1">Como está a vontade agora?</h1>
    <div class="respostas">
      <button id="passou">Passou ou diminuiu</button>
      <button id="forte">Ainda está forte</button>
    </div>
  `);
  conteudo.querySelector("h1").focus({ preventScroll: true });
  window.scrollTo(0, 0);
  document.getElementById("passou").onclick = () => telaVontadePassou(true);
  document.getElementById("forte").onclick = () => telaVontadePassou(false);
}

function telaVontadePassou(passou) {
  const repare = `
    <h2>Descubra o que disparou</h2>
    <p>Pense na resposta destas cinco perguntas. Quando a vontade voltar, compare. O que se repetir é o seu gatilho.</p>
    <ul class="repare">${REPARE.map(r => `<li>${r}</li>`).join("")}</ul>
    ${fonte(["habito", "guia final"])}`;

  desenhar(passou ? `
    <h1 tabindex="-1">Você abriu um espaço entre a vontade e a ação</h1>
    <p>É nesse espaço que dá para escolher.</p>
    ${fonte(["dopamina", "capítulo 5"])}
    ${repare}
    <div class="acoes">
      <a class="botao verde" href="#/">Entender meu hábito</a>
      <button class="botao claro" id="de-novo">Respirar de novo</button>
    </div>` : `
    <h1 tabindex="-1">Tudo bem. Vamos por partes</h1>
    <ul class="repare">
      <li><strong>Saia de perto.</strong> Mude de cômodo, vá para a rua ou deixe o celular longe.</li>
      <li><strong>Faça outra coisa por 15 minutos</strong> e veja se a vontade continua.</li>
      <li><strong>Fale com alguém</strong> de confiança. Pode ser por mensagem.</li>
    </ul>
    <div class="acoes"><button class="botao verde" id="de-novo">Respirar de novo</button></div>
    <h2>Se precisar conversar agora</h2>
    ${LINHA_CVV}
    <p><a class="link" href="#/ajuda">Ver todos os contatos de ajuda</a></p>
    ${repare}`);
  document.getElementById("de-novo").onclick = navegar;
  conteudo.querySelector("h1").focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

/* ---------- Entenda o hábito ---------- */

function telaEntender() {
  desenhar(`
    <h1 tabindex="-1">Entenda o hábito</h1>
    <p>Como um hábito nasce, por que é difícil largar e o que ajuda a mudar.</p>
    ${anel()}
    <div class="topicos">
      ${ENTENDER.map((e, i) => `
        <details ${i === 0 ? "open" : ""}>
          <summary>${e.titulo}</summary>
          <p>${e.texto}</p>
          ${e.fontes.map(fonte).join("")}
        </details>`).join("")}
    </div>
    <h2>Os problemas de cada hábito</h2>
    <ul class="temas">
      ${Object.entries(TEMAS).map(([id, t]) => `<li><a href="#/entender/${id}">${icone(id)}<span>${t.nome}</span></a></li>`).join("")}
    </ul>
  `);
}

function listaNumeros(titulo, itens, aviso = "") {
  return `<h2>${titulo}</h2>${aviso ? `<p>${aviso}</p>` : ""}
    <ul class="numeros">${itens.map(n => `
      <li><strong>${n.valor}</strong><p>${n.texto}</p><p class="publico">Quem e quando: ${n.publico}</p>${fonte(n.fonte)}</li>`).join("")}
    </ul>`;
}

function tabela([titulos, ...linhas]) {
  return `<table class="tabela">
    <thead><tr>${titulos.map(t => `<th scope="col">${t}</th>`).join("")}</tr></thead>
    <tbody>${linhas.map(l => `<tr>${l.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody>
  </table>`;
}

function secaoBanca() {
  return `<h2>Por que a banca sempre ganha</h2><p>${BANCA.intro}</p>
    <div class="topicos">${BANCA.topicos.map(t => `
      <details>
        <summary>${t.titulo}</summary>
        <p>${t.texto}</p>
        ${t.tabela ? tabela(t.tabela) : ""}
        <ul class="contas">${t.lista.map(x => `<li>${x}</li>`).join("")}</ul>
        ${t.calculo ? `<p class="miudo">Cálculo feito para este app a partir dos dados da fonte.</p>` : ""}
        ${t.fontes.map(fonte).join("")}
      </details>`).join("")}
    </div>`;
}

function telaProblemas(id) {
  const p = PROBLEMAS[id];
  const [deixa, rotina, recompensa] = p.ciclo;
  desenhar(`
    <a class="voltar" href="#/entender">Entenda o hábito</a>
    <h1 tabindex="-1">${TEMAS[id].nome}: entenda os problemas</h1>
    ${p.lei ? `<div class="lei"><h2>O que diz a lei</h2><p>${p.lei.texto}</p>${fonte(p.lei.fonte)}</div>` : ""}
    <h2>Um exemplo de ciclo</h2>
    <ol class="ciclo">
      <li class="deixa"><b>Deixa</b>${deixa}</li>
      <li class="rotina"><b>Rotina</b>${rotina}</li>
      <li class="recompensa"><b>Recompensa</b>${recompensa}</li>
    </ol>
    <p class="miudo">Exemplo criado para este app. O seu ciclo pode ser outro.</p>
    <h2>O que pode causar</h2>
    ${p.aviso ? `<p>${p.aviso}</p>` : ""}
    <ul class="ideias">
      ${p.itens.map(x => `<li><h3>${x.titulo}</h3><p>${x.texto}</p>${fonte(x.fonte)}</li>`).join("")}
    </ul>
    ${listaNumeros(p.numeros.length > 1 ? "Em números, no Brasil" : "Um estudo no Brasil", p.numeros)}
    ${p.banca ? secaoBanca() : ""}
    ${p.mundo ? listaNumeros("O que diz o livro Nação Dopamina", p.mundo, "Estes dados não são do Brasil.") : ""}
    <div class="acoes">
      <a class="botao verde" href="#/tema/${id}">Responder às 9 perguntas</a>
      <a class="link" href="#/ajuda">Onde buscar ajuda</a>
    </div>
  `);
}

/* ---------- Ajuda, sobre e feedback ---------- */

function telaAjuda() {
  desenhar(`
    <h1 tabindex="-1">Onde buscar ajuda</h1>
    <p>Se você pensa em se machucar ou não está aguentando, ligue agora.</p>
    ${LINHA_CVV}
    <a class="telefone" href="tel:192"><strong>192</strong><span>SAMU. Emergência, overdose ou risco de vida</span></a>
    <p><a class="link" href="https://cvv.org.br/chat/" target="_blank" rel="noopener noreferrer">Prefiro conversar por chat com o CVV</a></p>
    <h2>Atendimento gratuito</h2>
    <ul class="contatos">${["ubs", "caps", "fumo", "susapostas"].map(cartaoAjuda).join("")}</ul>
    <h2>Grupos de apoio</h2>
    <ul class="contatos">${["aa", "na", "ja"].map(cartaoAjuda).join("")}</ul>
    <h2>Se você quer ajudar alguém</h2>
    <p>Escolha um momento calmo, fale do que você viu e de como se sente, sem acusar. Ofereça companhia para ir ao posto de saúde. Você também pode ligar para o CVV se precisar de apoio.</p>
  `);
}

function telaSobre() {
  desenhar(`
    <h1 tabindex="-1">Sobre o app</h1>
    <p>O Outra Rotina é um projeto de extensão de estudantes de Análise e Desenvolvimento de Sistemas. Ele ajuda a perceber hábitos que podem estar virando dependência e mostra onde buscar apoio.</p>
    <h2>O que ele não faz</h2>
    <p>Não dá diagnóstico e não substitui médico ou psicólogo. As perguntas e a regra do resultado foram escritas para este projeto, a partir das fontes abaixo. Não são um teste clínico validado.</p>
    <h2>Sua privacidade</h2>
    <p>Suas respostas e seu plano ficam só na memória do celular e somem quando você fecha o app. Só o formulário de opinião é enviado, e apenas quando você aperta o botão.</p>
    <h2>As ideias por trás</h2>
    <ul class="ideias">
      <li><h3>O ciclo do hábito</h3><p>Deixa, rotina e recompensa. Para mudar, mantenha a deixa e a recompensa e troque a rotina. Esta é a base do app.</p>${fonte(["habito", "capítulos 1 e 3"])}</li>
      <li><h3>A balança do prazer</h3><p>Prazer repetido faz a balança pesar para o lado do desconforto. Criar barreiras ajuda a não agir no impulso.</p>${fonte(["dopamina", "capítulos 3 e 5"])}</li>
      <li><h3>A pausa antes de agir</h3><p>Criar barreiras funciona como um botão de pausa entre o desejo e a ação.</p>${fonte(["dopamina", "capítulo 5"])}<p>A respiração quadrática não vem dos livros. Ela é um exercício de relaxamento para momentos de estresse.</p>${fonte("cleveland")}</li>
      <li><h3>O “ainda não”</h3><p>Força de vontade não é algo fixo. Quando não dá certo, vale mudar a estratégia em vez de se culpar.</p>${fonte(["mindset", "capítulo 8"])}</li>
    </ul>
    <h2>Referências</h2>
    <ul class="referencias">${REFERENCIAS.map(r => `<li>${r}</li>`).join("")}</ul>
    <h2>Fontes de saúde e dos números</h2>
    <ul class="referencias">${Object.values(FONTES).map(f => `<li><a href="${f.link}" target="_blank" rel="noopener noreferrer">${f.nome}</a></li>`).join("")}</ul>
    <div class="acoes"><a class="botao claro" href="#/feedback">Opinar sobre o app</a></div>
    ${ASSINATURA}
  `);
}

function telaDeFeedback() {
  conteudo.hidden = true;
  telaFeedback.hidden = false;
}

document.forms.feedback.addEventListener("submit", async e => {
  e.preventDefault();
  const form = e.target;
  const aviso = document.getElementById("aviso-feedback");
  const botao = form.querySelector("button");
  botao.disabled = true;
  aviso.textContent = "Enviando...";
  try {
    const resposta = await fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(new FormData(form)).toString()
    });
    if (!resposta.ok) throw new Error(resposta.status);
    form.reset();
    aviso.textContent = "Opinião enviada. Obrigado por ajudar!";
  } catch {
    aviso.textContent = "Não foi possível enviar. Confira a internet e tente de novo.";
  }
  botao.disabled = false;
});

/* ---------- Navegação ---------- */

function trocarEndereco(novo) {
  location.replace(novo);
}

let primeiraTela = true;

function navegar() {
  pararExercicio();
  const [tela, id, numero] = location.hash.replace(/^#\/?/, "").split("/");
  const temaExiste = Object.hasOwn(TEMAS, id || "");

  if (tela === "tema" && temaExiste) telaTema(id);
  else if (tela === "pergunta" && temaExiste) telaPergunta(id, Number(numero));
  else if (tela === "resultado" && temaExiste) telaResultado(id);
  else if (tela === "plano" && temaExiste) telaPlano(id);
  else if (tela === "vontade") telaVontade(Object.hasOwn(EXERCICIOS, id || "") ? id : Object.keys(EXERCICIOS)[0]);
  else if (tela === "entender") temaExiste ? telaProblemas(id) : telaEntender();
  else if (tela === "ajuda") telaAjuda();
  else if (tela === "sobre") telaSobre();
  else if (tela === "feedback") telaDeFeedback();
  else telaInicio();

  const aba = ["vontade", "entender", "ajuda"].includes(tela) ? tela : tela === "" ? "inicio" : null;
  document.querySelectorAll(".barra a").forEach(a => {
    if (a.dataset.aba === aba) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });

  window.scrollTo(0, 0);
  /* Leva o leitor de tela para o título da tela nova */
  if (!primeiraTela) (telaFeedback.hidden ? conteudo : telaFeedback).querySelector("h1")?.focus({ preventScroll: true });
  primeiraTela = false;
}

document.querySelector(".pular").addEventListener("click", e => {
  e.preventDefault();
  (telaFeedback.hidden ? conteudo : telaFeedback).querySelector("h1").focus();
});

/* ---------- Instalar no celular (sem Play Store) ---------- */

let pedidoDeInstalacao = null;
window.addEventListener("beforeinstallprompt", e => {
  e.preventDefault();
  pedidoDeInstalacao = e;
  mostrarInstalacao();
});
window.addEventListener("appinstalled", () => {
  pedidoDeInstalacao = null;
  mostrarInstalacao();
});

function mostrarInstalacao() {
  const lugar = document.getElementById("instalar");
  if (!lugar) return;
  const jaInstalado = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  const iphone = /iphone|ipad|ipod/i.test(navigator.userAgent);
  if (jaInstalado) {
    lugar.innerHTML = "";
  } else if (pedidoDeInstalacao) {
    lugar.innerHTML = `<button class="botao claro">Instalar no celular</button>`;
    lugar.querySelector("button").onclick = async () => {
      const pedido = pedidoDeInstalacao;
      pedidoDeInstalacao = null;
      await pedido.prompt();
      mostrarInstalacao();
    };
  } else if (iphone) {
    lugar.innerHTML = `<p class="dica"><strong>Instalar no iPhone:</strong> no Safari, toque em Compartilhar e depois em “Adicionar à Tela de Início”.</p>`;
  } else {
    lugar.innerHTML = `<p class="dica"><strong>Instalar no celular:</strong> abra o menu do navegador e toque em “Instalar app” ou “Adicionar à tela inicial”.</p>`;
  }
}

if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});

window.addEventListener("hashchange", navegar);
navegar();
