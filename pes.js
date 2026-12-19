// esquema de onde apoiar os pés: plataforma dos aparelhos e posição no chão
const PES = { Leg_Press: 'plataforma', Hack_Squat: 'plataforma', Smith_Machine_Squat: 'chao', Barbell_Squat: 'chao', Goblet_Squat: 'chao', Bodyweight_Squat: 'chao' };

// pé visto de cima: x, y do centro, giro em graus (positivo abre a ponta para a direita)
const tenis = (x, y, giro, escala = 1) => `<g transform="translate(${x} ${y}) rotate(${giro}) scale(${escala})">
  <path class="tenis" d="M0-34C11-34 16-24 15-10C14 2 11 8 12 18C13 30 8 36 0 36S-13 30-12 18C-11 8-14 2-15-10C-16-24-11-34 0-34Z"/>
  <path class="cadarco" d="M-7-12H7M-6-4H6M-5 4H5"/></g>`;
const chapa = (l, a) => `<rect class="chapa" x="2" y="2" width="${l - 4}" height="${a - 4}" rx="12"/>${Array.from({ length: Math.floor((a - 16) / 12) }, (_, i) => `<path class="friso" d="M10 ${14 + i * 12}H${l - 10}"/>`).join('')}`;
const quadro = (pes, l = 140, a = 110) => `<svg viewBox="0 0 ${l} ${a}" aria-hidden="true">${chapa(l, a)}${pes}</svg>`;

function esquemaPes(tipo) {
  const lugar = tipo === 'plataforma' ? 'na plataforma' : 'no chão';
  const principal = `<svg class="pes-grande" viewBox="0 0 320 210" role="img" aria-label="Pés na largura do quadril, pontas um pouco para fora">
    ${chapa(320, 210)}${tenis(95, 110, -12, 1.7)}${tenis(225, 110, 12, 1.7)}
    <path class="guia" d="M95 110L78 30M225 110L242 30"/><path class="guia" d="M122 150H198M130 143l-9 7 9 7M190 143l9 7-9 7"/>
    <text x="160" y="132">largura do</text><text x="160" y="171">quadril</text><text x="62" y="24">5–15°</text><text x="258" y="24">5–15°</text></svg>`;
  const variacoes = [
    ['Padrão', 'Trabalha a perna toda.', tenis(45, 58, -10) + tenis(95, 58, 10)],
    ['Mais alto', 'Puxa mais glúteo e posterior.', tenis(45, 40, -10) + tenis(95, 40, 10)],
    ['Mais baixo', 'Mais quadríceps e mais joelho: só se o calcanhar não sair.', tenis(45, 74, -10) + tenis(95, 74, 10)],
    ['Mais aberto', 'Pega a parte de dentro da coxa.', tenis(30, 58, -22) + tenis(110, 58, 22)],
  ];
  const erros = [
    ['Pés juntos demais', quadro(tenis(56, 58, 0) + tenis(84, 58, 0))],
    ['Pontas para dentro', quadro(tenis(45, 58, 16) + tenis(95, 58, -16))],
    [tipo === 'plataforma' ? 'Calcanhar para fora' : 'Calcanhar fora do chão', quadro(tenis(45, 86, -10) + tenis(95, 86, 10) + '<path class="alerta" d="M22 108H118"/>')],
  ];
  return `<div class="bloco"><h2>Posição dos pés ${lugar}</h2>${principal}
      <ul class="ouro">${['Pé inteiro apoiado, calcanhar firme.', 'Joelhos seguem a direção das pontas.'].map(t => `<li>${icone(I.ok, 18)}${t}</li>`).join('')}</ul></div>
    ${tipo === 'plataforma' ? `<div class="bloco"><h2>Variações</h2><div class="pes-grade">${variacoes.map(([t, d, p]) => `<figure>${quadro(p)}<figcaption><b>${t}</b><small>${d}</small></figcaption></figure>`).join('')}</div></div>` : ''}
    <div class="bloco erros"><h2>Evite</h2><div class="pes-grade tres">${erros.map(([t, s]) => `<figure>${s}<figcaption><small>${t}</small></figcaption></figure>`).join('')}</div></div>`;
}
