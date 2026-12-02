/* CONFIGURAÇÕES DO SITE: troque aqui quando tiver os dados finais */
window.SITE = {
  // Endereço do questionário (fica dentro do site, na pasta projeto)
  projeto: 'projeto/',
  // Número do WhatsApp do atelier, só números, com 55 e DDD (ex: '5549999999999').
  whatsapp: '5549988056715'
};

{
  const S = window.SITE;

  // Link do WhatsApp com a mensagem pronta
  S.wa = texto => 'https://wa.me/' + S.whatsapp + '?text=' + encodeURIComponent(texto);

  // Botões "Iniciar meu projeto"
  document.querySelectorAll('a.cta').forEach(a => { a.href = S.projeto; });

  // Links de WhatsApp com mensagem (data-wa="texto")
  document.querySelectorAll('a[data-wa]').forEach(a => { a.href = S.wa(a.dataset.wa); a.target = '_blank'; a.rel = 'noopener'; });

  // Menu lateral
  const body = document.body, drawer = document.getElementById('drawer'), openB = document.getElementById('openMenu');
  if (drawer && openB) {
    const setMenu = on => {
      body.classList.toggle('menu-open', on);
      drawer.setAttribute('aria-hidden', !on);
      openB.setAttribute('aria-expanded', on);
      if (on) document.getElementById('closeMenu').focus(); else openB.focus();
    };
    openB.onclick = () => setMenu(true);
    document.getElementById('closeMenu').onclick = () => setMenu(false);
    document.getElementById('scrim').onclick = () => setMenu(false);
    drawer.querySelectorAll('nav a').forEach(a => a.addEventListener('click', () => setMenu(false)));
    addEventListener('keydown', e => { if (e.key === 'Escape' && body.classList.contains('menu-open')) setMenu(false); });
  }

  // Cartão de um anel (usado na galeria e em "Outros modelos")
  S.cartao = m => `
    <a class="card" href="modelo.html#${m.id}">
      <span class="ph">${m.foto ? `<img src="fotos/modelos/${m.foto}" alt="Anel ${m.nome}" loading="lazy" width="800" height="800">`
        : `<span class="soon"><img src="img/andorinha.png" alt=""><em>Foto em breve</em></span>`}</span>
      <span class="nm">${m.nome}</span>
      <span class="lg">${m.legenda}</span>
      <span class="more">Ver mais ›</span>
    </a>`;

  // Galeria que desliza para o lado, com barrinha de progresso e setas
  S.galeria = (lista, el) => {
    const track = el.querySelector('.track');
    track.innerHTML = lista.map(S.cartao).join('');
    const bar = el.querySelector('.prog i');
    // Setinhas nas laterais dos anéis (aparecem no celular, para mostrar que dá para deslizar)
    if (!track.parentNode.classList.contains('twrap')) {
      const wrap = document.createElement('div');
      wrap.className = 'twrap';
      track.parentNode.insertBefore(wrap, track);
      wrap.append(track);
      wrap.insertAdjacentHTML('beforeend', '<button class="side sprev" aria-label="Modelos anteriores">‹</button><button class="side snext" aria-label="Próximos modelos">›</button>');
    }
    const sprev = el.querySelector('.sprev'), snext = el.querySelector('.snext');
    const prev = el.querySelector('.prev'), next = el.querySelector('.next');
    const upd = () => {
      const w = track.scrollWidth, v = track.clientWidth, x = track.scrollLeft;
      if (bar) { bar.style.width = Math.min(100, v / w * 100) + '%'; bar.style.left = (x / w * 100) + '%'; }
      if (prev) prev.disabled = x < 4;
      if (next) next.disabled = x + v > w - 4;
      sprev.classList.toggle('off', x < 4);
      snext.classList.toggle('off', x + v > w - 4);
    };
    const step = dir => track.scrollBy({ left: dir * track.clientWidth, behavior: 'smooth' });
    if (prev) prev.onclick = () => step(-1);
    if (next) next.onclick = () => step(1);
    sprev.onclick = () => step(-1);
    snext.onclick = () => step(1);
    track.addEventListener('scroll', upd, { passive: true });
    new ResizeObserver(upd).observe(track);
    upd();
  };

  // Fala o nome do anel em alemão, com a voz do próprio aparelho
  S.fala = palavra => {
    if (!('speechSynthesis' in window)) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(palavra);
    u.lang = 'de-DE';
    u.rate = 0.85;
    const voz = speechSynthesis.getVoices().find(v => v.lang && v.lang.toLowerCase().startsWith('de'));
    if (voz) u.voice = voz;
    speechSynthesis.speak(u);
  };
  if ('speechSynthesis' in window) speechSynthesis.getVoices();

  // Sem palavra sozinha na última linha: junta as duas últimas palavras de cada parágrafo e título
  S.viuvas = root => root.querySelectorAll('p,h1,h2,h3,li,figcaption,.lg').forEach(el => {
    if (el.dataset.nv) return;
    el.dataset.nv = 1;
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    let last = null, n;
    while ((n = w.nextNode())) if (n.nodeValue.trim()) last = n;
    if (last) last.nodeValue = last.nodeValue.replace(/ ([^\s]+\s*)$/, '\u00A0$1');
  });
  S.viuvas(document.body);
  let fila = 0;
  new MutationObserver(() => { cancelAnimationFrame(fila); fila = requestAnimationFrame(() => S.viuvas(document.body)); })
    .observe(document.body, { childList: true, subtree: true });
}

/* ===== Rodada 01/12: cupom de boas-vindas e aviso de cookies ===== */
{
  const S = window.SITE;

  // Cupom de boas-vindas: um código único, criado na hora, que mostra de onde a pessoa veio (ex: BV-SECHS-7K3Q).
  // Não fica guardado em lugar nenhum: quem confere se vale é o atendimento, na conversa do WhatsApp.
  S.cupom = tag => {
    const letras = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    const n = new Uint32Array(4);
    (window.crypto || window.msCrypto).getRandomValues(n);
    return 'BV-' + tag + '-' + Array.from(n, x => letras[x % letras.length]).join('');
  };
  S.regraCupom = '10% no pagamento à vista da primeira joia';

  // Aviso de cookies. A escolha fica guardada no navegador da pessoa.
  // Hoje o site não usa cookies de medição. Quando entrarem o Pixel da Meta ou o Google Analytics,
  // eles só podem ser ligados se SITE.cookies() === 'aceito' (ou depois do evento 'sv-cookies').
  const CH = 'sv-cookies';
  S.cookies = () => { try { return localStorage.getItem(CH); } catch (e) { return null; } };
  const escolher = v => {
    try { localStorage.setItem(CH, v); } catch (e) {}
    document.body.classList.remove('cookie-aberto');
    const el = document.querySelector('.cookies');
    if (el) el.remove();
    dispatchEvent(new CustomEvent('sv-cookies', { detail: v }));
  };
  if (!S.cookies()) {
    const pasta = location.pathname.includes('/projeto/') ? '../' : '';
    const el = document.createElement('div');
    el.className = 'cookies';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-label', 'Aviso de cookies');
    el.innerHTML = `<div class="in">
      <p>Usamos cookies para melhorar a sua experiência e entender como o site é usado. Você pode aceitar ou recusar. Saiba mais na nossa <a href="${pasta}privacidade.html">Política de privacidade</a>.</p>
      <div class="bts"><button type="button" class="btn sm line" data-c="recusado">Recusar</button><button type="button" class="btn sm" data-c="aceito">Aceitar</button></div></div>`;
    el.addEventListener('click', e => { const b = e.target.closest('[data-c]'); if (b) escolher(b.dataset.c); });
    document.body.append(el);
    document.body.classList.add('cookie-aberto');
  }
}
