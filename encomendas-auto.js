/* Encomenda automática: quando o pagamento de um lead é confirmado (no CRM ou no simulador),
   o cartão da encomenda entra sozinho no painel de encomendas, já em "A fazer".
   Usado pelo leads.html e pelo simulador.html. Precisa do Firebase já iniciado na página.
   O cartão chega com o selo "Conferir dados", que só aparece para a Lohana no painel. */
(function () {
  'use strict';

  var APROV = 'Em Aprovação', AFAZER = 'A Fazer';

  function pad(n) { return String(n).padStart(2, '0'); }
  function iso(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function hoje() { return iso(new Date()); }
  function maisDias(s, n) { var p = s.split('-').map(Number); var d = new Date(p[0], p[1] - 1, p[2]); d.setDate(d.getDate() + n); return iso(d); }
  function br(s) { if (!s) return ''; var p = String(s).slice(0, 10).split('-'); return p[2] + '/' + p[1] + '/' + p[0]; }
  function sem(s) { return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\s+/g, ' ').trim(); }
  function reais(v) { return 'R$ ' + Number(v).toLocaleString('pt-BR', { minimumFractionDigits: 0, maximumFractionDigits: 2 }); }
  function reais2(v) { return 'R$ ' + Number(v).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  function cap(s) { s = String(s || ''); return s.charAt(0).toUpperCase() + s.slice(1); }
  function nomeAnel(m) { m = String(m || '').trim(); if (!m) return ''; return /^(anel|alian|projeto)/i.test(m) ? m : 'Anel ' + m; }
  function telefoneBonito(t) {
    var d = String(t || '').replace(/\D/g, '');
    if (d.length > 11 && d.indexOf('55') === 0) d = d.slice(2);
    if (d.length === 11) return '(' + d.slice(0, 2) + ') ' + d.slice(2, 7) + '-' + d.slice(7);
    if (d.length === 10) return '(' + d.slice(0, 2) + ') ' + d.slice(2, 6) + '-' + d.slice(6);
    return t || '';
  }
  function linkWhats(t) {
    var d = String(t || '').replace(/\D/g, '');
    if (!d) return '';
    if (d.length <= 11) d = '55' + d;
    return 'https://wa.me/' + d;
  }
  /* mesmo cliente: primeiro nome igual e, se os dois tiverem sobrenome, último nome igual */
  function mesmoNome(a, b) {
    var x = sem(a).split(' '), y = sem(b).split(' ');
    if (!x[0] || x[0] !== y[0]) return false;
    if (x.length > 1 && y.length > 1) return x[x.length - 1] === y[y.length - 1];
    return true;
  }

  /* monta os dados do cartão a partir do lead e da última proposta dele */
  function montar(lead, prop, origem) {
    var modelos = (prop && prop.modelos) || [];
    var um = modelos.length === 1 ? modelos[0] : null;
    var umaOpcao = um && (um.opcoes || []).length === 1 ? um.opcoes[0] : null;
    var estado = null;
    try { estado = prop && prop.estado ? JSON.parse(prop.estado) : null; } catch (e) { estado = null; }

    var model = nomeAnel(lead.modelo) || (um ? nomeAnel(um.modelo) : '');
    var ouro = '';
    if (um && um.tom) ouro = cap(um.tom) + (um.quilate ? ' ' + String(um.quilate).toLowerCase() : '');
    else if (lead.tom) ouro = cap(String(lead.tom).replace(/^ouro\s+/i, ''));
    var pedra = umaOpcao ? [umaOpcao.pedra, umaOpcao.desc].filter(Boolean).join(', ') : (lead.pedra || '');

    var notas = ['Criada automaticamente quando o pagamento foi confirmado (' + br(lead.pagamentoEm || hoje()) + ', pelo ' + (origem === 'simulador' ? 'simulador' : 'CRM') + ').'];
    if (pedra) notas.push('Pedra: ' + pedra);
    if (prop && modelos.length) {
      var linhas = modelos.map(function (m) {
        var ops = (m.opcoes || []).map(function (o) { return [o.pedra, o.desc].filter(Boolean).join(', ') + (o.valor ? ' ' + reais(o.valor) : ''); });
        return nomeAnel(m.modelo) + (m.tom ? ', ouro ' + m.tom + (m.quilate ? ' ' + m.quilate : '') : '') + (ops.length ? ': ' + ops.join(' | ') : '');
      });
      notas.push('Proposta de ' + br(prop.data) + ': ' + linhas.join(' / '));
      if (!umaOpcao) notas.push('A proposta tinha mais de uma opção: confira qual o cliente escolheu.');
    }
    if (lead.telefone) notas.push('WhatsApp: ' + telefoneBonito(lead.telefone));

    /* foto: a da proposta (enviada por você ou a foto do modelo) */
    var files = [];
    var foto = '';
    if (um) {
      var em = estado && estado.modelos && estado.modelos[0];
      if (em && String(em.foto || '').indexOf('data:') === 0) foto = em.foto;
      else if (um.foto) foto = um.foto;
    }
    if (foto) files.push({ name: 'foto-da-proposta.jpg', type: 'image', data: foto });

    /* termo já gerado: valor do termo, joia e endereço (sem CPF, que nunca é salvo) */
    var tr = lead.termoResumo || null;
    if (tr && tr.pagamento) notas.push('Pagamento (termo): ' + tr.pagamento.replace(/\n/g, ' / '));
    var personalizado = lead.atendimento === 'tiago' || lead.atendimento === 'transferido';
    return {
      client: lead.nome || 'Sem nome',
      model: model,
      tipo: personalizado ? 'personalizado' : 'catalogo',
      ouro: (tr && tr.metal) ? cap(String(tr.metal).replace(/^ouro\s+/i, '')) : ouro,
      investment: tr && tr.total ? reais2(tr.total) : '',
      dataVenda: lead.vendaFechadaEm || lead.pagamentoEm || hoje(),
      linkConversa: linkWhats(lead.telefone),
      notes: notas.join('\n'),
      files: files,
      dueDate: lead.dataEnvio || '',
      leadId: lead.id,
      telefone: lead.telefone || '',
      conferirDados: true,
      criadaAuto: { d: hoje(), por: origem || 'crm' },
      destinatario: lead.dadosCliente || null
    };
  }

  /* cria (ou liga) a encomenda do lead. Resolve com { situacao: 'criada' | 'ligada' | 'existia' | 'sem_lead', id } */
  function criarDoLead(leadId, origem) {
    if (!leadId || !window.firebase || !firebase.firestore) return Promise.resolve({ situacao: 'sem_lead' });
    var db = firebase.firestore();
    var FV = firebase.firestore.FieldValue;
    var refLead = db.collection('leads_crm').doc(leadId);
    var col = db.collection('encomendas');
    var lead;
    var marcarLead = function (id, situacao) {
      return refLead.set({ encomendaId: id, encomendaEm: (lead && lead.encomendaEm) || hoje() }, { merge: true }).then(function () { return { situacao: situacao, id: id }; });
    };
    return refLead.get().then(function (doc) {
      if (!doc.exists) return { situacao: 'sem_lead' };
      lead = doc.data(); lead.id = leadId;
      return col.where('leadId', '==', leadId).get().then(function (snap) {
        if (!snap.empty) return marcarLead(snap.docs[0].id, 'existia');
        return db.collection('propostas_historico').where('leadId', '==', leadId).get().then(function (ps) {
          var props = ps.docs.map(function (d) { return d.data(); }).sort(function (a, b) { return String(b.criadoEmISO || '').localeCompare(String(a.criadoEmISO || '')); });
          var dados = montar(lead, props[0] || null, origem);
          var t = hoje();
          var due = dados.dueDate || maisDias(t, 30);
          /* já existe um cartão desse cliente em Aprovação (feito à mão)? usa ele em vez de criar outro */
          return col.where('status', '==', APROV).get().then(function (aps) {
            var achado = aps.docs.find(function (d) { var c = d.data(); return !c.leadId && mesmoNome(c.client, lead.nome); });
            if (achado) {
              var c = achado.data();
              var p = { leadId: leadId, telefone: dados.telefone, conferirDados: true, criadaAuto: dados.criadaAuto, status: AFAZER,
                movimentos: (c.movimentos || []).concat([{ d: t, de: APROV, para: AFAZER }]), updatedAt: FV.serverTimestamp() };
              if (!(c.inicio && c.inicio.d)) p.inicio = { d: t };
              if (!c.dueDate) p.dueDate = due;
              ['model', 'ouro', 'linkConversa', 'dataVenda', 'investment', 'destinatario'].forEach(function (k) { if (!c[k] && dados[k]) p[k] = dados[k]; });
              if (!(c.files && c.files.length) && !(c.photos && c.photos.length) && !c.photoUrl && dados.files.length) p.files = dados.files;
              p.notes = (c.notes ? c.notes + '\n\n' : '') + dados.notes.replace('Criada automaticamente', 'Ligada ao CRM automaticamente');
              return col.doc(achado.id).update(p).then(function () { return marcarLead(achado.id, 'ligada'); });
            }
            var novo = JSON.parse(JSON.stringify(dados));
            novo.dueDate = due;
            novo.status = AFAZER;
            novo.movimentos = [{ d: t, de: APROV, para: AFAZER }];
            novo.inicio = { d: t };
            novo.materiais = [];
            novo.projeto3d = novo.tipo === 'personalizado' ? { feito: false } : { feito: true, catalogo: true };
            novo.createdAt = FV.serverTimestamp();
            novo.updatedAt = FV.serverTimestamp();
            return col.add(novo).then(function (r) { return marcarLead(r.id, 'criada'); });
          });
        });
      });
    });
  }

  function aviso(r) {
    if (!r) return '';
    if (r.situacao === 'criada') return 'A encomenda entrou no painel, em A fazer.';
    if (r.situacao === 'ligada') return 'O cartão que já estava em Aprovação no painel foi para A fazer.';
    if (r.situacao === 'existia') return 'Este lead já tinha encomenda no painel.';
    return '';
  }

  window.svEncomenda = { criarDoLead: criarDoLead, aviso: aviso, montar: montar };
})();
