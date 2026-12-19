const KEY = 'setgo';
const app = document.getElementById('app');
const timerEl = document.getElementById('timer');
const vazio = { plano: 'masc', hist: [], atual: null };
let S;
try { S = { ...vazio, ...JSON.parse(localStorage.getItem(KEY)) }; } catch { S = { ...vazio }; }
const salvar = () => localStorage.setItem(KEY, JSON.stringify(S));

const esc = v => String(v ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const data = t => new Date(t).toLocaleDateString('pt-BR', { weekday: 'short', day: '2-digit', month: '2-digit' });
const dia = (plano, id) => PLANOS[plano].find(d => d.id === id);
const inicioSemana = () => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - (d.getDay() + 6) % 7); return d.getTime(); };

function proximo() {
  const ult = S.hist.findLast(h => h.plano === S.plano);
  const dias = PLANOS[S.plano];
  return ult ? dias[(dias.findIndex(d => d.id === ult.dia) + 1) % dias.length].id : 'A';
}

// últimas cargas usadas neste exercício
function anterior(exId) {
  for (let i = S.hist.length - 1; i >= 0; i--) if (S.hist[i].ex[exId]) return S.hist[i].ex[exId];
  return [];
}

function home() {
  const n = S.hist.filter(h => h.fim >= inicioSemana()).length;
  const prox = proximo();
  app.innerHTML = `
    <h1>SET<i>-</i>GO</h1>
    <div class="seg" role="group" aria-label="Plano">
      ${[['masc', 'Masculino'], ['fem', 'Feminino']].map(([k, t]) => `<button data-a="plano" data-v="${k}" aria-pressed="${S.plano === k}">${t}</button>`).join('')}
    </div>
    <section>
      <h2>${Math.min(n, 3)} de 3 treinos na semana</h2>
      <div class="semana">${[0, 1, 2].map(i => `<span class="${i < n ? 'ok' : ''}"></span>`).join('')}</div>
      <p>${n >= 3 ? 'Semana fechada. Descanse.' : 'Deixe pelo menos um dia de descanso entre eles.'}</p>
    </section>
    <section>
      ${PLANOS[S.plano].map(d => {
        const andamento = S.atual && S.atual.plano === S.plano && S.atual.dia === d.id;
        return `<button class="dia ${d.id === prox ? 'prox' : ''}" data-a="abrir" data-v="${d.id}">
          <b>${d.id}</b><span>${d.nome}<small>${d.ex.length} exercícios${andamento ? ' · em andamento' : d.id === prox ? ' · próximo' : ''}</small></span></button>`;
      }).join('')}
    </section>
    <section>
      <h2>Histórico</h2>
      ${S.hist.length ? `<ul>${S.hist.slice(-12).reverse().map(h => `<li><span>${h.dia} · ${dia(h.plano, h.dia).nome}</span><small>${data(h.fim)}</small></li>`).join('')}</ul>` : '<p>Seu primeiro treino aparece aqui.</p>'}
      <div class="acoes"><button data-a="exportar">Salvar backup</button><button data-a="importar">Restaurar</button></div>
      <input type="file" id="arq" accept="application/json" hidden>
    </section>`;
}

function treino() {
  const a = S.atual;
  const d = dia(a.plano, a.dia);
  app.innerHTML = `
    <div class="topo"><div><h2>Treino ${d.id}</h2><p>${d.nome}</p></div><button data-a="voltar">Voltar</button></div>
    ${d.ex.map(e => `
      <article class="ex">
        <header>
          <div class="fig" role="img" aria-label="Execução: ${e.nome}"><img src="img/${e.id}_0.jpg" alt=""><img src="img/${e.id}_1.jpg" alt=""></div>
          <div><h3>${e.nome}</h3><small>${e.series} × ${e.reps} · descanso ${e.desc}s</small></div>
        </header>
        <div class="serie cab"><span></span><span>kg</span><span>reps</span><span>feito</span></div>
        ${a.series[e.id].map((s, i) => `
          <div class="serie ${s.ok ? 'feita' : ''}" data-ex="${e.id}" data-i="${i}">
            <small>${i + 1}</small>
            <input inputmode="decimal" name="kg" value="${esc(s.kg)}" aria-label="Carga da série ${i + 1}">
            <input inputmode="numeric" name="reps" value="${esc(s.reps)}" placeholder="${e.reps}" aria-label="Repetições da série ${i + 1}">
            <button data-a="feito" aria-pressed="${s.ok}" aria-label="Concluir série ${i + 1}">✓</button>
          </div>`).join('')}
      </article>`).join('')}
    <section><button class="pri" data-a="fim">Concluir treino</button>
    <div class="acoes"><button data-a="descartar">Descartar treino</button></div></section>`;
}

function abrir(id) {
  const a = S.atual;
  if (!a || a.plano !== S.plano || a.dia !== id) {
    const comecou = a && Object.values(a.series).flat().some(s => s.ok);
    if (comecou && !confirm('Há um treino em andamento. Descartar e começar outro?')) return;
    S.atual = { plano: S.plano, dia: id, series: Object.fromEntries(dia(S.plano, id).ex.map(e => {
      const ant = anterior(e.id);
      return [e.id, Array.from({ length: e.series }, (_, i) => ({ kg: ant[i]?.kg ?? ant.at(-1)?.kg ?? '', reps: ant[i]?.reps ?? '', ok: false }))];
    })) };
    salvar();
  }
  treino(); scrollTo(0, 0);
}

let fimDescanso = 0, relogio;
function descansar(seg) {
  fimDescanso = Date.now() + seg * 1000;
  clearInterval(relogio);
  timerEl.hidden = false;
  const tick = () => {
    const r = Math.ceil((fimDescanso - Date.now()) / 1000);
    if (r <= 0) { parar(); navigator.vibrate?.([300, 100, 300]); return; }
    timerEl.querySelector('b').textContent = `${Math.floor(r / 60)}:${String(r % 60).padStart(2, '0')}`;
  };
  tick();
  relogio = setInterval(tick, 250);
}
function parar() { clearInterval(relogio); timerEl.hidden = true; }

const acoes = {
  plano: v => { S.plano = v; salvar(); home(); },
  abrir,
  voltar: () => { home(); scrollTo(0, 0); },
  pular: parar,
  feito: (_, b) => {
    const linha = b.closest('.serie');
    const { ex, i } = linha.dataset;
    const s = S.atual.series[ex][i];
    s.ok = !s.ok; salvar();
    linha.classList.toggle('feita', s.ok);
    b.setAttribute('aria-pressed', s.ok);
    if (s.ok) descansar(dia(S.atual.plano, S.atual.dia).ex.find(e => e.id === ex).desc);
    else parar();
  },
  fim: () => {
    const feitas = Object.entries(S.atual.series).map(([id, l]) => [id, l.filter(s => s.ok).map(({ kg, reps }) => ({ kg, reps }))]).filter(([, l]) => l.length);
    if (!feitas.length) return alert('Marque pelo menos uma série antes de concluir.');
    S.hist.push({ plano: S.atual.plano, dia: S.atual.dia, fim: Date.now(), ex: Object.fromEntries(feitas) });
    S.atual = null; salvar(); parar(); home(); scrollTo(0, 0);
  },
  descartar: () => { if (confirm('Descartar este treino?')) { S.atual = null; salvar(); parar(); home(); } },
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
  const linha = e.target.closest('.serie');
  if (!linha) return;
  S.atual.series[linha.dataset.ex][linha.dataset.i][e.target.name] = e.target.value;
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
