const KEY = 'setgo';
const app = document.getElementById('app');
const vazio = { plano: 'masc', hist: [], atual: null };
let S;
try { S = { ...vazio, ...JSON.parse(localStorage.getItem(KEY)) }; } catch { S = { ...vazio }; }
const salvar = () => localStorage.setItem(KEY, JSON.stringify(S));

const esc = v => String(v ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const data = t => new Date(t).toLocaleDateString('pt-BR', { weekday: 'short', day: '2-digit', month: '2-digit' });
const dia = (plano, id) => PLANOS[plano].find(d => d.id === id);
let aba = 'hoje', sel = null, fimDescanso = 0, totalDescanso = 0, relogio;
// boneco com o músculo trabalhado em vermelho
const COSTAS = ['costas', 'triceps', 'posterior', 'gluteos', 'panturrilha'];
const AREA = {
  peito: 'M19 26h10v10H19zM31 26h10v10H31z', ombro: 'M11 24h8v9h-8zM41 24h8v9h-8z',
  biceps: 'M10 34h7v13h-7zM43 34h7v13h-7z', triceps: 'M10 33h7v14h-7zM43 33h7v14h-7z',
  costas: 'M19 26h22l-6 26H25z', abdomen: 'M24 38h12v20H24z',
  gluteos: 'M19 58h10v14H19zM31 58h10v14H31z', quadriceps: 'M19 66h10v30H19zM31 66h10v30H31z',
  posterior: 'M19 72h10v24H19zM31 72h10v24H31z', panturrilha: 'M20 101h8v20h-8zM32 101h8v20h-8z',
};
const NOMES = { peito: 'Peito', ombro: 'Ombros', biceps: 'Bíceps', triceps: 'Tríceps', costas: 'Costas', abdomen: 'Abdômen', gluteos: 'Glúteos', quadriceps: 'Quadríceps', posterior: 'Posterior', panturrilha: 'Panturrilha' };
const CORPO = 'M30 3a9 9 0 1 1 0 18a9 9 0 0 1 0-18zM22 22h16l11 5 4 37-6 1-6-27-1 18 3 14-2 30-1 34h-8l-1-34-1-24-1 24-1 34h-8l-1-34-2-30 3-14-1-18-6 27-6-1 4-37z';
// círculo com o trecho do corpo onde fica o músculo
const PERNAS = ['gluteos', 'quadriceps', 'posterior', 'panturrilha'];
let ids = 0;
const boneco = m => {
  const id = `m${ids++}`;
  const vb = m === 'panturrilha' ? '10 82 40 40' : PERNAS.includes(m) ? '8 54 44 44' : '6 16 48 48';
  return `<svg class="musculo" viewBox="${vb}" role="img" aria-label="${NOMES[m]}, ${COSTAS.includes(m) ? 'de costas' : 'de frente'}">
    <clipPath id="${id}"><path d="${CORPO}"/></clipPath><path class="pele" d="${CORPO}"/><path class="musc" clip-path="url(#${id})" d="${AREA[m]}"/></svg>`;
};
const foto = (e, cls) => `<div class="foto ${cls}" role="img" aria-label="Execução: ${e.nome}"><img src="img/${e.id}_0.jpg" alt=""><img src="img/${e.id}_1.jpg" alt=""></div>`;
const repsTxt = e => e.reps.endsWith(' s') ? e.reps : `${e.reps} rep`;
const minutos = d => Math.round(d.ex.reduce((t, e) => t + e.series * (e.desc + 40), 0) / 300) * 5;
const tracos = (feitos, total) => `<div class="tracos">${Array.from({ length: total }, (_, i) => `<span class="${i < feitos ? 'ok' : ''}"></span>`).join('')}</div>`;
const PLANO_INFO = {
  masc: ['ganhar força e massa muscular', 'tronco e braços maiores, pernas mais fortes'],
  fem: ['ganhar volume, força e definição', 'pernas e glúteos mais firmes'],
};
const bloco = (titulo, itens) => `<div class="bloco"><h3>${titulo}</h3><ul>${itens.map(i => `<li>${i}</li>`).join('')}</ul></div>`;
const guia = () => `<section>
  <h1>Guia</h1>
  ${bloco('Seu plano', [`<b>Objetivo:</b> ${PLANO_INFO[S.plano][0]}`, '<b>Frequência:</b> 3× por semana', '<b>Nível:</b> iniciante a intermediário'])}
  ${bloco('Como organizar na semana', ['<b>Segunda:</b> Treino A', '<b>Quarta:</b> Treino B', '<b>Sexta:</b> Treino C'])}
  ${bloco('Progressão de carga', ['Comece com uma carga que permita fazer o mínimo de repetições.', 'Aumente 2,5 a 5 kg quando fizer o máximo de repetições com boa técnica.', 'Execução controlada: 2 s descendo, 1 s subindo.'])}
  ${bloco('Dicas de ouro', ['Mantenha a técnica correta.', 'Descanse 45 a 120 s entre as séries.', 'Alimente-se bem, com boa ingestão de proteína.', 'Cuide do sono e da hidratação.'])}
  ${bloco('O que esperar', ['<b>4 semanas:</b> mais força e adaptação.', `<b>8 semanas:</b> ${PLANO_INFO[S.plano][1]}.`, '<b>12 semanas ou mais:</b> ganho visível de volume e definição.'])}
  <p><small>Os prazos variam de pessoa para pessoa. Com dor ou problema de saúde, procure orientação profissional.</small></p>
</section>`;

const inicioSemana = () => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - (d.getDay() + 6) % 7); return d.getTime(); };

const base = () => PLANOS[S.plano].filter(d => d.id.length === 1);
const variacoes = letra => PLANOS[S.plano].filter(d => d.id[0] === letra);

function proximo() {
  const ult = S.hist.findLast(h => h.plano === S.plano);
  const dias = base();
  const letra = ult ? dias[(dias.findIndex(d => d.id === ult.dia[0]) + 1) % dias.length].id : 'A';
  // alterna as variações: a próxima depois da última usada
  const vars = variacoes(letra);
  const usada = S.hist.findLast(h => h.plano === S.plano && h.dia[0] === letra);
  return usada ? vars[(vars.findIndex(d => d.id === usada.dia) + 1) % vars.length].id : letra;
}

// últimas cargas usadas neste exercício
function anterior(exId) {
  for (let i = S.hist.length - 1; i >= 0; i--) if (S.hist[i].ex[exId]) return S.hist[i].ex[exId];
  return [];
}

function hoje() {
  const semana = S.hist.filter(h => h.fim >= inicioSemana());
  const series = semana.reduce((t, h) => t + Object.values(h.ex).flat().length, 0);
  const emCurso = S.atual?.plano === S.plano ? S.atual.dia : null;
  const d = dia(S.plano, sel ?? emCurso ?? proximo());
  return `
    <header class="topo">
      <div><small>${new Date().toLocaleDateString('pt-BR', { weekday: 'long' })}</small><h1>Hoje</h1></div>
      <div class="plano" role="group" aria-label="Plano">
        ${[['masc', 'Masc'], ['fem', 'Fem']].map(([k, t]) => `<button data-a="plano" data-v="${k}" aria-pressed="${S.plano === k}">${t}</button>`).join('')}
      </div>
    </header>
    <div class="dias">${base().map(x => `<button data-a="escolher" data-v="${x.id}" aria-pressed="${x.id === d.id[0]}">Treino ${x.id}</button>`).join('')}</div>
    ${variacoes(d.id[0]).length > 1 ? `<div class="dias vars">${variacoes(d.id[0]).map((x, i) => `<button data-a="escolher" data-v="${x.id}" aria-pressed="${x.id === d.id}">Variação ${i + 1}</button>`).join('')}</div>` : ''}
    <div class="heroi">
      ${foto(d.ex[0], 'fundo')}
      <span class="chip">${d.ex.length} exercícios</span>
      <p class="numero">${minutos(d)}<small>MIN</small></p>
      <h2>${d.nome}</h2>
      ${tracos(semana.length, 3)}
    </div>
    <button class="pri" data-a="abrir" data-v="${d.id}">${emCurso === d.id ? 'Continuar' : 'Começar'}</button>
    <div class="numeros">
      <div><b>${Math.min(semana.length, 3)}/3</b><small>na semana</small></div>
      <div><b>${series}</b><small>séries na semana</small></div>
      <div><b>${S.hist.length}</b><small>treinos no total</small></div>
    </div>
    <ul class="lista">${d.ex.map(e => `<li>${foto(e, 'mini')}<span>${e.nome}<small>${e.series} × ${repsTxt(e)}</small></span>${boneco(e.m)}</li>`).join('')}</ul>`;
}

const historico = () => `
  <h1>Histórico</h1>
  ${S.hist.length ? `<ul class="lista">${S.hist.slice(-30).reverse().map(h => `<li><b>${h.dia}</b><span>${dia(h.plano, h.dia).nome}<small>${data(h.fim)} · ${Object.values(h.ex).flat().length} séries</small></span></li>`).join('')}</ul>` : '<p>Seu primeiro treino aparece aqui.</p>'}
  <div class="acoes"><button data-a="exportar">Salvar backup</button><button data-a="importar">Restaurar</button></div>
  <input type="file" id="arq" accept="application/json" hidden>`;

function home() {
  parar();
  document.body.classList.remove('treinando');
  app.innerHTML = `${{ hoje, historico, guia }[aba]()}
    <nav>${[['hoje', 'Hoje'], ['historico', 'Histórico'], ['guia', 'Guia']].map(([k, t]) => `<button data-a="aba" data-v="${k}" ${aba === k ? 'aria-current="page"' : ''}>${t}</button>`).join('')}</nav>`;
}

// tela cheia: um exercício por vez
function treino() {
  const a = S.atual;
  const d = dia(a.plano, a.dia);
  const e = d.ex[a.i];
  const l = a.series[e.id];
  const n = l.findIndex(s => !s.ok);
  const resta = Math.ceil((fimDescanso - Date.now()) / 1000);
  const descanso = resta > 0;
  const tudo = d.ex.every(x => a.series[x.id].every(s => s.ok));
  document.body.classList.add('treinando');
  app.innerHTML = `
    <div class="tracos barra">${d.ex.map((x, i) => `<button data-a="ir" data-v="${i}" aria-label="Exercício ${i + 1}: ${x.nome}" class="${a.series[x.id].every(s => s.ok) ? 'ok' : i === a.i ? 'agora' : ''}"><span></span></button>`).join('')}</div>
    <div class="topo"><button data-a="voltar" aria-label="Sair do treino">✕</button><small>Treino ${d.id} · ${a.i + 1} de ${d.ex.length}</small>${boneco(e.m)}</div>
    <div class="palco">${foto(e, 'grande')}<p class="numero" id="num">${descanso ? relogioTxt(resta) : n < 0 ? '✓' : n + 1}</p></div>
    <p class="rotulo">${descanso ? 'descanso' : n < 0 ? 'exercício concluído' : `série de ${e.series}`}</p>
    <h2>${e.nome}</h2>
    <p>${e.series} × ${repsTxt(e)} · ${NOMES[e.m]} · descanso ${e.desc}s</p>
    <div class="series">${l.map((s, i) => `<button data-a="desfazer" data-v="${i}" ${s.ok ? '' : 'disabled'} class="${s.ok ? 'ok' : ''}" aria-label="Série ${i + 1}${s.ok ? ', desfazer' : ''}">${s.ok ? `${esc(s.kg) || '–'} kg × ${esc(s.reps) || '–'}` : i + 1}</button>`).join('')}</div>
    ${n >= 0 && !descanso ? `<div class="campos">
      <label>Peso usado (kg)<input inputmode="decimal" name="kg" value="${esc(l[n].kg)}"></label>
      <label>Repetições feitas<input inputmode="numeric" name="reps" value="${esc(l[n].reps)}" placeholder="${e.reps}"></label>
    </div><small>Anotar é opcional. Na próxima vez o peso já vem preenchido.</small>` : ''}
    <div class="acoes">
      ${descanso ? '<button class="claro" data-a="pular">Pular descanso</button><button data-a="mais">+15 s</button>'
      : tudo ? '<button class="pri" data-a="fim">Concluir treino</button>'
      : n < 0 ? '<button class="claro" data-a="proximo">Próximo exercício</button>'
      : '<button class="claro" data-a="feito">Concluir série</button><button data-a="proximo">Pular</button>'}
    </div>
    ${tudo ? '' : '<div class="rodape"><button data-a="fim">Encerrar treino</button><button data-a="descartar">Descartar</button></div>'}`;
}

function abrir(id) {
  const a = S.atual;
  if (!a || a.plano !== S.plano || a.dia !== id || dia(S.plano, id).ex.some(e => !a.series[e.id])) {
    const comecou = a && Object.values(a.series).flat().some(s => s.ok);
    if (comecou && !confirm('Há um treino em andamento. Descartar e começar outro?')) return;
    S.atual = { plano: S.plano, dia: id, i: 0, series: Object.fromEntries(dia(S.plano, id).ex.map(e => {
      const ant = anterior(e.id);
      return [e.id, Array.from({ length: e.series }, (_, i) => ({ kg: ant[i]?.kg ?? ant.at(-1)?.kg ?? '', reps: ant[i]?.reps ?? '', ok: false }))];
    })) };
    salvar();
  }
  S.atual.i ??= 0;
  treino(); scrollTo(0, 0);
}

const relogioTxt = r => `${Math.floor(r / 60)}:${String(r % 60).padStart(2, '0')}`;
function parar() { clearInterval(relogio); fimDescanso = 0; }
function contar() {
  clearInterval(relogio);
  relogio = setInterval(() => {
    const r = Math.ceil((fimDescanso - Date.now()) / 1000);
    if (r <= 0) { parar(); navigator.vibrate?.([300, 100, 300]); treino(); return; }
    document.getElementById('num').textContent = relogioTxt(r);
  }, 250);
}
const exAtual = () => dia(S.atual.plano, S.atual.dia).ex[S.atual.i];
function irPara(i) {
  const total = dia(S.atual.plano, S.atual.dia).ex.length;
  S.atual.i = (i + total) % total;
  salvar(); parar(); treino(); scrollTo(0, 0);
}

const acoes = {
  aba: v => { aba = v; home(); scrollTo(0, 0); },
  plano: v => { S.plano = v; sel = null; salvar(); home(); },
  escolher: v => { sel = v; home(); },
  abrir,
  voltar: () => { home(); scrollTo(0, 0); },
  ir: v => irPara(Number(v)),
  proximo: () => irPara(S.atual.i + 1),
  pular: () => { parar(); treino(); },
  mais: () => { fimDescanso += 15000; document.getElementById('num').textContent = relogioTxt(Math.ceil((fimDescanso - Date.now()) / 1000)); },
  feito: () => {
    const e = exAtual();
    const l = S.atual.series[e.id];
    const n = l.findIndex(s => !s.ok);
    l[n].ok = true;
    // repete carga e repetições na série seguinte
    if (l[n + 1]) { l[n + 1].kg ||= l[n].kg; l[n + 1].reps ||= l[n].reps; }
    salvar();
    fimDescanso = Date.now() + e.desc * 1000;
    treino(); contar();
  },
  desfazer: v => { S.atual.series[exAtual().id][v].ok = false; salvar(); parar(); treino(); },
  fim: () => {
    const feitas = Object.entries(S.atual.series).map(([id, l]) => [id, l.filter(s => s.ok).map(({ kg, reps }) => ({ kg, reps }))]).filter(([, l]) => l.length);
    if (!feitas.length) return alert('Marque pelo menos uma série antes de concluir.');
    S.hist.push({ plano: S.atual.plano, dia: S.atual.dia, fim: Date.now(), ex: Object.fromEntries(feitas) });
    S.atual = null; sel = null; salvar(); home(); scrollTo(0, 0);
  },
  descartar: () => { if (confirm('Descartar este treino?')) { S.atual = null; salvar(); home(); } },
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
  if (b) acoes[b.dataset.a](b.dataset.v, b);
});
app.addEventListener('input', e => {
  if (!e.target.closest('.campos')) return;
  const l = S.atual.series[exAtual().id];
  l.find(s => !s.ok)[e.target.name] = e.target.value;
  salvar();
});
app.addEventListener('change', async e => {
  if (e.target.id !== 'arq' || !e.target.files[0]) return;
  try {
    const n = JSON.parse(await e.target.files[0].text());
    const valido = Array.isArray(n.hist) && PLANOS[n.plano] && n.hist.every(h => dia(h.plano, h.dia) && h.ex);
    if (!valido) throw 0;
    if (!confirm('Substituir os dados deste aparelho pelo backup?')) return;
    S = { ...vazio, ...n, atual: null }; salvar(); home();
  } catch { alert('Este arquivo não é um backup do Set-Go.'); }
});

home();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
