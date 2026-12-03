const sh4TrophyData = [
  ['p','Room 302','O Quarto 302','Earn every other trophy.','Obtenha todos os outros troféus.','keys-of-liberation',[],
    'Marque os outros 39 troféus conforme cumprir cada objetivo. A platina é liberada automaticamente pelo RetroProfiles.'],
  ['b','Don’t Go Out!!','Não Saia!!','Climb through Room 302’s bathroom hole for the first time.','Atravesse pela primeira vez o buraco do banheiro do Quarto 302.','steel-pipe',['STORY'],
    'Após a abertura, investigue o barulho no banheiro. Retire o Steel Pipe que bloqueia a passagem, entre no buraco e siga em direção à luz até chegar ao Subway World.'],
  ['b','Reunion','Reencontro','Find Eileen in the Hospital World.','Encontre Eileen no Hospital World.','hospital-room-key',['STORY'],
    'No segundo andar, procure a Hospital Room Key na boca da estátua de cobra. Use-a para sair da gaiola e abrir a porta trancada do quarto de Eileen. Examine-a para iniciar a escolta. Antes de descer, chame o elevador para liberar o poço no térreo.'],
  ['b','End of the Line','Fim da Linha','Complete the Subway World.','Conclua a Subway World.','temptation-placard',['STORY'],
    'Recolha a Lynch Street Line Coin no banheiro e use-a na catraca. Abra as portas dos vagões no painel, atravesse o trem e siga pela manutenção até as escadas rolantes. Tire a Temptation Placard da cabine e entre para encerrar a primeira visita.'],
  ['g','Escape','Fuga','See Escape by clearing at least 80% of Room 302’s hauntings and saving Eileen.','Veja Escape após exorcizar ao menos 80% das assombrações do 302 e salvar Eileen.','holy-candle',['ENDINGS'],
    'Na segunda metade, procure exorcizar todas as manifestações do 302 para ter margem. Na escolta, mantenha Eileen perto e retire inimigos do caminho. Na última passagem pelo prédio, pegue o Umbilical Cord no 105. Abra quatro espaços no inventário, use o cordão na criatura da arena e finque as oito lanças em duas levas. Derrote Walter antes que Eileen alcance a piscina.'],
  ['s','Mother','Mãe','See Mother by clearing less than 80% of the hauntings and saving Eileen.','Veja Mother com menos de 80% das assombrações exorcizadas e Eileen viva.','mother-drawing',['ENDINGS'],
    'Deixe a maioria das assombrações ativa nesta campanha. Proteja Eileen nas revisitas e derrote Walter antes que ela chegue à piscina. Esta segunda campanha com Eileen viva é uma boa oportunidade para levar o Nurse’s Uniform até os créditos.'],
  ['s','Eileen’s Death','A Morte de Eileen','See Eileen’s Death with at least 80% of the hauntings cleared.','Veja Eileen’s Death após exorcizar ao menos 80% das assombrações e perder Eileen.','eileens-bag',['ENDINGS'],
    'Repita a limpeza do 302 usada para Escape. Na arena final, aguarde a morte de Eileen antes de derrotar Walter. Confira o nome do final nos resultados e salve os dados de conclusão.'],
  ['s','21 Sacraments','21 Sacramentos','See 21 Sacraments with less than 80% of the hauntings cleared and Eileen dead.','Veja 21 Sacraments com menos de 80% das assombrações exorcizadas e Eileen morta.','crimson-tome',['ENDINGS'],
    'Deixe as manifestações do 302 sem tratamento nesta campanha. Na arena, espere Eileen morrer antes de derrotar Walter. O final funciona bem na primeira tentativa de 10 estrelas, pois você economiza as visitas para exorcismos.'],
  ['s','Joseph’s Archive','Arquivo de Joseph','Collect all 52 memos in one playthrough.','Colete os 52 memorandos numa mesma partida.','red-diary',['COLLECTABLE','MISSABLE'],
    'Use a rota de memorandos desde o começo e verifique o Scrapbook entre os mundos. No Apartment World, reúna os cinco papéis vermelhos e passe todos sob a porta do 302. Leia as cartas por dentro do quarto e confira Joseph’s Letter antes de descer para o final. A tela de resultados deve mostrar 52/52. As inscrições que só Eileen lê não contam para esse total.'],
  ['b','Chainsaw in the Woods','Serra na Floresta','Pick up the Chainsaw near Jasper’s car in A Brand-new Fear.','Pegue a Chainsaw perto do carro de Jasper no Forest World.','chainsaw',['UNLOCKABLE'],
    'Carregue os dados de conclusão e inicie A Brand-new Fear no modo padrão. Na primeira visita ao Forest World, vá pelo caminho nordeste até o carro ligado de Jasper. A Chainsaw está fincada perto de um toco.'],
  ['s','On Call','De Plantão','Unlock Eileen’s nurse uniform.','Desbloqueie o uniforme de enfermeira da Eileen.','nurses-uniform',['UNLOCKABLE','MISSABLE'],
    'Depois de zerar com Eileen viva, carregue o arquivo de conclusão. No segmento Outside Room 302 da campanha seguinte, recolha o Nurse’s Uniform sobre a cadeira da sala do apartamento 303. Mantenha-o com Henry e salve Eileen outra vez para liberar Nurse na próxima partida.'],
  ['g','Secret Costume','Figurino Secreto','Unlock Cynthia’s alternate costume by carrying over all four endings and Eileen’s nurse uniform.','Desbloqueie o figurino alternativo de Cynthia com os quatro finais e o uniforme de Eileen.','cynthias-ticket',['UNLOCKABLE'],
    'Registre os quatro finais no mesmo arquivo encadeado de conclusão e desbloqueie o traje de enfermeira. Na próxima A Brand-new Fear, selecione Nurse para Eileen. Na primeira visita ao Subway World, Cynthia já aparecerá com o traje alternativo.'],
  ['g','Ten Stars','Dez Estrelas','Finish with a ranking of at least 10 stars.','Termine com ranking de pelo menos 10 estrelas.','ten-star-result',['DIFFICULTY SPECIFIC','TIME LIMITED'],
    'Treine a rota em Hard. Para maximizar a pontuação, mire em menos de duas horas, 52 memorandos, pelo menos 120 abates, nenhum continue e nenhum save. O sistema tem alguma margem para 10 estrelas simples; use o vídeo e a referência de ranking. Pule as cenas e conte inimigos rápidos, como Tremers e cogumelos.'],
  ['g','One Weapon Is Enough','Uma Arma Basta','Finish One Weapon Mode with at least 10 stars.','Termine o One Weapon Mode com ranking de pelo menos 10 estrelas.','one-weapon-mode',['DIFFICULTY SPECIFIC','TIME LIMITED','UNLOCKABLE'],
    'Depois das primeiras 10 estrelas, selecione A Brand-new Fear e pressione para a direita no seletor de dificuldade. No Subway, escolha uma das armas do modo. A Rusty Axe é uma opção prática. Repita a rota de Hard e salve o resultado de 10 estrelas para liberar All Weapons Mode.'],
  ['b','Unlimited Ammo','Munição Infinita','Earn at least nine stars and collect Eileen’s Submachine Gun.','Termine com pelo menos nove estrelas e pegue a Submachine Gun da Eileen.','submachine-gun',['UNLOCKABLE'],
    'Carregue o resultado de nove estrelas ou mais e comece A Brand-new Fear padrão ou All Weapons Mode. Na primeira visita ao Apartment World, entre no 102 e recolha a arma no balcão da cozinha. Ela é exclusiva de Eileen e não aparece no One Weapon Mode.'],
  ['g','Four Fates','Os Quatro Destinos','Record all four endings in the same clear-data chain.','Veja os quatro finais no mesmo save.','ending-record',['ENDINGS'],
    'Sempre carregue os dados de conclusão da campanha anterior e salve após cada final. Use o checklist para anotar Escape, Mother, Eileen’s Death e 21 Sacraments. Criar quatro partidas novas independentes não reúne os finais no mesmo arquivo.'],
  ['s','Complete Nightmare','Pesadelo Completo','Finish the game on Hard.','Termine o jogo na dificuldade Hard.','hard-result',['DIFFICULTY SPECIFIC'],
    'Selecione Hard na criação da campanha. Guarde cura para a metade em que o 302 para de recuperar Henry e para a luta final. Vale qualquer final. Você pode marcar junto com Dez Estrelas se conseguir o ranking nessa campanha.'],
  ['s','Exorcist','Exorcista','Clear five different types of hauntings across your playthroughs.','Exorcize cinco tipos diferentes de assombração ao longo das campanhas.','wall-cracks',['COLLECTABLE','SIDE QUEST'],
    'Na segunda metade do jogo, procure manifestações no 302 ao retornar de cada mundo. Identifique o tipo e use uma vela ou um medalhão até o efeito sumir. Some cinco tipos distintos entre suas campanhas. O checklist de 14 fenômenos é opcional e reaparições do mesmo tipo contam uma vez.'],
  ['s','Swords of Obedience','Espadas da Obediência','Find all five Swords of Obedience in one playthrough.','Encontre as cinco Swords of Obedience numa mesma partida.','sword-of-obedience',['COLLECTABLE','MISSABLE'],
    'Pegue as duas primeiras em Building World, depois as de Subway e Water Prison nas revisitas. A última fica no apartamento 202 em Outside Room 302. Marque cada coleta pelo checklist. Você pode usar ou guardar as espadas depois de pegá-las.'],
  ['s','Walter’s Diary','O Diário de Walter','Visit all 16 diary reading spots with Eileen on the second trip to Forest World.','Visite com Eileen os 16 pontos de leitura de Walter na segunda visita à Forest World.','walters-diary',['SIDE QUEST','MISSABLE'],
    'Na revisita, examine as inscrições em árvores, placas e pedras, com Eileen próxima. Espere a reação antes de sair e afaste inimigos que interrompam a leitura. A condição dela muda o que consegue ler, então conte os pontos visitados com Eileen. O checklist segue as datas das 16 inscrições.'],
  ['s','Hidden Shock','Choque Escondido','Find the hidden Stun Gun on your first Water Prison World visit.','Pegue a Stun Gun escondida na primeira visita à Water Prison World.','stun-gun',['SECRET','MISSABLE'],
    'Antes de mudar o segundo andar, gire as celas do terceiro andar uma vez para a direita. Suba à cela das quatro horas no 3F e salte pelo buraco até a cela trancada do 2F. Pegue a Stun Gun no móvel. Na segunda visita, a cela já não pode ser alinhada por esse método.'],
  ['s','The Third Bullet','A Terceira Bala','Retrieve the third Silver Bullet from Eileen’s hospital bed after finding the Keys of Liberation and before using them.','Após pegar as Keys of Liberation e antes de usá-las, volte com Eileen ao hospital e pegue a terceira Silver Bullet na cama dela.','silver-bullet',['SECRET','MISSABLE'],
    'Pegue as chaves no corpo atrás da parede do 302. Volte pelo Room 302 of the Past e refaça o trajeto dos mundos em sentido contrário com Eileen até o hospital. A bala estará na cama do quarto dela no segundo andar. Se abrir as correntes com as chaves primeiro, perde essa janela.'],
  ['b','Into the Woods','Entre as Árvores','Complete the Forest World.','Conclua a Forest World.','source-placard',['STORY'],
    'Leve o Chocolate Milk do 302 e entregue a Jasper em Wish House. Use a pá que ele lhe dá para desenterrar a Rusted Bloody Key nas raízes da trilha sudeste. Guarde-a no baú via portal, volte a Wish House e recupere-a de lá para contornar a maldição. Abra a porta e avance com a Source Placard.'],
  ['b','Water Prison','Prisão d’Água','Complete the Water Prison World.','Conclua a Water Prison World.','watchfulness-placard',['STORY'],
    'Abra a comporta no topo da torre e use os controles nos andares para alinhar as celas. Pegue a Stun Gun antes de finalizar o alinhamento se estiver fazendo os opcionais. Desça pelos buracos alinhados e use 0302 no painel da sala de tortura para avançar.'],
  ['b','Concrete and Steel','Concreto e Aço','Complete the Building World.','Conclua a Building World.','chaos-placard',['STORY'],
    'Pegue a Ghost’s Key no salão do bolo e use as chaves e o elevador para alcançar o Bar Southfield. Confira a placa pela janela do 302 para descobrir 3750. Abra a porta do bar, suba a longa escadaria e recolha a Chaos Placard. Ao retornar ao 302, examine o vaso para o troféu secreto.'],
  ['b','South Ashfield Heights','South Ashfield Heights','Complete the Apartment World.','Conclua o Apartment World.','apartment-keys',['STORY'],
    'No 301, procure a chave do zelador na foto. No 105, pegue o molho de chaves na parede. Leve o papel da geladeira do 102 à porta do 302 por fora, entre por um portal e leia o bilhete por dentro. Recolha a Doll Key junto à cama de Henry e use-a no 303 para concluir a visita.'],
  ['b','Room 302 of the Past','O Quarto do Passado','Complete Room 302 of the Past.','Conclua o Room 302 of the Past.','pickaxe-of-hope',['STORY'],
    'No apartamento do passado, examine os diários e recolha a Pickaxe of Hope. Volte ao 302 atual, quebre a parede indicada no corredor e examine o corpo para achar as Keys of Liberation. Antes de usá-las, faça o desvio da terceira bala se quiser completá-lo nesta campanha.'],
  ['b','Outside at Last','Do Lado de Fora','Leave Room 302 through its front door.','Saia do Quarto 302 pela porta da frente.','outside-302',['STORY'],
    'Depois de concluir o conteúdo de retorno ao hospital, use as Keys of Liberation nas correntes da entrada. Atravesse a porta para iniciar Outside Room 302.'],
  ['b','Haunted Room','Quarto Assombrado','Witness your first haunting in Room 302.','Testemunhe a primeira assombração no Quarto 302.','rattling-windows',['STORY'],
    'Depois do hospital, volte ao 302 e investigue ruídos ou distorções. O primeiro fenômeno varia entre partidas. A cena do ventilador caindo sinaliza a mudança do quarto; procure uma manifestação ativa para marcar.'],
  ['b','Holy Light','Luz Sagrada','Clear a haunting with a Holy Candle.','Exorcize uma assombração com uma Holy Candle.','candle-exorcism',['SIDE QUEST'],
    'Coloque uma Holy Candle no chão ao lado da manifestação, como perto da TV ou da janela. Mantenha-a queimando perto do foco até o fenômeno desaparecer e o efeito na tela parar.'],
  ['b','Saint’s Protection','Proteção da Santa','Clear a haunting with a Saint Medallion.','Exorcize uma assombração usando um Saint Medallion.','saint-medallion',['SIDE QUEST'],
    'Equipe um Saint Medallion com boa durabilidade e permaneça perto de uma manifestação pequena, como o relógio ou a janela. Espere sumir. O medalhão pode quebrar durante o uso; prefira um novo e evite o baú nesta tentativa.'],
  ['b','Shabby Doll','Boneca Maltrapilha','Take the Shabby Doll and clear the haunting it causes.','Pegue a Shabby Doll e exorcize a assombração que ela provoca.','shabby-doll',['SIDE QUEST','MISSABLE'],
    'Aceite a boneca de Walter na escadaria do Apartment World e guarde-a no baú do 302. Na segunda metade, vigie a parede acima do baú. Quando aparecerem as bonecas, coloque uma Holy Candle junto a elas e espere sumirem.'],
  ['b','Pinned Ghost','Fantasma Preso','Pin a ghost with a Sword of Obedience.','Prenda um fantasma no chão com uma Sword of Obedience.','pinned-ghost',['SIDE QUEST'],
    'Derrube um fantasma até ele ficar imóvel. Uma Silver Bullet de pistola facilita, e golpes repetidos também funcionam. Aproxime-se e use a espada pelo inventário antes que ele se levante. Andrew DeSalvo na segunda Water Prison é um ponto natural para isso.'],
  ['b','Through the Wall','Pelo Buraco na Parede','Look into the neighboring apartment through Room 302’s wall.','Espie o apartamento vizinho pelo buraco na parede do Quarto 302.','eileen-peephole',['SIDE QUEST'],
    'Depois da primeira ida ao Subway, volte ao 302 pelo portal. Endireite o móvel da sala para encontrar a abertura na parede. Examine o buraco para olhar o apartamento de Eileen.'],
  ['b','Old Habits','Velhos Hábitos','Examine the toilet after the first completed Building World visit.','Examine o vaso sanitário do 302 logo após concluir a primeira visita a Building World.','toilet',['SECRET','MISSABLE'],
    'Ao voltar ao 302 após pegar a Chaos Placard, examine o vaso sanitário antes de entrar no portal de novo. Escolha investigar quando o jogo perguntar para ver a referência a Silent Hill 2.'],
  ['b','Richard’s Revolver','Revólver do Richard','Obtain Richard’s Revolver.','Obtenha o Richard’s Revolver.','richards-revolver',['SIDE QUEST'],
    'Na primeira visita ao Apartment World, pegue Apartment Keys no 105 e abra o apartamento 207. Procure o revólver na sala de Richard.'],
  ['b','Pickaxe of Despair','Picareta do Desespero','Obtain the Pickaxe of Despair.','Obtenha a Pickaxe of Despair.','pickaxe-of-despair',['SIDE QUEST'],
    'Na segunda visita à Forest World, vá ao caminho noroeste de Wish House e procure a picareta nesse trecho. Use a referência de armas para conferir a localização. A Pickaxe of Hope do apartamento do passado é outro item.'],
  ['b','A Brand-New Fear','Um Novo Medo','Start a game in A Brand-new Fear.','Comece uma partida em A Brand-New Fear.','brand-new-fear',['UNLOCKABLE'],
    'Ao terminar a primeira campanha, salve os dados de conclusão. Volte à tela de título e carregue esse arquivo, depois escolha a dificuldade para iniciar a campanha que preserva os desbloqueáveis.'],
  ['b','Full Arsenal','Arsenal Completo','Start a game in All Weapons Mode.','Comece uma partida no All Weapons Mode.','all-weapons-mode',['UNLOCKABLE'],
    'Depois de terminar One Weapon Mode com 10 estrelas, carregue o arquivo de conclusão e pressione para a esquerda no seletor de dificuldade. Selecione All Weapons Mode e entre no Subway para confirmar a seleção.'],
  ['b','She Can Handle Herself','Ela Sabe Se Defender','Equip Eileen with one of her weapons.','Entregue uma arma para Eileen usar.','equip-eileen',['SIDE QUEST'],
    'Recolha Eileen’s Bag no primeiro andar do hospital. Após encontrá-la no segundo andar, fique perto dela e equipe a bolsa pelo inventário. Também vale usar uma das outras armas exclusivas dela nas revisitas.'],
].map(([tier,title,portuguese,english,description,art,tags,walkthrough])=>({
  tier,title,portuguese,english,description,art,tags,walkthrough,
}));

const sh4TrophyOrder=[
  1,33,3,22,23,20,24,34,25,28,31,35,2,39,29,30,19,36,32,17,26,21,27,18,8,4,
  37,9,10,5,
  16,12,7,
  13,6,15,
  38,11,14,0,
];

const silentHill4 = {
  id: 'sh4',
  name: 'Silent Hill 4: The Room',
  title: 'Silent Hill 4: The Room Trophy Guide',
  platform: 'PS2',
  platformName: 'PlayStation 2',
  route: 'data-page="sh4-guide"',
  hash: 'silent-hill-4-guide',
  coverPath: 'assets/covers/silent-hill-4-cover.webp',
  cover: () => `<div class="cover sh4-cover"><img src="${silentHill4.coverPath}" alt=""></div>`,
  difficulty: '8/10',
  playthroughs: 4,
  hours: 30,
  storageKey: 'retroprofiles-sh4-v2',
  trophies: sh4TrophyData.map(({tier,title,description,walkthrough}) => [tier,title,description,walkthrough]),
};

function sh4TrophyBadge(i) {
  const {art} = sh4TrophyData[i];
  return `<span class="sh4-trophy-art" data-art="${art}"><img src="assets/sh4-trophy-art/${art}.jpg" alt="" loading="lazy"></span>`;
}

const sh4TrophyListText = {
  en: sh4TrophyData.map(({english}) => english),
  pt: sh4TrophyData.map(({portuguese}) => portuguese),
  secrets: [4,5,6,7,11,20,21,34],
};

const sh4TrophyVideos = {
  2: {
    id:'6dD03FaQ70Q',start:13151,
    title:'Hospital World — encontre Eileen no PS2',
    credit:'LongplayArchive · Spazbo4',
  },
  4: {
    id:'4FFOLDrOOTk',
    title:'Walter Sullivan — cordão umbilical e as oito lanças',
    credit:'Baldy Pain',
  },
  8: {
    id:'hQXupiLYLVI',
    title:'Os 52 memorandos na rota de 10 estrelas',
    credit:'RuminInLove',
  },
  9: {
    id:'JonRXNciA14',
    title:'Chainsaw — onde encontrar a motosserra em A Brand-New Fear',
    credit:'RuminInLove',
  },
  13: {
    id:'OPC2xikMd_0',
    title:'One Weapon Mode — campanha com 10 estrelas',
    credit:'RuminInLove',
  },
  14: {
    id:'JonRXNciA14',start:32,
    title:'Submachine Gun — onde pegar a arma de Eileen',
    credit:'RuminInLove',
  },
};

const sh4EndingVideo = {
  id:'RcUz_700bi4',
  title:'Os quatro finais (spoilers)',
  credit:'Tasty Leech',
};

const sh4TrophyRoute = 'data-page="sh4-trophies"';

function loadSh4Progress() {
  const current = localStorage.getItem(silentHill4.storageKey);
  if (current !== null) return JSON.parse(current);

  const legacy = localStorage.getItem('retroprofiles-sh4-v1');
  if (legacy === null) return [];
  const saved = JSON.parse(legacy);
  if (!Array.isArray(saved)) return [];

  const equivalent = saved.filter(i => Number.isInteger(i) && i > 0 && i < 15 && i !== 3);
  const migrated = equivalent.map(i => [i,i]);
  if (equivalent.includes(11)) migrated.push([11,15]);

  const logKey = 'rp-unlock-times-v1';
  let dates;
  try {
    dates = JSON.parse(localStorage.getItem(logKey));
  } catch {}
  if (dates && typeof dates === 'object' && !Array.isArray(dates)) {
    for (const [before,after] of migrated) {
      const date = dates[`sh4:${before}`];
      const key = trophyDateKey('sh4',after);
      if (date && !dates[key]) dates[key] = date;
    }
    localStorage.setItem(logKey,JSON.stringify(dates));
  }
  const result = migrated.map(([,after]) => after);
  localStorage.setItem(silentHill4.storageKey,JSON.stringify(result));
  return result;
}

function sh4Progress() {
  let saved = [];
  try {
    saved = loadSh4Progress();
  } catch {}
  const total = silentHill4.trophies.length;
  const done = new Set(Array.isArray(saved) ? saved.filter(i => Number.isInteger(i) && i > 0 && i < total) : []);
  if (done.size === total - 1) done.add(0);
  return done;
}

function sh4ListEntry() {
  const game = silentHill4;
  return `<div class="entry">${game.cover()}<div class="entrytext"><a ${sh4TrophyRoute}>${game.name}</a><br><span class="platform">${game.platform}</span></div>${guideTrophySummary(game.trophies)}</div>`;
}

const sh4TrophyGroups = [
  'STORY','MISSABLE','ENDINGS','COLLECTABLE','DIFFICULTY SPECIFIC',
  'TIME LIMITED','SIDE QUEST','SECRET','UNLOCKABLE',
].map(label => [label,sh4TrophyOrder.filter(i => sh4TrophyData[i].tags.includes(label))]);

const sh4Roadmap = [
  ['First Playthrough: Escape & Exploration',
    'Jogue em Easy ou Normal e confira os memorandos antes de sair de cada mundo. Pegue a Stun Gun na primeira Water Prison e examine o vaso assim que voltar do primeiro Building World. Após o hospital, equipe Eileen, leve-a aos 16 textos de Walter na floresta e limpe as assombrações do Quarto 302. Depois de pegar as Keys of Liberation, volte ao hospital para buscar a terceira Silver Bullet. Na luta final, derrote Walter antes que Eileen alcance a piscina. Salve os dados após os créditos.',
    [1,33,3,22,23,20,24,34,25,28,31,35,2,39,29,30,19,36,32,17,26,21,27,18,8,4]],
  ['Second Playthrough: Mother & Nurse Eileen',
    'Carregue os dados de conclusão e pegue a Chainsaw perto do carro de Jasper na primeira floresta. No trecho Outside Room 302, pegue o uniforme no apartamento 303 e mantenha-o no inventário. Deixe a maior parte das assombrações ativa e salve Eileen para obter Mother. Continue a partir do novo arquivo de conclusão.',
    [37,9,10,5]],
  ['Third Playthrough: Hard, 10 Stars & 21 Sacraments',
    'Em Hard, use a rota de ranking. Mire em menos de duas horas, 52 memorandos, pelo menos 120 inimigos derrotados, zero continues e zero saves. Deixe as assombrações ativas e espere Eileen morrer na arena para obter 21 Sacraments. Confira as 10 estrelas antes de salvar os dados. O final independe do ranking.',
    [16,12,7]],
  ['Fourth Playthrough: One Weapon Mode & Eileen’s Death',
    'Selecione One Weapon Mode e escolha a arma no Subway. A Rusty Axe é uma opção para a rota. Repita os requisitos de ranking, exorcize as assombrações para passar de 80% e espere Eileen morrer na arena. Se precisar, troque a ordem dos dois finais desta etapa e da anterior. Salve o quarto final e o resultado de 10 estrelas.',
    [13,6,15]],
  ['Bonus Run: All Weapons Mode & Equipment',
    'Comece uma quinta campanha em All Weapons Mode com Nurse selecionado para ver Cynthia com o figurino alternativo já no Subway. Se a Submachine Gun ainda estiver faltando, avance até o primeiro Apartment World e pegue a arma no 102. Essa etapa termina assim que você completar os objetivos restantes.',
    [38,11,14,0]],
];

const sh4Checklists = {
  8: ["Os 52 memorandos",[
    "First Letter",
    "Book Scrap",
    "Red Diary - April 8",
    "Jasper's Memo Pad",
    "Holy Scripture Scrap",
    "Exploration Memo",
    "Guard's Diary",
    "Waterwheel Room Plate Message",
    "Prison Diary",
    "1F Surveillance Room Report",
    "2F Surveillance Room Report",
    "Secret Number Memo",
    "Red Diary - April 4",
    "Red Diary - July 23",
    "Superintendent's Memo",
    "Bartender's Memo",
    "Mike's Diary",
    "Joseph's Article",
    "Superintendent's Diary (Umbilical Cord)",
    "Red Diary - May 2",
    "Red Diary - May 14",
    "Red Diary - May 20",
    "Red Diary Scrap",
    "Red Diary Scrap (Cont.)",
    "Mike's Love Letter",
    "Red Diary - July 13",
    "Nurse's Memo",
    "Red Diary - July 20",
    "Red Diary - ??/??",
    "Red Diary - June 11",
    "Red Diary - June 14",
    "Red Diary - July 25",
    "Kid's Letter",
    "Red Diary - July 17",
    "Jasper's Burned Memo",
    "Wheelchair Doll Text",
    "Red Diary - July 18",
    "Descent Of The Holy Mother - The 21 Sacraments",
    "Note From The Bloody Prisoner's Shirt",
    "Red Diary - July 28",
    "Reminisces",
    "Red Diary - July 29",
    "Later Bartender's Memo",
    "Red Diary - August 7",
    "Superintendent's Diary (Man With The Coat)",
    "Old Picture Book",
    "Crimson Tome",
    "Red Diary - August 2",
    "Red Diary - August 3",
    "Red Diary - August 4",
    "Red Diary - August 5",
    "Joseph's Letter",
  ]],
  15: ["Finais no mesmo arquivo de conclusão",[
    "Escape",
    "Mother",
    "Eileen’s Death",
    "21 Sacraments",
  ]],
  17: ["Tipos de assombração no PS2 (5 para o troféu, 14 para completar o checklist)",[
    "Janelas tremendo",
    "Cadeira da sala",
    "Televisão",
    "Relógio de parede",
    "Rachaduras na parede",
    "Fantasmas na parede",
    "Geladeira",
    "Torneira da cozinha",
    "Sapatos andando",
    "Olho mágico da porta",
    "Telefone",
    "Sombra no armário",
    "Retrato de Walter",
    "Parede atrás do baú",
  ]],
  18: ["As cinco Swords of Obedience",[
    "Building World — B3, no fantasma da sala do bolo",
    "Building World — B8, no fim do corredor a nordeste do elevador",
    "Subway World (revisita) — B4, saída de King Street",
    "Water Prison World (revisita) — embaixo da cama na cela das 7 horas (2F)",
    "Outside Room 302 — quarto do apartamento 202",
  ]],
  19: ["As 16 leituras do diário com Eileen",[
    "1 de outubro",
    "2 de outubro",
    "3 de outubro",
    "4 de outubro",
    "5 de outubro",
    "6 de outubro",
    "13 de outubro",
    "14 de outubro",
    "15 de outubro",
    "16 de outubro",
    "17 de outubro",
    "18 de outubro",
    "21 de outubro",
    "28 de outubro",
    "10 de fevereiro",
    "17 de março",
  ]],
};

const sh4ChecklistKey = 'retroprofiles-sh4-guide-v1';

function sh4ChecklistState() {
  try {
    const saved = JSON.parse(localStorage.getItem(sh4ChecklistKey));
    if (saved && typeof saved === 'object' && !Array.isArray(saved)) return saved;
  } catch {}
  return {};
}

function sh4Checklist(i) {
  if (!sh4Checklists[i]) return '';
  const [label,items] = sh4Checklists[i];
  const saved = sh4ChecklistState();
  return `<details class="guide-checklist" lang="pt-BR">
    <summary>${esc(label)}</summary>
    ${items.map((item,index) => {
      const key = `${i}-${index}`;
      return `<label class="guide-check"><input type="checkbox" data-sh4-check="${key}" ${saved[key]?'checked':''}> ${esc(item)}</label>`;
    }).join('')}
  </details>`;
}

const sh4GuideSections = [
  ['sh4-overview', 'Overview'],
  ['sh4-roadmap', 'Roadmap'],
  ['sh4-strategies', 'Tips & Strategies'],
];

let sh4HideEarned = false;
let sh4ActiveSection = 'sh4-overview';

function sh4TrophyLink(i, earned) {
  const [tier,name] = silentHill4.trophies[i];
  return `<a class="${tier}" lang="en" href="#sh4-trophy-${i}" data-sh4-earned="${earned.has(i)}">${cup(tier,true)}${name}</a>`;
}

function sh4StageCards(ids, earned) {
  return `<div class="guide-cards">${ids.map(i => {
    const [tier,name,description] = silentHill4.trophies[i];
    return `<div class="guide-card ${earned.has(i)?'earned':''}" data-sh4-earned="${earned.has(i)}">
      ${sh4TrophyBadge(i)}
      <a href="#sh4-trophy-${i}"><span class="${tier}" lang="en">${name}</span><small>${description}</small></a>
    </div>`;
  }).join('')}</div>`;
}

function sh4GuideContent(earned) {
  return `<section id="sh4-overview" tabindex="-1" class="guidebox" lang="pt-BR">
    <h2 class="heading" lang="en">Overview</h2>
    ${guideOverviewMetrics(silentHill4)}
    <div class="guide-tags" lang="en">${sh4TrophyGroups.map(([label,ids]) =>
      `<div class="guide-tagrow">${guideTagBadge(label)}<div>${ids.map(i => sh4TrophyLink(i,earned)).join('')}</div></div>`
    ).join('')}</div>
    <div class="guide-intro"><p>Platina personalizada para a versão original de PS2, com spoilers. O tempo é uma estimativa. A rota prevê quatro campanhas completas para registrar os finais e uma quinta parcial para os bônus. Reserve tempo extra se precisar repetir o ranking de 10 estrelas.</p></div>
  </section>
  <section id="sh4-roadmap" tabindex="-1" class="guidebox" lang="pt-BR">
    <h2 class="heading" lang="en">Roadmap</h2>
    ${sh4Roadmap.map(([title,description,ids],stage) => `<section class="guide-stage">
      <h2 lang="en">Stage ${stage+1}: ${esc(title)}</h2>
      <p>${description}</p>
      ${sh4StageCards(ids,earned)}
    </section>`).join('')}
  </section>
  <section id="sh4-strategies" tabindex="-1" class="guidebox" lang="pt-BR">
    <h2 class="heading" lang="en">Tips &amp; Strategies</h2>
    <div class="guide-intro"><h3 lang="en">Endings</h3></div>
    <div class="guide-intro sh4-endings"><table lang="en">
      <thead><tr><th scope="col">Eileen</th><th scope="col">80% or more</th><th scope="col">Less than 80%</th></tr></thead>
      <tbody><tr><th scope="row">Survives</th><td>Escape</td><td>Mother</td></tr><tr><th scope="row">Dies</th><td>Eileen’s Death</td><td>21 Sacraments</td></tr></tbody>
    </table><p>As porcentagens se referem às assombrações que ocorreram no 302. Exorcize todas na rota limpa para ter margem.</p></div>
    ${guideVideo(sh4EndingVideo)}
    <div class="guide-intro"><h3 lang="en">Walkthrough &amp; References</h3></div>
    <ul class="sh4-references">
      <li><a href="https://www.silenthillmemories.net/sh4/walkthrough_01_room_302_en.htm" lang="en">Chapter Walkthrough</a></li>
      <li><a href="https://www.silenthillmemories.net/sh4/memos_en.htm" lang="en">All 52 Memo Locations</a></li>
      <li><a href="https://www.silenthillmemories.net/sh4/hauntings_en.htm" lang="en">Haunting Locations &amp; Exorcisms</a></li>
      <li><a href="https://www.silenthillmemories.net/sh4/supplies_en.htm" lang="en">Swords of Obedience &amp; Silver Bullets</a></li>
      <li><a href="https://www.silenthillmemories.net/sh4/memos_en.htm#october_1st" lang="en">Walter’s Diary</a></li>
      <li><a href="https://www.silenthillmemories.net/sh4/ranking_en.htm" lang="en">10-Star Ranking Requirements</a></li>
      <li><a href="https://www.silenthillmemories.net/sh4/endings_en.htm" lang="en">Ending Requirements</a></li>
      <li><a href="https://www.silenthillmemories.net/sh4/unlockables_secrets_en.htm" lang="en">Weapons, Costumes &amp; Extra Modes</a></li>
    </ul>
  </section>`;
}

function sh4Sidebar(game, earned, completion, guide) {
  const total = game.trophies.length;
  const totalPoints = game.trophies.reduce((sum,[tier]) => sum + tierPoints[tier],0);
  const wide = window.matchMedia?.('(min-width: 821px)').matches;
  return `<aside class="sh4-sidebar ${guide?'guide-side':''}" aria-label="Silent Hill 4 guide sidebar">
    <section class="guidebox sh4-game-card">
      <div class="sh4-sidebar-art"><img src="${game.coverPath}" alt="${game.name} (PS2)"></div>
      <div class="sh4-game-meta">
        <span class="platform">${game.platform}</span>
        <div>${medals(false,game.trophies)}<br><small>${total} Trophies · ${totalPoints.toLocaleString('en-US')} Points</small></div>
      </div>
    </section>
    <section class="guidebox sh4-progress" aria-labelledby="sh4-progress-title">
      <h2 id="sh4-progress-title" class="heading">Progress</h2>
      <div class="guide-options">
        <b>${earned.size} / ${total} earned · ${completion}%</b>
        <div class="progress" role="progressbar" aria-label="Trophies earned" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${earned.size}"><div class="fill" style="width:${completion}%"></div></div>
        ${guide?`<label><input type="checkbox" id="sh4-hide-earned" ${sh4HideEarned?'checked':''}> Hide earned trophies</label>`:''}
        <small>Custom trophies · Local progress</small>
      </div>
    </section>
    ${guide?`<details class="guidebox sh4-guide-contents" ${wide?'open':''}>
      <summary class="heading">Guide Contents</summary>
      <div class="guide-index">
        ${sh4GuideSections.map(([id,label]) => `<a href="#${id}">${label}</a>`).join('')}
        ${sh4TrophyOrder.map(i => sh4TrophyLink(i,earned)).join('')}
      </div>
    </details>`:''}
  </aside>`;
}

function bindSh4Guide(main) {
  const hide = $('sh4-hide-earned');

  function applyFilters() {
    main.querySelectorAll('[data-sh4-earned="true"]').forEach(item => {
      item.hidden = sh4HideEarned;
    });
    main.querySelectorAll('.guide-tagrow,.guide-cards').forEach(group => {
      group.hidden = !group.querySelector('[data-sh4-earned]:not([hidden])');
    });
  }

  function highlight() {
    main.querySelectorAll('.sh4-guide-contents a').forEach(link => {
      const active = link.hash === '#' + sh4ActiveSection;
      link.classList.toggle('active',active);
      if (active) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
  }

  hide.onchange = () => {
    sh4HideEarned = hide.checked;
    applyFilters();
  };

  main.querySelectorAll('[data-sh4-check]').forEach(input => {
    input.onchange = () => {
      const saved = sh4ChecklistState();
      const key = input.dataset.sh4Check;
      if (input.checked) saved[key] = true;
      else delete saved[key];
      localStorage.setItem(sh4ChecklistKey,JSON.stringify(saved));
    };
  });

  main.querySelectorAll('a[href^="#sh4-"]').forEach(link => {
    link.onclick = event => {
      const target = $(link.hash.slice(1));
      if (!target || target.hidden) return;
      event.preventDefault();
      sh4ActiveSection = target.id;
      highlight();
      target.focus({preventScroll:true});
      target.scrollIntoView({block:'start'});
    };
  });
  applyFilters();
  highlight();
}

function renderSilentHill4(main) {
  const guide = page === 'sh4-guide';
  const game = silentHill4;
  const earned = sh4Progress();
  const total = game.trophies.length;
  const completion = Math.floor(earned.size / total * 100);
  const stats = [[1,'Game owners (local)'],['—','Recent players'],[Number(earned.has(0)),'Platinum achievers (local)'],[completion+'%','Your completion'],[earned.size,'Trophies earned (local)'],[Number(earned.has(0)),'100% completed (local)']];
  $('stats').innerHTML = stats.map(([value,label]) => `<div class="stat"><b>${value}</b><small>${label}</small></div>`).join('');
  const rows = sh4TrophyOrder.map(i => {
    const [tier,name,description,walkthrough] = game.trophies[i];
    const complete = earned.has(i);
    const header = `<div class="icon sh4-trophy-icon">${sh4TrophyBadge(i)}</div>
      <div class="entrytext">${guide?`<h3 lang="en">${name}</h3>`:`<b>${name}</b>`}<p lang="pt-BR">${description}</p></div>
      ${guide?'':'<div class="rarity">—<small>No rarity data</small></div>'}
      <button class="tierbutton" data-sh4-i="${i}" ${i===0?'disabled':''} aria-label="${i===0?'Automatic platinum':(complete?'Unmark ':'Mark ')+name}">
        ${cup(tier)}<small>${complete?'Earned':i===0?'Auto':'Mark'}</small>
      </button>`;
    if (!guide) return `<div id="sh4-trophy-${i}" class="trophy ${complete?'earned':''}" data-trophy-tier="${tier}">${header}</div>`;
    return `<article id="sh4-trophy-${i}" class="guide-detail sh4-guide-entry" tabindex="-1" data-sh4-earned="${complete}">
      <div class="trophy sh4-guide-trophy ${complete?'earned':''}">${header}</div>
      <p class="sh4-trophy-walkthrough" lang="pt-BR">${walkthrough}</p>
      ${sh4TrophyVideos[i]?guideVideo(sh4TrophyVideos[i]):''}
      ${sh4Checklist(i)}
    </article>`;
  }).join('');
  main.innerHTML = `<div class="gamebar">
    <div class="crumb"><a href="#guides" data-page="guide-catalog">Guides</a> ❯ ${game.name}${guide?' ❯ Trophy Guide':''}</div>
    <div class="tabs"><button ${sh4TrophyRoute} class="${guide?'':'active'}">Trophies</button><button ${game.route} class="${guide?'active':''}">Trophy Guide</button></div>
  </div>
  <div class="gamegrid ${guide?'guide-layout sh4-guide-layout':''}">
    <div class="sh4-main">
      ${guide?sh4GuideContent(earned):gameGuideShortcut('sh4')}
      <section class="guidebox">
        <h2 class="heading">${guide?'Trophy Guide':game.name+' · Trophies'}</h2>
        ${guide?'':`<div class="tools">
          <input id="sh4-search" type="search" aria-label="Search trophies" placeholder="Search trophies">
          <select id="sh4-filter" aria-label="Filter trophies">${[
            ['all','All trophies'],['earned','Earned'],['locked','Unearned'],['p','Platinum'],['g','Gold'],['s','Silver'],['b','Bronze'],
          ].map(([value,label])=>`<option value="${value}">${label}</option>`).join('')}</select>
        </div>`}
        <div id="${guide?'sh4-guide-list':'sh4-list'}">${rows}</div>
        ${guide?'':'<div id="sh4-trophy-empty" class="empty" role="status" hidden>No trophies found.</div>'}
      </section>
    </div>
    ${guide?sh4Sidebar(game,earned,completion,true):gameSidebar('sh4',earned,game.trophies)}
  </div>`;
  if (guide) bindSh4Guide(main);
}

function toggleSh4Trophy(button) {
  const index = Number(button.dataset.sh4I);
  if (!Number.isInteger(index) || index < 1 || index >= silentHill4.trophies.length) return;
  const earned = sh4Progress();
  if (earned.has(index)) earned.delete(index);
  else earned.add(index);
  localStorage.setItem(silentHill4.storageKey, JSON.stringify([...earned].filter(i => i > 0)));
  const scroll = window.scrollY;
  render();
  const updated = $('main').querySelector(`[data-sh4-i="${index}"]`);
  if (updated?.closest('[hidden]')) $('sh4-hide-earned')?.focus({preventScroll:true});
  else updated?.focus({preventScroll:true});
  window.scrollTo(0,scroll);
}
