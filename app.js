const KEY = 'setgo';
const app = document.getElementById('app');
const vazio = { nome: '', objetivo: 'hipertrofia', plano: 'fem', local: 'a', hist: [], atual: null, trocas: {}, medidas: [], freq: 3, cicloInicio: null, nivel: 'iniciante', tempo: 60, foco: 'equilibrado', evitar: [] };
let S;
try { S = { ...vazio, ...JSON.parse(localStorage.getItem(KEY)) }; } catch { S = { ...vazio }; }
if (S.atual && !S.atual.ids) S.atual = null; // formato de versões anteriores
const salvar = () => localStorage.setItem(KEY, JSON.stringify(S));
// tela atual e o que é só da sessão
let tela = 'inicio', abaPlano = 'geral', abaProg = 'evolucao', abaEx = 'execucao', visto = null, voltaEx = 'inicio', pausa = 0, diaSel = null, trocando = null, escolha = null, filtroGrupo = '', busca = '', filtroLocal = '';
let fimDescanso = 0, relogio, registro = null, nivel = 0, doInicio = false, desenhada = '';

const esc = v => String(v ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const data = t => new Date(t).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' }).replace('.', '');
const num = v => Number(String(v ?? '').replace(',', '.')) || 0;
const kgTxt = v => v.toLocaleString('pt-BR');
const inicioSemana = (t = Date.now()) => { const d = new Date(t); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - (d.getDay() + 6) % 7); return d.getTime(); };
const LOCAIS = { a: 'Academia', c: 'Casa' };
const OBJETIVOS = { hipertrofia: 'Hipertrofia', forca: 'Força', condicionamento: 'Condicionamento' };

// desenho do corpo com o músculo trabalhado em vermelho
const COSTAS = ['costas', 'triceps', 'posterior', 'gluteos', 'panturrilha'];
const PARTES = {
  peito: ['chest'], ombro: ['deltoids'], biceps: ['biceps'], triceps: ['triceps'], costas: ['upper-back', 'trapezius'],
  abdomen: ['abs', 'obliques'], gluteos: ['gluteal'], quadriceps: ['quadriceps'], posterior: ['hamstring'], panturrilha: ['calves'],
};
const NOMES = { peito: 'Peito', ombro: 'Ombros', biceps: 'Bíceps', triceps: 'Tríceps', costas: 'Costas', abdomen: 'Abdômen', gluteos: 'Glúteos', quadriceps: 'Quadríceps', posterior: 'Posterior', panturrilha: 'Panturrilha' };
const boneco = m => {
  const corpo = CORPOS[`${S.plano}_${COSTAS.includes(m) ? 'c' : 'f'}`];
  const caminho = slugs => slugs.flatMap(x => corpo[x] || []).map(d => `<path d="${d}"/>`).join('');
  // nas pernas, antebraços e mãos só apareceriam como riscos nos cantos
  const sobra = ['quadriceps', 'gluteos', 'posterior', 'panturrilha'].includes(m) ? ['hands', 'forearm'] : [];
  const resto = Object.keys(corpo).filter(x => !PARTES[m].includes(x) && !sobra.includes(x));
  return `<svg class="musculo" role="img" aria-label="${NOMES[m]}, ${COSTAS.includes(m) ? 'de costas' : 'de frente'}">
    <g class="pele">${caminho(resto)}</g><g class="musc">${caminho(PARTES[m])}</g></svg>`;
};
// aproxima cada desenho na região do músculo (só dá para medir depois de estar na tela)
function enquadrar() {
  app.querySelectorAll('.musculo').forEach(svg => {
    const b = svg.querySelector('.musc').getBBox();
    const lado = Math.max(b.width, b.height) * 1.3;
    svg.setAttribute('viewBox', `${b.x + b.width / 2 - lado / 2} ${b.y + b.height / 2 - lado / 2} ${lado} ${lado}`);
  });
}

const icone = (p, s = 22) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const I = {
  mulher: '<circle cx="12" cy="9" r="6"/><path d="M12 15v7M9 19h6"/>', homem: '<circle cx="10" cy="14" r="6"/><path d="M14.5 9.5L20 4M15 4h5v5"/>',
  forca: '<path d="M4 20c3-1 5-1 8 0s7 0 8-3c1-4-2-6-6-4l-2-6 3-1-1-3-5 1c-3 4-5 10-5 16z"/>', coracao: '<path d="M12 20C5 15 3 11 3 8a4.5 4.5 0 0 1 9-1 4.5 4.5 0 0 1 9 1c0 3-2 7-9 12z"/><path d="M6 12h3l2-3 2 5 2-2h3"/>',
  inicio: '<path d="M3 11l9-8 9 8M5 10v10h14V10"/>', perfil: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>', seta: '<path d="M9 5l7 7-7 7"/>',
  play: '<path d="M7 4l13 8-13 8z" fill="currentColor"/>', pausa: '<path d="M8 5v14M16 5v14"/>', agenda: '<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M8 3v4M16 3v4M4 10h16"/>',
  alvo: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/>', fogo: '<path d="M12 3c1 5 6 6 6 11a6 6 0 0 1-12 0c0-3 2-4 3-6 1 2 2 2 3 2 0-2-1-4 0-7z"/>',
  casa: '<path d="M3 11l9-8 9 8M5 10v10h14V10"/>', peso: '<path d="M6 7v10M18 7v10M3 9v6M21 9v6M6 12h12"/>', barras: '<path d="M5 20v-6M12 20V4M19 20v-10"/>',
  relogio: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', livro: '<path d="M4 5a8 4 0 0 1 8 0 8 4 0 0 1 8 0v14a8 4 0 0 0-8 0 8 4 0 0 0-8 0z"/>',
  trocar: '<path d="M4 8h14l-4-4M20 16H6l4 4"/>', ok: '<path d="M5 12l5 5 9-10"/>', voltar: '<path d="M15 5l-7 7 7 7"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>',
  lupa: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>', ajustes: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
};
const foto = (id, cls) => {
  const rotulo = `role="img" aria-label="Execução: ${CATALOGO[id].nome}"`;
  if (MINHAS[id] && cls === 'fundo') return `<div class="foto ${cls}"><img src="${MINHAS[id]}" alt=""></div>`;
  if (S.plano !== 'fem') return `<div class="foto ${cls}" ${rotulo}><img src="img/${id}_0.jpg" alt="" loading="lazy"><img src="img/${id}_1.jpg" alt="" loading="lazy"></div>`;
  if (cls === 'fundo' && !FOTOS_F.includes(id)) return `<div class="foto ${cls}"><img src="img/f/Goblet_Squat.jpg" alt=""></div>`;
  if (MINHAS[id]) return `<div class="foto real ${cls}" ${rotulo}><img src="${MINHAS[id]}" alt=""></div>`;
  // foto real (início e fim na mesma imagem) vale mais que a gerada
  // início e fim se alternando
  const pasta = FOTOS_REAIS.includes(id) ? 'r' : FOTOS_G.includes(id) ? 'g' : null;
  if (pasta) return `<div class="foto real ${cls}" ${rotulo}><img src="img/${pasta}/${id}_0.jpg" alt="" loading="lazy"><img src="img/${pasta}/${id}_1.jpg" alt="" loading="lazy"></div>`;
  if (FOTOS_F.includes(id)) return `<div class="foto ${cls}" ${rotulo}><img src="img/f/${id}.jpg" alt="" loading="lazy"></div>`;
  return `<div class="foto sem ${cls}">${boneco(CATALOGO[id].m)}</div>`;
};
const botaoIcone = (acao, ic, rotulo, v = '') => `<button class="ic" data-a="${acao}" data-v="${v}" aria-label="${rotulo}">${icone(I[ic])}</button>`;
const chip = (acao, v, texto, on) => `<button class="chip" data-a="${acao}" data-v="${v}" aria-pressed="${on}">${texto}</button>`;

// o que cada dor tira do treino
const DORES = {
  joelho: ['Leg_Extensions', 'Hack_Squat', 'Split_Squat_with_Dumbbells', 'Bodyweight_Walking_Lunge', 'Freehand_Jump_Squat', 'Step-up_with_Knee_Raise', 'Floor_Glute-Ham_Raise', 'Natural_Glute_Ham_Raise'],
  lombar: ['Barbell_Squat', 'Romanian_Deadlift', 'Stiff-Legged_Dumbbell_Deadlift', 'Bent_Over_Barbell_Row', 'Bent_Over_Two-Dumbbell_Row', 'Pull_Through', 'Hyperextensions_With_No_Hyperextension_Bench', 'Flutter_Kicks'],
  ombro: ['Dumbbell_Shoulder_Press', 'Arnold_Dumbbell_Press', 'Shoulder_Press_-_With_Bands', 'Front_Dumbbell_Raise', 'EZ-Bar_Skullcrusher', 'Bench_Dips', 'Dips_-_Triceps_Version', 'Pullups', 'Chin-Up', 'Decline_Push-Up'],
};
// exercícios que pedem mais técnica: ficam fora do nível iniciante
const AVANCADOS = ['Barbell_Squat', 'Bent_Over_Barbell_Row', 'Freehand_Jump_Squat', 'Natural_Glute_Ham_Raise', 'Floor_Glute-Ham_Raise', 'Pullups', 'Chin-Up', 'Dips_-_Triceps_Version', 'Decline_Push-Up', 'EZ-Bar_Skullcrusher'];
const NIVEIS = { iniciante: 'Iniciante', intermediario: 'Intermediário', avancado: 'Avançado' };
const FOCOS = { equilibrado: 'Equilibrado', inferiores: 'Glúteos e pernas', superiores: 'Superiores', abdomen: 'Abdômen' };
const GRUPOS_FOCO = { inferiores: ['gluteos', 'quadriceps', 'posterior'], superiores: ['costas', 'ombro', 'peito'], abdomen: ['abdomen'] };
const vetado = id => S.evitar.some(d => DORES[d].includes(id)) || (S.nivel === 'iniciante' && AVANCADOS.includes(id));

// treino sugerido a partir do que a pessoa preencheu
function sugerido(local, dia) {
  const serve = (x, fora) => CATALOGO[x].local.includes(local) && !vetado(x) && !fora.includes(x);
  const base = DIAS[S.plano][local][dia].ex, ids = [];
  for (const id of base) {
    if (serve(id, ids)) { ids.push(id); continue; }
    const m = CATALOGO[id].m;
    const troca = [m, PARENTES[m]].flatMap(g => Object.keys(CATALOGO).filter(x => CATALOGO[x].m === g)).find(x => serve(x, [...ids, ...base]));
    if (troca) ids.push(troca);
  }
  const qtd = { 30: 4, 45: 5, 60: 6, 75: 7 }[S.tempo];
  // o foco entra logo no começo, para não ser cortado quando o tempo é curto
  const grupos = GRUPOS_FOCO[S.foco] || [];
  const extra = grupos.flatMap(g => Object.keys(CATALOGO).filter(x => CATALOGO[x].m === g)).find(x => serve(x, ids));
  if (extra) ids.splice(2, 0, extra);
  const reserva = Object.keys(CATALOGO).filter(x => [...grupos, ...base.map(b => CATALOGO[b].m)].includes(CATALOGO[x].m));
  // com muitas restrições, completa com outros grupos
  for (const g of ['gluteos', 'abdomen', 'posterior', 'panturrilha', 'costas', 'biceps', 'peito', 'quadriceps']) reserva.push(...Object.keys(CATALOGO).filter(x => CATALOGO[x].m === g));
  for (const x of reserva) if (ids.length < qtd && serve(x, ids)) ids.push(x);
  return ids.slice(0, qtd);
}

// séries, repetições e descanso ajustados ao objetivo
function ficha(id) {
  const e = { id, ...CATALOGO[id] };
  e.series = Math.max(2, e.series + { iniciante: -1, intermediario: 0, avancado: 1 }[S.nivel]);
  if (e.reps.endsWith(' s')) return e;
  const cada = e.reps.endsWith(' cada') ? ' cada' : '';
  if (S.objetivo === 'forca') return { ...e, series: e.series + 1, reps: `5-8${cada}`, desc: e.desc + 30 };
  if (S.objetivo === 'condicionamento') return { ...e, reps: `15-20${cada}`, desc: 45 };
  return e;
}
const resumo = e => `${e.series} × ${e.reps.replace('-', '–')} · ${e.desc} s`;

// próximo treino da sequência A, B, C
function proximoDia() {
  const ult = S.hist.findLast(h => h.plano === S.plano);
  return ult ? ('ABC'.indexOf(ult.dia[0]) + 1) % 3 : 0;
}
const diaAtual = () => diaSel ?? proximoDia();
const chaveTroca = () => `${S.plano}-${S.local}-${diaAtual()}`;
const listaDoDia = () => (S.trocas[chaveTroca()] || sugerido(S.local, diaAtual())).filter(id => CATALOGO[id]);
function guardarLista(ids) { S.trocas[chaveTroca()] = ids; salvar(); }

// três exercícios equivalentes: mesmo músculo, mesmo lugar, fora do treino
const PARENTES = { gluteos: 'posterior', posterior: 'gluteos', quadriceps: 'gluteos', costas: 'biceps', biceps: 'costas', peito: 'triceps', triceps: 'peito', ombro: 'peito', panturrilha: 'quadriceps', abdomen: 'gluteos' };
function variacoes(id, lista) {
  const local = S.atual && tela === 'trocar' && trocando?.treino ? S.atual.local : S.local;
  const pega = m => Object.keys(CATALOGO).filter(x => CATALOGO[x].m === m && CATALOGO[x].local.includes(local) && !lista.includes(x) && !vetado(x));
  const todos = pega(CATALOGO[id].m);
  if (todos.length < 3) todos.push(...pega(PARENTES[CATALOGO[id].m]));
  return todos.slice(0, 3);
}

// última vez que o exercício foi feito
function anterior(id) {
  for (let i = S.hist.length - 1; i >= 0; i--) if (S.hist[i].ex[id]) return S.hist[i].ex[id];
  return [];
}
// bateu o teto de repetições em todas as séries: sugere subir a carga
function cargaSugerida(id) {
  const ant = anterior(id);
  if (!ant.length) return null;
  const teto = Number(ficha(id).reps.match(/(\d+)(?!.*\d)/)[1]);
  const kg = Math.max(...ant.map(s => num(s.kg)));
  return kg && ant.every(s => num(s.reps) >= teto) ? kg + 2.5 : null;
}

const nav = () => `<nav>${[['inicio', 'Início', 'inicio'], ['treinos', 'Treinos', 'peso'], ['progresso', 'Progresso', 'barras'], ['perfil', 'Perfil', 'perfil']]
  .map(([k, t, ic]) => `<button data-a="ir" data-v="${k}" ${tela === k ? 'aria-current="page"' : ''}>${icone(I[ic])}<span>${t}</span></button>`).join('')}</nav>`;

// linha que abre o exercício
const item = id => `<li><button data-a="ver" data-v="${id}">${foto(id, 'mini')}<span>${CATALOGO[id].nome}<small>${ficha(id).series} séries · ${ficha(id).reps.replace('-', '–')}${ficha(id).reps.endsWith(' s') ? '' : ' rep'}</small></span>${icone(I.seta, 18)}</button></li>`;
const linha = (id, sub, direita) => `<li><button class="ver" data-a="ver" data-v="${id}" aria-label="Ver ${CATALOGO[id].nome}">${foto(id, 'mini')}</button><span>${CATALOGO[id].nome}<small>${sub}</small></span>${direita}</li>`;
const minutos = ids => Math.round(ids.reduce((t, id) => t + ficha(id).series * (ficha(id).desc + 45), 0) / 300) * 5;
const nomeDia = i => DIAS[S.plano][S.local][i].nome;
const seletorLocal = () => `<div class="onde" role="group" aria-label="Local do treino">${[['a', 'peso'], ['c', 'casa']].map(([k, ic]) => `<button data-a="local" data-v="${k}" aria-pressed="${S.local === k}">${icone(I[ic], 20)}${LOCAIS[k]}</button>`).join('')}</div>`;

// ciclo de 4 semanas; frequência e semana atual podem ser ajustadas
const DIAS_SEMANA = { 2: ['Seg', 'Qui'], 3: ['Seg', 'Qua', 'Sex'], 4: ['Seg', 'Ter', 'Qui', 'Sex'], 5: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex'] };
function ciclo() {
  const agora = inicioSemana();
  const primeira = S.cicloInicio ?? (S.hist.length ? inicioSemana(S.hist[0].fim) : agora);
  const n = Math.max(0, Math.round((agora - primeira) / (7 * 864e5)));
  const comeco = inicioSemana(agora - (n % 4) * 7 * 864e5 + 432e5);
  const feitos = [0, 1, 2, 3].reduce((t, k) => {
    const sem = inicioSemana(comeco + k * 7 * 864e5 + 432e5);
    return t + Math.min(S.freq, S.hist.filter(h => inicioSemana(h.fim) === sem).length);
  }, 0);
  return { semana: n % 4 + 1, pct: Math.round(feitos / (4 * S.freq) * 100), nestaSemana: S.hist.filter(h => h.fim >= agora).length };
}
const organizacao = () => `<div class="semana">${DIAS_SEMANA[S.freq].map((d, i) => `<p><b>${d}</b><span>Treino ${'ABC'[i % 3]} · ${nomeDia(i % 3)}</span></p>`).join('')}</div>`;
const topoVoltar = titulo => `<div class="topo">${botaoIcone('voltar', 'voltar', 'Voltar', 'inicio')}<strong>${titulo}</strong><span class="ic vazio"></span></div>`;
const botaoBiblioteca = () => `<button class="sec" data-a="biblioteca">${icone(I.livro, 18)} Biblioteca de exercícios</button>`;
const barraCiclo = c => `<div class="bloco"><div class="titulo"><h2>Seu progresso</h2><h2>${c.pct}%</h2></div><small>Semana ${c.semana} de 4</small><div class="trilho"><span style="width:${c.pct}%"></span></div></div>`;
const capaTopo = (id, titulo, sub) => `<div class="heroi">${foto(id, 'fundo')}${botaoIcone('sairDia', 'voltar', 'Voltar')}<div class="texto"><h1>${titulo}</h1><p>${sub}</p></div></div>`;

const TELAS = {
  entrada: () => `
    <svg class="deco" viewBox="0 0 390 675" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      <path class="sombra" d="M330-10h60l-40 62H235l-30 24h105q30 0 18 26l-40 66h-52l22-36H182q-34 0-20-34l28-48q8-14 24-18z"/>
      <path class="faixa" d="M-20 150L62 14Q70 2 86-8"/><path class="faixa" d="M410 232L346 332"/>
    </svg>
    <h1><img class="marca" src="marca.png" alt="SET GO"></h1>
    <p class="lema">Seu treino do dia, na academia ou em casa.<br>Sem cadastro.</p>
    <form id="entrar">
      <label for="nome">Como podemos te chamar?</label>
      <div class="campo">${icone(I.perfil)}<input id="nome" name="nome" maxlength="30" placeholder="Seu nome" autocomplete="given-name" value="${esc(S.nome)}" required></div>
      <strong>Você é</strong>
      <div class="chips">${chip('plano', 'fem', `${icone(I.mulher, 18)}Mulher`, S.plano === 'fem')}${chip('plano', 'masc', `${icone(I.homem, 18)}Homem`, S.plano === 'masc')}</div>
      <strong>Seu objetivo</strong>
      <div class="chips">${[['hipertrofia', 'peso'], ['forca', 'forca'], ['condicionamento', 'coracao']].map(([k, ic]) => chip('objetivo', k, `${icone(I[ic], 18)}${OBJETIVOS[k]}`, S.objetivo === k)).join('')}</div>
      <button class="pri">Entrar ${icone('<path d="M4 12h15M13 6l6 6-6 6"/>', 20)}</button>
    </form>`,

  inicio: () => {
    const i = diaAtual(), ids = listaDoDia(), c = ciclo();
    const emCurso = S.atual && S.atual.plano === S.plano && S.atual.local === S.local && S.atual.dia === 'ABC'[i];
    return `
    <header class="topo"><div><h1>Olá, ${esc(S.nome)}</h1><p>Seu treino de hoje</p></div>${botaoIcone('ir', 'ajustes', 'Ajustes', 'perfil')}</header>
    ${seletorLocal()}
    <div class="heroi alto">${foto(ids[0], 'fundo')}<div class="texto">
      <p class="grande-titulo">${nomeDia(i)}</p>
      <span class="selo">${icone(I[S.local === 'a' ? 'peso' : 'casa'], 16)}${LOCAIS[S.local]}</span>
      <p>Foco: ${OBJETIVOS[S.objetivo].toLowerCase()}</p>
    </div></div>
    <div class="bloco">
      <h2 class="com-ic">${icone(I.agenda, 20)}Treino de hoje</h2>
      <div class="hoje"><button data-a="abrirDia" data-v="${i}"><b>Treino ${'ABC'[i]}</b><small>${nomeDia(i)}</small></button><button class="play" data-a="comecar" aria-label="${emCurso ? 'Continuar' : 'Começar'} treino">${icone(I.play, 20)}</button></div>
    </div>
    <div class="numeros toque">
      <button data-a="ir" data-v="plano">${icone(I.agenda)}<small>Semana<br>${c.semana} de 4</small></button>
      <button data-a="ir" data-v="plano">${icone(I.peso)}<small>Frequência<br>${S.freq}×/semana</small></button>
      <button data-a="ir" data-v="plano">${icone(I.alvo)}<small>Objetivo<br>${OBJETIVOS[S.objetivo]}</small></button>
    </div>
    ${botaoBiblioteca()}
    ${barraCiclo(c)}
    ${botaoInstalar()}
    ${nav()}`;
  },

  treinos: () => {
    const abas = `<div class="chips rola">${[['geral', 'Visão geral'], ['bib', 'Biblioteca'], [0, 'Treino A'], [1, 'Treino B'], [2, 'Treino C']].map(([k, t]) => chip('abaPlano', k, t, String(abaPlano) === String(k))).join('')}</div>`;
    if (abaPlano === 'bib') return `
      <h1>Biblioteca</h1>${abas}${seletorLocal()}
      <div class="busca">${icone(I.lupa, 20)}<input id="busca" type="search" placeholder="Buscar exercício" aria-label="Buscar exercício" value="${esc(busca)}"></div>
      <div class="chips rola">${chip('grupo', '', 'Tudo', !filtroGrupo)}${Object.entries(NOMES).map(([k, t]) => chip('grupo', k, t, filtroGrupo === k)).join('')}</div>
      <p class="nota esq">Toque em + para incluir no Treino ${'ABC'[diaAtual()]} (${LOCAIS[S.local].toLowerCase()}).</p>
      <ul class="lista" id="resultado">${resultado()}</ul>${nav()}`;
    if (abaPlano === 'geral') return `
      <h1>Plano de treino</h1>${abas}${seletorLocal()}
      ${botaoBiblioteca()}
      <h2>Divisão do treino</h2>
      <ul class="lista">${[0, 1, 2].map(i => `<li><button data-a="abaPlano" data-v="${i}"><i class="bola">${icone(I.peso)}</i><span>Treino ${'ABC'[i]}<small>${nomeDia(i)}</small></span>${icone(I.seta, 18)}</button></li>`).join('')}</ul>
      <h2 class="com-ic">${icone(I.agenda, 20)}Organização semanal</h2>
      ${organizacao()}
      <p class="nota esq">Se faltar um dia, o app segue de onde você parou. O ciclo dura 4 semanas.</p>
      <button class="sec" data-a="ir" data-v="plano">${icone(I.ajustes, 18)} Ajustar plano</button>${nav()}`;
    const i = diaAtual(), ids = listaDoDia();
    return `
      ${capaTopo(ids[0], `Treino ${'ABC'[i]}`, nomeDia(i))}${abas}
      <div class="chips"><span class="selo cinza">${icone(I.relogio, 16)}~${minutos(ids)} min</span><span class="selo cinza">${icone(I.peso, 16)}${ids.length} exercícios</span><span class="selo cinza">${LOCAIS[S.local]}</span></div>
      <ul class="lista">${ids.map(item).join('')}</ul>
      <button class="pri" data-a="comecar">${icone(I.play, 16)} Iniciar treino</button>${nav()}`;
  },

  exercicio: () => {
    const id = visto, e = ficha(id), [regular, postura, evite] = DICAS[id];
    const noTreino = voltaEx === 'treino' && S.atual?.ids.includes(id);
    const passos = [regular, ...postura.split(/(?<=\.)\s+/)];
    const conteudo = {
      execucao: `<ol class="passos">${passos.map(p => `<li>${p}</li>`).join('')}</ol>`,
      dicas: `${PES[id] ? esquemaPes(PES[id]) : ''}<div class="bloco"><h2>${PES[id] ? 'Também evite' : 'Evite'}</h2><p>${evite}</p></div><div class="bloco"><h2>Sempre</h2><p>Controle a descida, solte o ar na força e pare se sentir dor na articulação. Na dúvida, chame o instrutor.</p></div>`,
      musculos: `<div class="bloco centro">${boneco(e.m)}<h2>${NOMES[e.m]}</h2><p>Músculo principal em vermelho.</p></div>`,
    };
    return `
    <div class="topo">${botaoIcone('sairEx', 'voltar', 'Voltar')}<strong>${e.nome}</strong><span class="ic vazio"></span></div>
    ${foto(id, 'grande')}
    ${S.plano === 'fem' && FOTOS_REAIS.includes(id) && !MINHAS[id] ? `<p class="credito">${CREDITO}</p>` : ''}
    <div class="chips">${[['execucao', 'Execução'], ['dicas', 'Dicas'], ['musculos', 'Músculos']].map(([k, t]) => chip('abaEx', k, t, abaEx === k)).join('')}</div>
    ${conteudo[abaEx]}
    <div class="bloco series-card"><div><h2>Séries</h2><p>${e.series} × ${e.reps.replace('-', '–')}${e.reps.endsWith(' s') ? '' : ' rep'} · descanso ${e.desc} s</p></div>${boneco(e.m)}</div>
    ${noTreino ? `<button class="pri" data-a="concluirEx">${icone(I.ok, 18)} Concluir exercício</button>` : ''}
    <button class="sec" data-a="minhaFoto">${MINHAS[id] ? 'Trocar minha foto' : 'Usar uma foto minha'}</button>
    ${MINHAS[id] ? '<button class="sec" data-a="tirarFoto">Remover minha foto</button>' : ''}
    <input type="file" id="foto" accept="image/*" hidden>
    <button class="sec" data-a="substituir" data-v="${id}">${icone(I.trocar, 18)} Substituir exercício</button>`;
  },

  trocar: () => {
    const { id, treino } = trocando;
    const lista = treino ? S.atual.ids : listaDoDia();
    const ops = variacoes(id, lista);
    if (!ops.includes(escolha)) escolha = ops[0];
    return `
    <div class="topo">${botaoIcone('fechar', 'x', 'Fechar')}<strong>Substituir</strong><span class="ic vazio"></span></div>
    <h1>${CATALOGO[id].nome}</h1>
    <div class="topo esq">${boneco(CATALOGO[id].m)}<p>${ops.length} variações equivalentes<br>para ${NOMES[CATALOGO[id].m].toLowerCase()}</p></div>
    <div class="opcoes">${ops.map(o => `<button data-a="escolher" data-v="${o}" aria-pressed="${o === escolha}">${foto(o, 'media')}<span>${CATALOGO[o].nome}<small>${resumo(ficha(o))}</small></span><i>${o === escolha ? icone(I.ok, 16) : ''}</i></button>`).join('')}</div>
    <button class="sec" data-a="biblioteca">Ver toda a biblioteca</button>
    <button class="pri base" data-a="trocar">Trocar exercício</button>`;
  },

  treino: () => {
    const a = S.atual, id = a.ids[a.i], e = ficha(id), l = a.series[id];
    const resta = restante();
    const sug = cargaSugerida(id);
    const ultimo = a.i === a.ids.length - 1;
    return `
    <div class="topo">${botaoIcone('ir', 'x', 'Sair do treino', 'inicio')}<strong>Treino ${a.dia}</strong>${botaoIcone('substituirNoTreino', 'trocar', 'Substituir exercício', id)}</div>
    <div class="barra">${a.ids.map((x, i) => `<button data-a="passo" data-v="${i}" aria-label="Exercício ${i + 1}: ${CATALOGO[x].nome}" class="${i === a.i ? 'agora' : ''} ${a.series[x].every(s => s.ok) ? 'ok' : ''}"><span></span></button>`).join('')}</div>
    <p class="nota">Exercício ${a.i + 1} de ${a.ids.length}</p>
    <div class="topo"><h1 class="nome">${e.nome}</h1><button class="duvida" data-a="ver" data-v="${id}" aria-label="Como regular e fazer ${e.nome}">?</button></div>
    ${foto(id, 'grande')}
    ${sug ? `<p class="dica">Você fez todas as repetições. Tente ${kgTxt(sug)} kg.</p>` : ''}
    <div class="serie cab"><span></span><span>Peso (kg)</span><span>Repetições</span><span>Feito</span></div>
    ${l.map((s, i) => `<div class="serie" data-i="${i}">
      <strong>Série ${i + 1}</strong>
      <input inputmode="decimal" name="kg" value="${esc(s.kg)}" aria-label="Peso da série ${i + 1}">
      <input inputmode="numeric" name="reps" value="${esc(s.reps)}" placeholder="${e.reps.replace(' cada', '')}" aria-label="Repetições da série ${i + 1}">
      <button data-a="feito" data-v="${i}" class="marca-serie" aria-pressed="${s.ok}" aria-label="Concluir série ${i + 1}">${s.ok ? icone(I.ok, 20) : ''}</button>
    </div>`).join('')}
    ${resta > 0 ? `<div class="descanso">${icone(I.relogio, 28)}<div><small>${pausa ? 'Pausado' : 'Descanso'}</small><b id="num">${relogioTxt(resta)}</b><div class="trilho"><span id="faixa" style="width:${Math.min(100, resta / e.desc * 100)}%"></span></div></div>
      <button class="redondo" data-a="pausar" aria-label="${pausa ? 'Retomar' : 'Pausar'} descanso">${icone(I[pausa ? 'play' : 'pausa'], 18)}</button>${chip('pular', '', 'Pular', false)}</div>` : ''}
    <div class="pe">
      <button class="sec" data-a="passo" data-v="${a.i - 1}" ${a.i ? '' : 'disabled'}>Anterior</button>
      ${ultimo ? '<button class="pri" data-a="fim">Concluir treino</button>' : `<button class="pri" data-a="passo" data-v="${a.i + 1}">Próximo</button>`}
    </div>
    <div class="rodape">${ultimo ? '' : '<button data-a="fim">Encerrar treino</button>'}<button data-a="descartar">Descartar</button></div>`;
  },

  progresso: () => {
    const c = ciclo(), agora = inicioSemana();
    const abas = `<div class="chips">${[['evolucao', 'Evolução'], ['medidas', 'Medidas'], ['historico', 'Histórico']].map(([k, t]) => chip('abaProg', k, t, abaProg === k)).join('')}</div>`;
    let corpo;
    if (abaProg === 'historico') {
      const itens = S.hist.filter(h => !filtroLocal || (h.local || 'a') === filtroLocal).slice().reverse();
      corpo = `<div class="chips">${chip('filtroLocal', '', 'Todos', !filtroLocal)}${chip('filtroLocal', 'a', 'Academia', filtroLocal === 'a')}${chip('filtroLocal', 'c', 'Casa', filtroLocal === 'c')}</div>
      ${itens.length ? `<ul class="lista">${itens.map(h => {
        const v = volume(h);
        return `<li><button class="reg" data-a="verRegistro" data-v="${h.fim}"><b>${data(h.fim)}</b><span>${esc(h.nome || `Treino ${h.dia}`)}<small>${LOCAIS[h.local || 'a']} · ${Object.keys(h.ex).length} exercícios · ${Object.values(h.ex).flat().length} séries${h.min ? ` · ${h.min} min` : ''}</small></span><em>${v ? `${kgTxt(v)} kg` : ''}</em>${icone(I.seta, 18)}</button></li>`;
      }).join('')}</ul>` : '<p>Seu primeiro treino aparece aqui.</p>'}`;
    } else if (abaProg === 'medidas') {
      const m = S.medidas;
      corpo = `<form id="medir" class="medidas">${Object.entries(MEDIDAS).map(([k, t]) => `<label>${t}<input name="${k}" inputmode="decimal" placeholder="${esc(m.at(-1)?.[k] ?? '—')}"></label>`).join('')}<button class="pri">Salvar medidas</button></form>
      ${m.length ? `<ul class="lista">${m.map((x, i) => ({ x, i })).reverse().map(({ x, i }) => `<li class="reg"><b>${data(x.quando)}</b><span><small>${Object.entries(MEDIDAS).filter(([k]) => x[k]).map(([k, t]) => `${t.split(' ')[0]} ${esc(x[k])}`).join(' · ')}</small></span><button class="ic" data-a="apagarMedida" data-v="${i}" aria-label="Apagar medidas de ${data(x.quando)}">${icone(I.x, 16)}</button></li>`).join('')}</ul>` : '<p>Anote hoje para comparar daqui a algumas semanas.</p>'}`;
    } else {
      const semanas = [3, 2, 1, 0].map(n => inicioSemana(agora - n * 7 * 864e5 + 432e5));
      const porSemana = semanas.map(s => S.hist.filter(h => inicioSemana(h.fim) === s).reduce((t, h) => t + volume(h), 0));
      const max = Math.max(...porSemana, 1);
      const min = S.hist.reduce((t, h) => t + (h.min || 0), 0);
      // estimativa: musculação gasta cerca de 5 kcal por kg de peso corporal por hora
      const peso = num(S.medidas.findLast(m => m.peso)?.peso) || 65;
      const kcal = Math.round(5 * peso * min / 60);
      const ids = [...new Set(S.hist.flatMap(h => Object.keys(h.ex)))].filter(id => CATALOGO[id]);
      const evolucao = ids.map(id => {
        const cargas = S.hist.filter(h => h.ex[id]).map(h => Math.max(...h.ex[id].map(x => num(x.kg)))).filter(Boolean);
        return cargas.length ? { id, de: cargas[0], para: cargas.at(-1) } : null;
      }).filter(Boolean);
      const sug = ids.find(id => cargaSugerida(id));
      corpo = `${barraCiclo(c)}
      <div class="numeros">
        <div>${icone(I.peso)}<b>${S.hist.length}</b><small>treinos</small></div>
        <div>${icone(I.fogo)}<b>${kgTxt(kcal)}</b><small>kcal (estimativa)</small></div>
        <div>${icone(I.relogio)}<b>${min < 60 ? `${min}min` : `${Math.floor(min / 60)}h${String(min % 60).padStart(2, '0')}`}</b><small>tempo total</small></div>
      </div>
      <div class="bloco"><h2>Volume de treino</h2><small>carga × repetições por semana</small>
        <div class="grafico">${porSemana.map((v, i) => `<div><small>${v ? kgTxt(v) : ''}</small><span style="height:${Math.max(4, v / max * 100)}px" class="${i === 3 ? 'ok' : ''}"></span><small>${i === 3 ? 'atual' : data(semanas[i])}</small></div>`).join('')}</div></div>
      <div class="bloco consistencia"><i class="bola ${c.nestaSemana >= S.freq ? 'cheia' : ''}">${icone(I.ok)}</i><div><h2>Consistência</h2><p>${Math.min(c.nestaSemana, S.freq)} de ${S.freq} treinos nesta semana</p></div></div>
      <div class="bloco"><h2>Evolução de carga</h2>${evolucao.length ? evolucao.map(x => `<p class="carga"><span>${CATALOGO[x.id].nome}</span><span>${kgTxt(x.de)} kg <b>→ ${kgTxt(x.para)} kg</b></span></p>`).join('') : '<p>Anote o peso nas séries para acompanhar.</p>'}</div>
      ${sug ? `<div class="bloco destaque"><h2>Sugestão para você</h2><p>No ${CATALOGO[sug].nome}, tente ${kgTxt(cargaSugerida(sug))} kg no próximo treino.</p></div>` : ''}`;
    }
    return `<h1>Progresso</h1>${abas}${corpo}${nav()}`;
  },

  plano: () => {
    const c = ciclo();
    return `
    ${topoVoltar('Detalhes do plano')}
    <h2>Objetivo</h2><div class="chips">${Object.entries(OBJETIVOS).map(([k, t]) => chip('objetivo', k, t, S.objetivo === k)).join('')}</div>
    <p>${{ hipertrofia: 'Ganhar volume, força e definição.', forca: 'Mais carga, menos repetições e descanso maior.', condicionamento: 'Mais repetições e descanso curto.' }[S.objetivo]}</p>
    <h2>Treinos por semana</h2><div class="chips">${[2, 3, 4, 5].map(n => chip('freq', n, `${n}×`, S.freq === n)).join('')}</div>
    <h2>Semana do ciclo</h2><div class="chips">${[1, 2, 3, 4].map(n => chip('semana', n, `${n}ª`, c.semana === n)).join('')}</div>
    <h2>Seu nível</h2><div class="chips">${Object.entries(NIVEIS).map(([k, t]) => chip('nivel', k, t, S.nivel === k)).join('')}</div>
    <h2>Tempo por treino</h2><div class="chips">${[30, 45, 60, 75].map(n => chip('tempo', n, `${n} min`, S.tempo === n)).join('')}</div>
    <h2>Quer focar em</h2><div class="chips">${Object.entries(FOCOS).map(([k, t]) => chip('foco', k, t, S.foco === k)).join('')}</div>
    <h2>Sente dor em algum lugar?</h2><div class="chips">${[['joelho', 'Joelho'], ['lombar', 'Lombar'], ['ombro', 'Ombro']].map(([k, t]) => chip('evitar', k, t, S.evitar.includes(k))).join('')}</div>
    ${S.evitar.length ? '<p class="dica">Tiramos os exercícios que mais forçam essa região. Dor que persiste precisa de médico ou fisioterapeuta.</p>' : ''}
    <button class="pri" data-a="gerar">Gerar meu treino</button>
    <h2 class="com-ic">${icone(I.agenda, 20)}Organização semanal</h2>${organizacao()}
    <div class="bloco"><h2>Dicas de ouro</h2><ul class="ouro">${['Mantenha a técnica correta.', 'Progrida a carga aos poucos: 2,5 a 5 kg.', 'Descanse 45 a 120 s entre as séries.', 'Alimente-se bem, com boa ingestão de proteína.', 'Cuide do sono e da hidratação.'].map(t => `<li>${icone(I.ok, 18)}${t}</li>`).join('')}</ul></div>`;
  },

  concluido: () => {
    const h = S.hist.at(-1), v = volume(h);
    return `
    <div class="festa"><i class="bola cheia">${icone(I.ok, 40)}</i><h1>Treino ${h.dia} concluído!</h1><p>${esc(h.nome)} · mandou bem, ${esc(S.nome)}.</p></div>
    <div class="numeros">
      <div>${icone(I.relogio)}<b>${h.min || 1}</b><small>minutos</small></div>
      <div>${icone(I.ok)}<b>${Object.values(h.ex).flat().length}</b><small>séries</small></div>
      <div>${icone(I.peso)}<b>${kgTxt(v)}</b><small>kg de volume</small></div>
    </div>
    <button class="pri" data-a="ir" data-v="inicio">Voltar ao início</button>
    <button class="sec" data-a="ir" data-v="progresso">Ver meu progresso</button>`;
  },

  registro: () => {
    const h = S.hist.find(x => x.fim === registro);
    return `
    ${topoVoltar(`Treino ${h.dia} · ${data(h.fim)}`)}
    <h1>${esc(h.nome || `Treino ${h.dia}`)}</h1>
    <p>${LOCAIS[h.local || 'a']}${h.min ? ` · ${h.min} min` : ''} · ${kgTxt(volume(h))} kg de volume</p>
    ${Object.entries(h.ex).filter(([id]) => CATALOGO[id]).map(([id, l]) => `<div class="bloco"><h2>${CATALOGO[id].nome}</h2>${l.map((x, i) => `<p class="carga"><span>Série ${i + 1}</span><span>${esc(x.kg || '—')} kg · ${esc(x.reps || '—')} rep</span></p>`).join('')}</div>`).join('')}
    <button class="sec" data-a="apagarRegistro">Apagar este treino</button>`;
  },

  perfil: () => `
    <h1>Perfil</h1>
    <button class="sec" data-a="ir" data-v="plano">${icone(I.ajustes, 18)} Detalhes do plano</button>
    <form id="entrar">
      <label for="nome">Seu nome</label><input id="nome" name="nome" maxlength="30" value="${esc(S.nome)}" required>
      <strong>Plano</strong><div class="chips">${chip('plano', 'fem', 'Mulher', S.plano === 'fem')}${chip('plano', 'masc', 'Homem', S.plano === 'masc')}</div>
      <button class="pri">Salvar</button>
    </form>
    <div class="pe"><button class="sec" data-a="exportar">Salvar backup</button><button class="sec" data-a="importar">Restaurar</button></div>
    <button class="sec" data-a="restaurarTreinos">Voltar aos exercícios sugeridos</button>
    ${botaoInstalar()}
    <p class="credito">${CREDITO}</p>
    <input type="file" id="arq" accept="application/json" hidden>
    ${nav()}`,
};

const MEDIDAS = { peso: 'Peso (kg)', cintura: 'Cintura (cm)', quadril: 'Quadril (cm)', coxa: 'Coxa (cm)', braco: 'Braço (cm)' };
const restante = () => Math.ceil((pausa || fimDescanso - Date.now()) / 1000);
const volume = h => Math.round(Object.values(h.ex).flat().reduce((t, s) => t + num(s.kg) * num(s.reps), 0));
function resultado() {
  const sem = t => t.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
  const lista = listaDoDia();
  const ids = Object.keys(CATALOGO).filter(id => CATALOGO[id].local.includes(S.local) && (!filtroGrupo || CATALOGO[id].m === filtroGrupo) && sem(CATALOGO[id].nome).includes(sem(busca)));
  return ids.map(id => linha(id, `${NOMES[CATALOGO[id].m]} · ${resumo(ficha(id))}`,
    lista.includes(id) ? `<button class="ic on" data-a="remover" data-v="${id}" aria-label="Remover ${CATALOGO[id].nome} do treino">${icone(I.ok)}</button>`
      : `<button class="ic mais" data-a="incluir" data-v="${id}" aria-label="Incluir ${CATALOGO[id].nome}">+</button>`)).join('') || '<li class="nada">Nada encontrado.</li>';
}

const barra = document.body.appendChild(Object.assign(document.createElement('div'), { id: 'rolagem' }));
function indicar() {
  const total = document.documentElement.scrollHeight, vista = innerHeight;
  barra.hidden = total <= vista + 4;
  if (barra.hidden) return;
  const folga = app.querySelector('nav')?.offsetHeight || 8, trilho = vista - folga - 8, tam = Math.max(32, trilho * vista / total);
  barra.style.height = `${tam}px`;
  barra.style.translate = `0 ${4 + (trilho - tam) * Math.min(1, scrollY / (total - vista))}px`;
}
addEventListener('scroll', indicar, { passive: true });
addEventListener('resize', indicar);
function render() {
  if (!S.nome) tela = 'entrada';
  if (tela === 'treino' && !S.atual) tela = 'inicio';
  if (tela === 'ajustes') tela = 'perfil';
  if (tela === 'entrada' && S.nome) tela = 'inicio';
  if (tela === 'trocar' && (!trocando || (trocando.treino && !S.atual?.ids.includes(trocando.id)))) tela = 'inicio';
  if (tela === 'registro' && !S.hist.some(h => h.fim === registro)) tela = 'progresso';
  if (tela === 'concluido' && !S.hist.length) tela = 'inicio';
  // só anima quando a tela muda, não a cada toque
  app.className = tela !== desenhada ? `${tela} nova` : tela;
  desenhada = tela;
  app.innerHTML = TELAS[tela]();
  enquadrar();
  app.querySelectorAll('.chips.rola').forEach(f => {
    const c = f.querySelector('[aria-pressed=true]');
    if (c) f.scrollLeft = c.offsetLeft - f.offsetLeft - (f.clientWidth - c.offsetWidth) / 2;
  });
  history.replaceState(ponto(), ''); // o voltar do celular restaura a aba certa
  indicar();
}
const ponto = () => ({ n: nivel, tela, abaPlano, abaProg, visto, voltaEx, diaSel, trocando, registro });
function ir(t) {
  const muda = t !== tela;
  tela = t;
  if (muda) { nivel++; history.pushState(ponto(), ''); }
  render(); scrollTo(0, 0);
}
const voltar = reserva => nivel > 0 ? history.back() : ir(reserva);
addEventListener('popstate', e => {
  if (!e.state) return;
  ({ n: nivel, tela, abaPlano, abaProg, visto, voltaEx, diaSel, trocando, registro } = e.state);
  render(); scrollTo(0, 0);
});

const novasSeries = id => {
  const ant = anterior(id), sug = cargaSugerida(id);
  return Array.from({ length: ficha(id).series }, (_, i) => ({ kg: sug ?? ant[i]?.kg ?? ant.at(-1)?.kg ?? '', reps: '', ok: false }));
};

const relogioTxt = r => `${Math.floor(r / 60)}:${String(r % 60).padStart(2, '0')}`;
function parar() { clearInterval(relogio); fimDescanso = 0; pausa = 0; }
function contar() {
  clearInterval(relogio);
  relogio = setInterval(() => {
    const r = Math.ceil((fimDescanso - Date.now()) / 1000);
    if (r <= 0) { parar(); navigator.vibrate?.([300, 100, 300]); if (tela === 'treino') render(); return; }
    const n = document.getElementById('num');
    if (n) {
      n.textContent = relogioTxt(r);
      document.getElementById('faixa').style.width = `${Math.min(100, r / ficha(S.atual.ids[S.atual.i]).desc * 100)}%`;
    }
  }, 250);
}

function manterNome() {
  const digitado = document.getElementById('nome')?.value;
  salvar(); render();
  if (digitado !== undefined) document.getElementById('nome').value = digitado;
}

// convite de instalação do navegador (Android e computador)
let convite = null;
const instalado = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); convite = e; if (tela === 'inicio') render(); });
addEventListener('appinstalled', () => { convite = null; render(); });
const botaoInstalar = () => instalado() ? '' : '<button class="sec" data-a="instalar">Instalar no celular</button>';

const acoes = {
  ir: v => { doInicio = false; ir(v); },
  local: v => { S.local = v; salvar(); render(); },
  sairDia: () => { if (doInicio && nivel > 0) return history.back(); abaPlano = 'geral'; render(); scrollTo(0, 0); },
  abaPlano: v => { doInicio = false; if (v === 'geral' || v === 'bib') abaPlano = v; else { abaPlano = Number(v); diaSel = Number(v); } render(); scrollTo(0, 0); },
  abrirDia: v => { doInicio = true; abaPlano = diaSel = Number(v); ir('treinos'); },
  abaProg: v => { abaProg = v; render(); },
  abaEx: v => { abaEx = v; render(); },
  ver: (v, b) => { if (tela !== 'exercicio') voltaEx = tela; visto = v; abaEx = b.classList.contains('duvida') && PES[v] ? 'dicas' : 'execucao'; ir('exercicio'); },
  sairEx: () => voltar(voltaEx),
  voltar: v => voltar(v),
  nivel: v => { S.nivel = v; salvar(); render(); },
  tempo: v => { S.tempo = Number(v); salvar(); render(); },
  foco: v => { S.foco = v; salvar(); render(); },
  evitar: v => { S.evitar = S.evitar.includes(v) ? S.evitar.filter(x => x !== v) : [...S.evitar, v]; salvar(); render(); },
  gerar: () => {
    if (Object.keys(S.trocas).length && !confirm('Gerar de novo desfaz as trocas que você fez. Continuar?')) return;
    S.trocas = {}; salvar(); abaPlano = diaSel = 0; ir('treinos');
  },
  minhaFoto: () => document.getElementById('foto').click(),
  tirarFoto: async () => { if (confirm('Remover sua foto deste exercício?')) { await apagarFoto(visto); render(); } },
  freq: v => { S.freq = Number(v); salvar(); render(); },
  semana: v => { S.cicloInicio = inicioSemana(inicioSemana() - (v - 1) * 7 * 864e5 + 432e5); salvar(); render(); },
  verRegistro: v => { registro = Number(v); ir('registro'); },
  apagarRegistro: () => { if (confirm('Apagar este treino do histórico?')) { S.hist = S.hist.filter(h => h.fim !== registro); salvar(); voltar('progresso'); } },
  biblioteca: () => { abaPlano = 'bib'; ir('treinos'); },
  concluirEx: () => {
    const a = S.atual;
    a.series[visto].forEach(s => { s.ok = true; });
    a.i = Math.min(a.ids.indexOf(visto) + 1, a.ids.length - 1);
    salvar(); parar(); ir('treino');
  },
  pausar: () => {
    if (pausa) { fimDescanso = Date.now() + pausa; pausa = 0; render(); contar(); return; }
    pausa = Math.max(1, fimDescanso - Date.now()); clearInterval(relogio); render();
  },
  apagarMedida: v => { if (confirm('Apagar este registro?')) { S.medidas.splice(Number(v), 1); salvar(); render(); } },
  plano: v => { S.plano = v; diaSel = null; manterNome(); },
  objetivo: v => { S.objetivo = v; manterNome(); },
  instalar: async () => {
    if (convite) { convite.prompt(); await convite.userChoice; convite = null; render(); return; }
    alert(/iphone|ipad|ipod/i.test(navigator.userAgent)
      ? 'No Safari, toque em Compartilhar e depois em "Adicionar à Tela de Início".'
      : 'No menu do navegador, escolha "Instalar app" ou "Adicionar à tela inicial".');
  },
  substituir: v => { trocando = { id: v, treino: false }; escolha = null; if (tela === 'exercicio' && voltaEx === 'treino') trocando.treino = true; ir('trocar'); },
  substituirNoTreino: v => { trocando = { id: v, treino: true }; escolha = null; ir('trocar'); },
  escolher: v => { escolha = v; render(); },
  fechar: () => voltar(trocando.treino ? 'treino' : 'inicio'),
  trocar: () => {
    const { id, treino } = trocando;
    if (!escolha) return;
    if (treino) {
      const a = S.atual;
      if (a.series[id].some(s => s.ok) && !confirm('As séries já marcadas neste exercício serão apagadas. Trocar?')) return;
      a.ids = a.ids.map(x => x === id ? escolha : x);
      delete a.series[id];
      a.series[escolha] = novasSeries(escolha);
      salvar(); parar(); ir('treino');
    } else {
      guardarLista(listaDoDia().map(x => x === id ? escolha : x));
      ir(tela === 'trocar' && voltaEx === 'treinos' ? 'treinos' : 'inicio');
    }
  },
  grupo: v => { filtroGrupo = v; render(); },
  incluir: v => { guardarLista([...listaDoDia(), v]); document.getElementById('resultado').innerHTML = resultado(); },
  remover: v => {
    if (listaDoDia().length === 1) return alert('O treino precisa de pelo menos um exercício.');
    guardarLista(listaDoDia().filter(x => x !== v)); document.getElementById('resultado').innerHTML = resultado();
  },
  comecar: () => {
    const ids = listaDoDia(), letra = 'ABC'[diaAtual()], a = S.atual;
    if (!a || a.plano !== S.plano || a.local !== S.local || a.dia !== letra) {
      if (a && Object.values(a.series).flat().some(s => s.ok) && !confirm('Há um treino em andamento. Descartar e começar outro?')) return;
      S.atual = { plano: S.plano, local: S.local, dia: letra, nome: DIAS[S.plano][S.local][diaAtual()].nome, ids: [...ids], series: Object.fromEntries(ids.map(id => [id, novasSeries(id)])), i: 0, inicio: Date.now() };
      salvar(); parar();
    }
    ir('treino');
  },
  passo: v => { S.atual.i = Number(v); salvar(); parar(); render(); scrollTo(0, 0); },
  feito: v => {
    const id = S.atual.ids[S.atual.i], l = S.atual.series[id], s = l[v];
    s.ok = !s.ok;
    if (s.ok) {
      // repete o peso na série seguinte
      if (l[+v + 1]) l[+v + 1].kg ||= s.kg;
      fimDescanso = Date.now() + ficha(id).desc * 1000;
    } else parar();
    salvar(); render();
    if (s.ok) contar();
  },
  pular: () => { parar(); render(); },
  fim: () => {
    const a = S.atual;
    const feitas = a.ids.map(id => [id, a.series[id].filter(s => s.ok).map(({ kg, reps }) => ({ kg, reps }))]).filter(([, l]) => l.length);
    if (!feitas.length) return alert('Marque pelo menos uma série antes de concluir.');
    S.hist.push({ plano: a.plano, local: a.local, dia: a.dia, nome: a.nome, fim: Date.now(), min: a.inicio ? Math.min(180, Math.max(1, Math.round((Date.now() - a.inicio) / 60000))) : 0, ex: Object.fromEntries(feitas) });
    S.atual = null; diaSel = null; abaProg = 'evolucao'; salvar(); parar(); ir('concluido');
  },
  descartar: () => { if (confirm('Descartar este treino?')) { S.atual = null; salvar(); parar(); ir('inicio'); } },
  filtroLocal: v => { filtroLocal = v; render(); },
  restaurarTreinos: () => { if (confirm('Desfazer as trocas e voltar aos exercícios sugeridos?')) { S.trocas = {}; salvar(); ir('inicio'); } },
  exportar: () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: 'application/json' }));
    a.download = 'setgo-backup.json';
    a.click();
  },
  importar: () => document.getElementById('arq').click(),
};

document.addEventListener('click', e => {
  const b = e.target.closest('[data-a]');
  if (b && !b.disabled) acoes[b.dataset.a](b.dataset.v, b);
});
app.addEventListener('submit', e => {
  e.preventDefault();
  if (e.target.id === 'medir') {
    const m = Object.fromEntries([...new FormData(e.target)].filter(([, v]) => num(v) > 0));
    if (!Object.keys(m).length) return;
    S.medidas.push({ quando: Date.now(), ...m }); salvar(); render(); return;
  }
  const nome = e.target.elements.nome.value.trim();
  if (!nome) return;
  S.nome = nome; salvar(); ir('inicio');
});
app.addEventListener('input', e => {
  if (e.target.id === 'busca') { busca = e.target.value; document.getElementById('resultado').innerHTML = resultado(); return; }
  const l = e.target.closest('.serie[data-i]');
  if (!l) return;
  S.atual.series[S.atual.ids[S.atual.i]][l.dataset.i][e.target.name] = e.target.value;
  salvar();
});
app.addEventListener('change', async e => {
  if (e.target.id === 'foto' && e.target.files[0]) {
    try { await guardarFoto(visto, e.target.files[0]); render(); } catch { alert('Não consegui guardar a foto. Veja se há espaço no celular.'); }
    return;
  }
  if (e.target.id !== 'arq' || !e.target.files[0]) return;
  try {
    const n = JSON.parse(await e.target.files[0].text());
    const valido = Array.isArray(n.hist) && DIAS[n.plano] && n.hist.every(h => h.ex && Number.isFinite(h.fim) && /^[ABC]/.test(h.dia));
    if (!valido) throw 0;
    if (!confirm('Substituir os dados deste aparelho pelo backup?')) return;
    S = { ...vazio, ...n, atual: null, trocas: n.trocas || {}, medidas: Array.isArray(n.medidas) ? n.medidas : [] }; salvar(); ir('inicio');
  } catch { alert('Este arquivo não é um backup do SET GO.'); }
});

render();
carregarFotos().then(() => Object.keys(MINHAS).length && render()).catch(() => {});
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
