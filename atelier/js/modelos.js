/* MODELOS DO ATELIER
   Cada anel tem: id (vira o endereço da página), nome, pron (pronúncia), quer (o que o nome quer dizer),
   o tipo, a legenda curta (aparece no cartão), a história, a foto e as pedras da versão original.
   original: para cada pedra, [descrição da versão original, certificado que acompanha ('' se não acompanha)].
   As pedras aparecem sempre na ordem: diamante natural, lab grown, moissanite.
   ouro: tonalidade da versão original. dez: true se o modelo também é feito em ouro 10K.
   Para colocar uma foto, salve o arquivo em fotos/modelos/ e escreva o nome dele em foto (ex: foto: 'sechs.jpg').
   Enquanto foto estiver vazia, aparece a andorinha no lugar.
   Quando o modelo tem foto nas duas cores, escreva em cores (ex: cores: { amarelo: 'sechs-amarelo.jpg', branco: 'sechs-branco.jpg' }):
   aparecem os botões de ouro amarelo e ouro branco embaixo da foto. */
window.MODELOS = [
  { id: 'sechs', nome: 'Sechs', pron: 'zéks', quer: 'seis', tipo: 'Modelo do atelier', foto: 'sechs.jpg', cores: { amarelo: 'sechs-amarelo.jpg', branco: 'sechs-branco.jpg' },
    legenda: 'Ouro 18K branco, pedra central em lapidação brilhante e seis acessórias.',
    historia: 'São seis pedras acessórias, três de cada lado da pedra central. É a joia mais emblemática do atelier.',
    ouro: '18K branco', dez: false,
    versao10: 'Gostei muito do anel Sechs e gostaria de conhecer a versão Sechs 2, para uma cotação em ouro 10K.',
    original: {
      natural: ['Central de 50 pontos e seis acessórias de 1,5 ponto, em lapidação brilhante.', 'GIA'],
      lab: ['Central de 50 pontos e seis acessórias de 1,5 ponto, em lapidação brilhante.', ''],
      moissanite: ['Central de 4,5 mm e seis acessórias de 1,5 mm, em lapidação brilhante.', 'GRA'] } },

  { id: 'laub', nome: 'Laub', pron: 'láup', quer: 'folhagem', tipo: 'Modelo do atelier', foto: 'laub.jpg', cores: { amarelo: 'laub-amarelo.jpg', branco: 'laub-branco.jpg' },
    legenda: 'Ouro 18K amarelo, pedra central oval e pedras ao longo do aro.',
    historia: 'A pedra oval lembra uma folha, e as pedrinhas ao longo do aro formam o galho que abraça o dedo.',
    ouro: '18K amarelo', dez: true, nota: 'A quantidade de acessórias varia com o tamanho do aro.',
    original: {
      natural: ['Central oval de 50 pontos e cerca de 18 acessórias de 1 ponto, em lapidação brilhante.', 'GIA'],
      lab: ['Central oval de 50 pontos e cerca de 18 acessórias de 1 ponto, em lapidação brilhante.', ''],
      moissanite: ['Central oval de 4 x 6 mm e cerca de 18 acessórias de 1,5 mm, em lapidação brilhante.', 'GRA'] } },

  { id: 'ziel', nome: 'Ziel', pron: 'tsíl', quer: 'alvo, destino', tipo: 'Modelo do atelier', foto: 'ziel.jpg', cores: { amarelo: 'ziel-amarelo.jpg', branco: 'ziel-branco.jpg' },
    legenda: 'Ouro 18K amarelo, pedra central oval e marquises (navetes) nas laterais.',
    historia: 'As marquises (navetes) de cada lado apontam para a pedra central, como setas que encontram o seu alvo.',
    ouro: '18K amarelo', dez: true,
    original: {
      natural: ['Central oval de 30 pontos e quatro marquises (navetes) de cerca de 2,5 pontos.', 'GIA'],
      moissanite: ['Central oval de 3 x 5 mm e quatro marquises (navetes) de 1,5 x 3 mm.', 'GRA'] } },

  { id: 'vier', nome: 'Vier', pron: 'fír', quer: 'quatro', tipo: 'Modelo do atelier', foto: 'vier.jpg', cores: { amarelo: 'vier-amarelo.jpg', branco: 'vier-branco.jpg' },
    legenda: 'Ouro 18K amarelo, pedra central em lapidação brilhante e quatro acessórias.',
    historia: 'São quatro pedras acessórias que acompanham a curva do aro, duas de cada lado da pedra central.',
    ouro: '18K amarelo', dez: false,
    original: {
      natural: ['Central de 40 pontos e quatro acessórias, duas de 1,5 ponto e duas de 1 ponto, em lapidação brilhante.', 'GIA'],
      moissanite: ['Central de 4,5 mm e quatro acessórias, duas de 1,5 mm e duas de 1 mm, em lapidação brilhante.', 'GRA'] } },

  { id: 'glanz', nome: 'Glanz', pron: 'glânts', quer: 'brilho', tipo: 'Modelo do atelier', foto: 'glanz.jpg', cores: { amarelo: 'glanz-amarelo.jpg', branco: 'glanz-branco.jpg' },
    legenda: 'Ouro 18K amarelo, pedra central oval com marquises (navetes) e brilhantes.',
    historia: 'Marquises (navetes) e pedras em lapidação brilhante cercam a pedra central e multiplicam a luz em volta dela.',
    ouro: '18K amarelo', dez: true,
    original: {
      natural: ['Central oval de 30 pontos, duas marquises (navetes) de cerca de 2,5 pontos e quatro brilhantes de cerca de 1,5 ponto.', 'GIA'],
      moissanite: ['Central oval de 4 x 6 mm, duas marquises (navetes) de 2 x 4 mm e quatro brilhantes de 1,5 mm.', 'GRA'] } },

  { id: 'flugel', nome: 'Flügel', pron: 'flǘguel', quer: 'asas', tipo: 'Modelo do atelier', foto: 'flugel.jpg', cores: { amarelo: 'flugel-amarelo.jpg', branco: 'flugel-branco.jpg' },
    legenda: 'Ouro 18K amarelo, pedra central oval e duas gotas nas laterais.',
    historia: 'As duas gotas nas laterais se abrem como as asas de uma andorinha, o símbolo do atelier.',
    ouro: '18K amarelo', dez: false,
    original: {
      natural: ['Central oval de 80 pontos e duas gotas de 25 pontos.', 'GIA'],
      lab: ['Central oval de 80 pontos e duas gotas de 25 pontos.', ''],
      moissanite: ['Central oval de 5 x 7 mm e duas gotas de 3 x 5 mm.', 'GRA'] } },

  { id: 'flamme', nome: 'Flamme', pron: 'flâme', quer: 'chama', tipo: 'Modelo do atelier', foto: 'flamme.jpg', cores: { amarelo: 'flamme-amarelo.jpg', branco: 'flamme-branco.jpg' },
    legenda: 'Solitário em ouro 18K amarelo com pedra marquise (navete).',
    historia: 'A pedra em lapidação marquise (navete) tem o desenho de uma chama, sozinha sobre um aro fino.',
    ouro: '18K amarelo', dez: true,
    original: {
      natural: ['Pedra de 1 quilate, em lapidação marquise (navete).', 'GIA'],
      lab: ['Pedra de 1 quilate, em lapidação marquise (navete).', 'IGI'],
      moissanite: ['Pedra de 5 x 10 mm, em lapidação marquise (navete).', 'GRA'] } },

  { id: 'einzig', nome: 'Einzig', pron: 'áintsich', quer: 'única', tipo: 'Modelo do atelier', foto: 'einzig.jpg', cores: { amarelo: 'einzig-amarelo.jpg', branco: 'einzig-branco.jpg' },
    legenda: 'Solitário em ouro 18K amarelo com pedra oval.',
    historia: 'Um solitário com uma só pedra oval, para uma pessoa única.',
    ouro: '18K amarelo', dez: true,
    original: {
      natural: ['Pedra oval de 80 pontos.', 'GIA'],
      lab: ['Pedra oval de 1 quilate.', 'IGI'],
      moissanite: ['Pedra oval de 5 x 7 mm.', 'GRA'] } },

  { id: 'meer', nome: 'Meer', pron: 'mêr', quer: 'mar', tipo: 'Projeto exclusivo', foto: 'meer.jpg',
    legenda: 'Ouro 18K amarelo, safira azul e diamantes ao redor.',
    historia: 'A safira azul foi escolhida por um casal que se conheceu na praia e ficou noivo na centésima décima praia que visitou junto. Os diamantes em volta lembram a espuma das ondas.',
    ouro: '18K amarelo', dez: false,
    originalTexto: 'Ouro 18K amarelo, safira oval de 4 x 6 mm e cerca de 16 diamantes de 1 ponto, em lapidação brilhante.',
    homenagem: { foto: 'meer.jpg', pos: '50% 62%', legenda: 'O Meer, com o mar ao fundo.' },
    especial: true },

  { id: 'drei-steine', nome: 'Drei Steine', pron: 'drái xtáine', quer: 'três pedras', tipo: 'Modelo do atelier', foto: 'drei-steine.jpg', cores: { amarelo: 'drei-steine-amarelo.jpg', branco: 'drei-steine-branco.jpg' },
    legenda: 'Ouro 18K amarelo, pedra central com uma pedra de cada lado.',
    historia: 'A pedra central ganha a companhia de uma pedra de cada lado, todas em lapidação brilhante.',
    ouro: '18K amarelo', dez: true,
    original: {
      natural: ['Central de 15 pontos e duas laterais de 6 pontos, em lapidação brilhante.', ''],
      moissanite: ['Central de 3,5 mm e duas laterais de 2 mm, em lapidação brilhante.', 'GRA'] } },

  { id: 'wellen', nome: 'Wellen', pron: 'vélen', quer: 'ondas', tipo: 'Modelo do atelier', foto: 'wellen.jpg', cores: { amarelo: 'wellen-amarelo.jpg', branco: 'wellen-branco.jpg' },
    legenda: 'Ouro 18K amarelo em duas ondas que abraçam a pedra central.',
    historia: 'Duas ondas de ouro abraçam a pedra no meio, uma vindo de cima e outra de baixo.',
    ouro: '18K amarelo', dez: true,
    original: {
      natural: ['Central de 10 pontos, em lapidação brilhante.', ''],
      moissanite: ['Central de 3 mm, em lapidação brilhante.', 'GRA'] } },

  { id: 'klassiker', nome: 'Klassiker', pron: 'klássiker', quer: 'clássico', tipo: 'Modelo do atelier', foto: 'klassiker.jpg', cores: { amarelo: 'klassiker-amarelo.jpg', branco: 'klassiker-branco.jpg' },
    legenda: 'Solitário clássico em ouro 18K amarelo, aro liso e pedra em lapidação brilhante.',
    historia: 'Um solitário de aro liso, em que a pedra em lapidação brilhante é a protagonista.',
    ouro: '18K amarelo', dez: true,
    original: {
      natural: ['Pedra de 20 pontos, em lapidação brilhante.', ''],
      moissanite: ['Pedra de 4 mm, em lapidação brilhante.', 'GRA'] } },

  { id: 'lidi', nome: 'Lidi', quer: '', homenagemDe: 'à esposa do Tiago', tipo: 'Homenagem', foto: 'lidi.jpg', cores: { amarelo: 'lidi-amarelo.jpg', branco: 'lidi-branco.jpg' },
    legenda: 'Ouro 18K amarelo, o anel que leva o nome da esposa do Tiago.',
    historia: 'O Lidi leva o nome da esposa do Tiago. É uma homenagem a ela, com o mesmo cuidado que ele quer ver em cada pedido de noivado.',
    ouro: '18K amarelo', dez: true,
    homenagem: { foto: 'lidi.jpg', pos: '50% 28%', legenda: 'A Lidi, esposa do Tiago.' },
    original: {
      natural: ['Central de 10 pontos, em lapidação brilhante.', ''],
      moissanite: ['Central de 3 mm, em lapidação brilhante.', 'GRA'] } },

  { id: 'luana', nome: 'Luana', quer: '', homenagemDe: 'à noiva para quem foi criado', tipo: 'Homenagem', foto: 'luana.jpg',
    legenda: 'Ouro 18K amarelo, criado do zero para uma noiva e batizado com o nome dela.',
    historia: 'O Luana nasceu como um projeto exclusivo, criado do zero para um cliente que ia pedir a noiva em casamento. Depois de uma reunião de direção criativa, o Tiago deu forma às ideias dele, e o cliente pediu que o anel levasse o nome da noiva.',
    ouro: '18K amarelo', dez: true,
    homenagem: { foto: 'luana.jpg', pos: '50% 55%', legenda: 'O dia do pedido.' },
    original: {
      natural: ['Pedra de 20 pontos, em lapidação brilhante.', ''],
      moissanite: ['Pedra de 4 mm, em lapidação brilhante.', 'GRA'] } }
];

window.ORDEM_PEDRAS = ['natural', 'lab', 'moissanite'];

window.PEDRAS = {
  natural: { nome: 'Diamante natural', curto: 'diamante natural',
    texto: 'Formado pela natureza ao longo de bilhões de anos, é o material natural mais duro que existe e a escolha mais tradicional para um anel de noivado.',
    cert: 'Certificado GIA acima de 30 pontos' },
  lab: { nome: 'Lab grown', curto: 'lab grown',
    texto: 'Diamante criado em laboratório, com a mesma composição e o mesmo brilho do diamante natural.',
    cert: 'Certificado IGI a partir de 1 quilate' },
  moissanite: { nome: 'Moissanite', curto: 'moissanite',
    texto: 'Criada em laboratório, tem um brilho intenso, com ainda mais reflexos coloridos que o diamante, e alta resistência para o dia a dia.',
    cert: 'Certificado GRA a partir de 3 mm' }
};

/* ordem de exibição: Laub, Sechs, Ziel (ouro amarelo, branco, amarelo), depois os demais */
(function(){var o=['laub','sechs','ziel'];window.MODELOS.sort(function(a,b){var i=o.indexOf(a.id),j=o.indexOf(b.id);return (i<0?99:i)-(j<0?99:j)||window.MODELOS.indexOf(a)-window.MODELOS.indexOf(b);});})();
