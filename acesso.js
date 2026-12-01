/* Login das ferramentas internas (Entrar com Google).
   Coloque <script src="acesso.js"></script> no <head> de cada página que usa o banco, logo depois do tema.js.
   A página fica escondida e nada do banco é carregado até a conta ser confirmada.
   Para liberar outra pessoa, acrescente o e-mail dela na lista abaixo (e também nas regras do Firestore). */
(function () {
  'use strict';

  var EMAILS_LIBERADOS = [
    'lohanazanetti@gmail.com',
    'tiago2spielvogel@gmail.com'
  ];

  var raiz = document.documentElement;
  raiz.classList.add('sv-trancado');

  var estilo = document.createElement('style');
  estilo.textContent =
    'html.sv-trancado body > *:not(.sv-acesso){display:none !important}' +
    '.sv-acesso{position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;padding:24px;background:var(--bg,#131615);font-family:var(--font-body,system-ui,sans-serif);color:var(--text,#e8ebe8)}' +
    '.sv-acesso.oculto{display:none}' +
    '.sv-acesso-caixa{width:100%;max-width:360px;text-align:center}' +
    '.sv-acesso-logo{height:38px;display:block;margin:0 auto;filter:var(--logo-filter,none)}' +
    '.sv-acesso-rotulo{font-size:11px;letter-spacing:2px;color:var(--gold,#d8a76a);margin-top:10px}' +
    '.sv-acesso-linha{width:40px;height:1px;background:var(--border,#2c322f);margin:24px auto}' +
    '.sv-acesso-titulo{font-family:var(--font-display,Georgia,serif);font-size:26px;margin:0 0 10px}' +
    '.sv-acesso-texto{font-size:14px;line-height:1.6;color:var(--text-secondary,#a2a9a5);margin:0 0 24px}' +
    '.sv-acesso-texto b{color:var(--text,#e8ebe8);font-weight:500;word-break:break-all}' +
    '.sv-acesso-google{display:inline-flex;align-items:center;gap:10px;background:#fff;color:#1e2321;border:1px solid #d9d7d1;border-radius:8px;padding:12px 22px;font:500 15px var(--font-body,system-ui,sans-serif);cursor:pointer}' +
    '.sv-acesso-google svg{width:18px;height:18px}' +
    '.sv-acesso-outra{background:transparent;border:1px solid var(--gold,#d8a76a);color:var(--gold,#d8a76a);border-radius:8px;padding:10px 20px;font:15px var(--font-body,system-ui,sans-serif);cursor:pointer}' +
    '.sv-acesso-cadeado{width:52px;height:52px;border-radius:50%;border:1px solid var(--danger,#e0786b);color:var(--danger,#e0786b);display:flex;align-items:center;justify-content:center;margin:0 auto 18px}' +
    '.sv-acesso-nota{font-size:12px;color:var(--text-muted,#7d8580);margin:20px 0 0}' +
    '.sv-acesso-erro{font-size:13px;color:var(--danger,#e0786b);margin:16px 0 0;min-height:1em}' +
    '.sv-conta{display:flex;align-items:center;gap:8px;margin-left:12px}' +
    '.sv-conta-inicial{width:28px;height:28px;border-radius:50%;background:var(--bg-elevated-2,#232825);color:var(--gold,#d8a76a);font-size:12px;display:flex;align-items:center;justify-content:center;text-transform:uppercase}' +
    '.sv-conta-sair{background:transparent;border:1px solid var(--border,#2c322f);color:var(--text-secondary,#a2a9a5);border-radius:8px;padding:5px 12px;font:12px var(--font-body,system-ui,sans-serif);cursor:pointer}' +
    '.sv-conta-sair:hover{color:var(--text,#e8ebe8)}';
  (document.head || raiz).appendChild(estilo);

  var LOGO_GOOGLE =
    '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.5l6.7-6.7C35.6 2.4 30.2 0 24 0 14.6 0 6.6 5.4 2.6 13.2l7.8 6.1C12.3 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.5 5.8c4.4-4 6.8-10 6.8-17.2z"/><path fill="#FBBC05" d="M10.4 28.7c-.5-1.4-.8-3-.8-4.7s.3-3.2.8-4.7l-7.8-6.1C.9 16.6 0 20.2 0 24s.9 7.4 2.6 10.8l7.8-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.5-5.8c-2.1 1.4-4.8 2.3-8.4 2.3-6.3 0-11.7-4.1-13.6-9.8l-7.8 6.1C6.6 42.6 14.6 48 24 48z"/></svg>';
  var CADEADO =
    '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';

  var fila = [];
  var liberou = false;
  var tela = null;
  var ultimoNegado = null;

  function autorizado(usuario) {
    if (!usuario || !usuario.email || !usuario.emailVerified) return false;
    return EMAILS_LIBERADOS.indexOf(usuario.email.toLowerCase()) !== -1;
  }

  function cabecalho() {
    return '<img class="sv-acesso-logo" src="logo.png" alt="Spielvogel Joias">' +
      '<div class="sv-acesso-rotulo">ÁREA INTERNA</div><div class="sv-acesso-linha"></div>';
  }

  function mostrarEntrada(erro) {
    tela.classList.remove('oculto');
    tela.innerHTML = '<div class="sv-acesso-caixa">' + cabecalho() +
      '<p class="sv-acesso-texto">Entre com a conta Google autorizada para ver encomendas, leads e a tabela de preços.</p>' +
      '<button type="button" class="sv-acesso-google">' + LOGO_GOOGLE + 'Entrar com Google</button>' +
      '<p class="sv-acesso-erro">' + (erro || '') + '</p>' +
      '<p class="sv-acesso-nota">Acesso restrito ao atelier</p></div>';
    tela.querySelector('.sv-acesso-google').addEventListener('click', entrar);
  }

  function mostrarNegado(email) {
    tela.classList.remove('oculto');
    var seguro = String(email || 'Esta conta').replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
    tela.innerHTML = '<div class="sv-acesso-caixa">' +
      '<div class="sv-acesso-cadeado">' + CADEADO + '</div>' +
      '<h1 class="sv-acesso-titulo">Acesso não autorizado</h1>' +
      '<p class="sv-acesso-texto">A conta <b>' + seguro + '</b> não tem permissão para abrir as ferramentas do atelier. Nenhum dado foi carregado.</p>' +
      '<button type="button" class="sv-acesso-outra">Entrar com outra conta</button></div>';
    tela.querySelector('.sv-acesso-outra').addEventListener('click', entrar);
  }

  function entrar() {
    ultimoNegado = null;
    var provedor = new firebase.auth.GoogleAuthProvider();
    provedor.setCustomParameters({ prompt: 'select_account' });
    firebase.auth().signInWithPopup(provedor).catch(function (e) {
      if (e && (e.code === 'auth/popup-closed-by-user' || e.code === 'auth/cancelled-popup-request')) return;
      var msg = 'Não consegui entrar. Tente de novo.';
      if (e && e.code === 'auth/popup-blocked') msg = 'O navegador bloqueou a janela do Google. Permita janelas para este site e toque de novo.';
      if (e && e.code === 'auth/unauthorized-domain') msg = 'Este endereço não está em Domínios autorizados no Firebase.';
      if (e && e.code === 'auth/network-request-failed') msg = 'Sem internet. Confira a conexão e tente de novo.';
      console.error('Login:', e);
      mostrarEntrada(msg);
    });
  }

  function sair() {
    firebase.auth().signOut().then(function () { location.reload(); });
  }

  function montarConta(usuario) {
    if (document.querySelector('.sv-conta')) return;
    var nav = document.querySelector('.sv-nav');
    var caixa = document.createElement('div');
    caixa.className = 'sv-conta';
    var nome = usuario.displayName || usuario.email || '';
    caixa.innerHTML = '<span class="sv-conta-inicial" title=""></span>' +
      '<button type="button" class="sv-conta-sair">Sair</button>';
    caixa.querySelector('.sv-conta-inicial').textContent = nome.charAt(0);
    caixa.querySelector('.sv-conta-inicial').title = usuario.email || '';
    caixa.querySelector('.sv-conta-sair').addEventListener('click', sair);
    if (nav) nav.appendChild(caixa);
    else { caixa.style.cssText = 'position:fixed;top:12px;right:12px;z-index:50'; document.body.appendChild(caixa); }
  }

  function liberar(usuario) {
    tela.classList.add('oculto');
    raiz.classList.remove('sv-trancado');
    montarConta(usuario);
    if (liberou) return;
    liberou = true;
    var tarefas = fila; fila = [];
    tarefas.forEach(function (fn) { try { fn(); } catch (e) { console.error(e); } });
  }

  function iniciar() {
    tela = document.createElement('div');
    tela.className = 'sv-acesso oculto';
    tela.setAttribute('role', 'dialog');
    document.body.appendChild(tela);

    // Modo demonstração do painel (?demo): não usa o banco, então não pede login.
    if (!window.firebase || !firebase.apps || firebase.apps.length === 0) {
      if (window.firebase && firebase.apps) { liberou = true; raiz.classList.remove('sv-trancado'); fila.forEach(function (fn) { fn(); }); fila = []; return; }
      mostrarEntrada('Não consegui carregar o login. Confira a internet e recarregue a página.');
      return;
    }
    if (!firebase.auth) {
      mostrarEntrada('Falta a linha do firebase-auth nesta página.');
      return;
    }

    firebase.auth().onAuthStateChanged(function (usuario) {
      if (!usuario) {
        if (liberou) { location.reload(); return; }
        if (ultimoNegado) { mostrarNegado(ultimoNegado); return; }
        mostrarEntrada();
        return;
      }
      if (autorizado(usuario)) { liberar(usuario); return; }
      ultimoNegado = usuario.email || 'Esta conta';
      mostrarNegado(ultimoNegado);
      firebase.auth().signOut();
    });
  }

  window.svAcesso = {
    // Guarda o que deve rodar só depois do login (carregar encomendas, leads etc.).
    liberado: function (fn) { if (liberou) fn(); else fila.push(fn); }
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
