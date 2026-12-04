/* Modo claro, sempre. O modo noite saiu do painel em 03/12/2026, para tudo seguir o site do atelier.
   Este arquivo continua existindo só para as páginas que já o carregam não darem erro. */
(function () {
  'use strict';
  document.documentElement.setAttribute('data-theme', 'light');
  try { localStorage.removeItem('sv-tema'); } catch (e) { /* sem armazenamento: nada a limpar */ }
})();
