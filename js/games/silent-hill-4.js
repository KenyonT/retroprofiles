const sh4TrophyData = [
  ['p','Room 302','O Quarto 302','Earn every other trophy.','Obtenha todos os outros troféus.','keys-of-liberation',[],
    'Marque os outros 39 troféus conforme cumprir cada objetivo. A platina é liberada automaticamente pelo RetroProfiles.'],
  ['b','Don’t Go Out!!','Não Saia!!','Climb through Room 302’s bathroom hole for the first time.','Atravesse pela primeira vez o buraco do banheiro do Quarto 302.','steel-pipe',['STORY','UNMISSABLE'],
    'Após a abertura, investigue o barulho no banheiro. Retire o Steel Pipe que bloqueia a passagem, entre no buraco e siga em direção à luz até chegar ao Subway World.'],
  ['b','Reunion','Reencontro','Find Eileen in the Hospital World.','Encontre Eileen no Hospital World.','hospital-room-key',['STORY','UNMISSABLE'],
    'No segundo andar, procure a Hospital Room Key na boca da estátua de cobra. Use a chave para sair da gaiola e abrir o quarto de Eileen. Chame o elevador no 2F para liberar o poço no térreo. Leve Eileen ao portal do banheiro no 1F e, no 302, pegue a Small Key sob a porta para destrancar a saída no poço.'],
  ['b','End of the Line','Fim da Linha','Complete the Subway World.','Conclua a Subway World.','temptation-placard',['STORY','UNMISSABLE'],
    'Recolha a Lynch Street Line Coin no banheiro e use-a na catraca. Abra as portas dos vagões no painel, atravesse o trem e siga pela manutenção até as escadas rolantes. Tire a Temptation Placard da cabine e entre para encerrar a primeira visita.'],
  ['g','Escape','Fuga','See Escape by clearing at least 80% of Room 302’s hauntings and saving Eileen.','Veja Escape após exorcizar ao menos 80% das assombrações do 302 e salvar Eileen.','holy-candle',['ENDINGS'],
    'Na segunda metade, procure exorcizar todas as manifestações do 302 para ter margem. Na escolta, mantenha Eileen perto e retire inimigos do caminho. Pegue o Umbilical Cord no 105 e deixe pelo menos quatro espaços livres. Na arena, use o cordão na criatura presa e recolha e finque as oito lanças em quantas viagens forem necessárias. Derrote Walter antes que Eileen alcance a piscina.'],
  ['s','Mother','Mãe','See Mother by clearing less than 80% of the hauntings and saving Eileen.','Veja Mother com menos de 80% das assombrações exorcizadas e Eileen viva.','mother-drawing',['ENDINGS'],
    'Deixe a maioria das assombrações ativa nesta campanha. Proteja Eileen nas revisitas e derrote Walter antes que ela chegue à piscina. Esta segunda campanha com Eileen viva é uma boa oportunidade para levar o Nurse’s Uniform até os créditos.'],
  ['s','Eileen’s Death','A Morte de Eileen','See Eileen’s Death with at least 80% of the hauntings cleared.','Veja Eileen’s Death após exorcizar ao menos 80% das assombrações e perder Eileen.','eileens-bag',['ENDINGS'],
    'Repita a limpeza do 302 usada para Escape. Na arena final, aguarde a morte de Eileen antes de derrotar Walter. Confira o nome do final nos resultados e salve os dados de conclusão.'],
  ['s','21 Sacraments','21 Sacramentos','See 21 Sacraments with less than 80% of the hauntings cleared and Eileen dead.','Veja 21 Sacraments com menos de 80% das assombrações exorcizadas e Eileen morta.','crimson-tome',['ENDINGS'],
    'Deixe as manifestações do 302 sem tratamento nesta campanha. Na arena, espere Eileen morrer antes de derrotar Walter. O final funciona bem na primeira tentativa de 10 estrelas, pois você economiza as visitas para exorcismos.'],
  ['s','Joseph’s Archive','Arquivo de Joseph','Collect all 52 memos in one playthrough.','Colete os 52 memorandos numa mesma partida.','red-diary',['COLLECTABLE','MISSABLE'],
    'Use o checklist na ordem da campanha e confira o Scrapbook entre os mundos. Após Water Prison, feche a torneira da banheira e olhe pelo olho mágico para receber o memorando opcional do zelador. Em Apartment World, passe os cinco papéis vermelhos sob a porta e leia-os pelo lado de dentro. Joseph’s Letter fica sobre uma caixa sob o buraco da lavanderia, perto do fim. Confira 52/52 nos resultados. As inscrições de Eileen têm um checklist próprio.'],
  ['b','Chainsaw in the Woods','Serra na Floresta','Pick up the Chainsaw near Jasper’s car in A Brand-new Fear.','Pegue a Chainsaw perto do carro de Jasper no Forest World.','chainsaw',['SIDE QUEST'],
    'Carregue os dados de conclusão e inicie A Brand-new Fear no modo padrão. Na primeira visita ao Forest World, vá pelo caminho nordeste até o carro ligado de Jasper. A Chainsaw está fincada perto de um toco.'],
  ['s','On Call','De Plantão','Unlock Eileen’s nurse uniform.','Desbloqueie o uniforme de enfermeira da Eileen.','nurses-uniform',['SIDE QUEST','MISSABLE'],
    'Depois de zerar com Eileen viva, carregue o arquivo de conclusão. No segmento Outside Room 302 da campanha seguinte, recolha o Nurse’s Uniform sobre a cadeira da sala do apartamento 303. Mantenha-o com Henry e salve Eileen outra vez para liberar Nurse na próxima partida.'],
  ['g','Secret Costume','Figurino Secreto','Unlock Cynthia’s alternate costume by carrying over all four endings and Eileen’s nurse uniform.','Desbloqueie o figurino alternativo de Cynthia com os quatro finais e o uniforme de Eileen.','cynthias-ticket',['SIDE QUEST'],
    'Registre os quatro finais no mesmo arquivo encadeado de conclusão e desbloqueie o traje de enfermeira. Na próxima A Brand-new Fear, selecione Nurse para Eileen. Na primeira visita ao Subway World, Cynthia já aparecerá com o traje alternativo.'],
  ['g','Ten Stars','Dez Estrelas','Finish with a ranking of at least 10 stars.','Termine com ranking de pelo menos 10 estrelas.','ten-star-result',['DIFFICULTY SPECIFIC','TIME LIMITED'],
    'Em Hard, mire em menos de duas horas, 120 abates, 52 memorandos e zero continues. Com essas metas cumpridas você pode usar até dois saves. O final escolhido vale para a coleção de finais e a pontuação do ranking é a mesma em qualquer um deles. Pule as cenas e use os Tremers e toadstools do caminho para somar abates.'],
  ['g','One Weapon Is Enough','Uma Arma Basta','Finish One Weapon Mode with at least 10 stars.','Termine o One Weapon Mode com ranking de pelo menos 10 estrelas.','one-weapon-mode',['DIFFICULTY SPECIFIC','TIME LIMITED','SIDE QUEST'],
    'Carregue o clear data de 10 estrelas, pressione para a direita na tela de dificuldade e selecione Hard no conjunto de One Weapon Mode. No primeiro corredor de Subway, escolha a Rusty Axe junto à escada rolante. Aplique as mesmas metas de tempo, abates, memorandos e continues de Ten Stars e salve a conclusão para liberar All Weapons Mode.'],
  ['b','Unlimited Ammo','Munição Infinita','Earn at least nine stars and collect Eileen’s Submachine Gun.','Termine com pelo menos nove estrelas e pegue a Submachine Gun da Eileen.','submachine-gun',['SIDE QUEST'],
    'Carregue o resultado de nove estrelas ou mais e comece A Brand-new Fear padrão ou All Weapons Mode. Na primeira visita ao Apartment World, entre no 102 e recolha a arma no balcão da cozinha. Ela é exclusiva de Eileen e não aparece no One Weapon Mode.'],
  ['g','Four Fates','Os Quatro Destinos','Record all four endings in the same clear-data chain.','Veja os quatro finais no mesmo save.','ending-record',['ENDINGS'],
    'Sempre carregue os dados de conclusão da campanha anterior e salve após cada final. Use o checklist para anotar Escape, Mother, Eileen’s Death e 21 Sacraments. Criar quatro partidas novas independentes não reúne os finais no mesmo arquivo.'],
  ['s','Complete Nightmare','Pesadelo Completo','Finish the game on Hard.','Termine o jogo na dificuldade Hard.','hard-result',['DIFFICULTY SPECIFIC'],
    'Selecione Hard na criação da campanha. Guarde cura para a metade em que o 302 para de recuperar Henry e para a luta final. Vale qualquer final. Você pode marcar junto com Dez Estrelas se conseguir o ranking nessa campanha.'],
  ['s','Exorcist','Exorcista','Clear five different types of hauntings across your playthroughs.','Exorcize cinco tipos diferentes de assombração ao longo das campanhas.','wall-cracks',['COLLECTABLE','SIDE QUEST'],
    'Na segunda metade do jogo, procure manifestações no 302 ao retornar de cada mundo. Identifique o tipo e use uma vela ou um medalhão até o efeito sumir. Some cinco tipos distintos entre suas campanhas. O checklist de 14 fenômenos é opcional e reaparições do mesmo tipo contam uma vez.'],
  ['s','Swords of Obedience','Espadas da Obediência','Find all five Swords of Obedience in one playthrough.','Encontre as cinco Swords of Obedience numa mesma partida.','sword-of-obedience',['COLLECTABLE','MISSABLE','SIDE QUEST'],
    'Pegue as duas primeiras em Building World, depois as de Subway e Water Prison nas revisitas. A última fica no apartamento 202 em Outside Room 302. Marque cada coleta pelo checklist. A espada que já está cravada no primeiro fantasma do bolo conta quando você a retirar. Pode guardar ou usar cada espada após a coleta.'],
  ['s','Walter’s Diary','O Diário de Walter','Visit all 16 diary reading spots with Eileen on the second trip to Forest World.','Visite com Eileen os 16 pontos de leitura de Walter na segunda visita à Forest World.','walters-diary',['SIDE QUEST','MISSABLE'],
    'Na revisita, examine as inscrições em árvores, placas e pedras, com Eileen próxima. Espere a reação antes de sair e afaste inimigos que interrompam a leitura. A condição dela muda a interpretação dos textos. Marque cada ponto assim que ela reagir, seguindo as localizações do checklist, e mantenha Eileen saudável para Escape.'],
  ['s','Hidden Shock','Choque Escondido','Find the hidden Stun Gun on your first Water Prison World visit.','Pegue a Stun Gun escondida na primeira visita à Water Prison World.','stun-gun',['COLLECTABLE','SIDE QUEST','MISSABLE'],
    'Antes de mudar o segundo andar, gire as celas do terceiro andar uma vez para a direita. Suba à cela das quatro horas no 3F e salte pelo buraco até a cela trancada do 2F. Pegue a Stun Gun no móvel. Na segunda visita, a cela já não pode ser alinhada por esse método.'],
  ['s','The Third Bullet','A Terceira Bala','Retrieve the third Silver Bullet from Eileen’s hospital bed after finding the Keys of Liberation and before using them.','Após pegar as Keys of Liberation e antes de usá-las, volte com Eileen ao hospital e pegue a terceira Silver Bullet na cama dela.','silver-bullet',['COLLECTABLE','SIDE QUEST','MISSABLE'],
    'Pegue as chaves no corpo atrás da parede do 302. Entre pelo portal da lavanderia e refaça o caminho com Eileen: apartamento do passado, Building World, Water Prison, Forest, Subway e Hospital World. Suba ao quarto dela no segundo andar para pegar a bala na cama. Faça esse desvio na primeira campanha, antes de abrir as correntes da porta do 302.'],
  ['b','Into the Woods','Entre as Árvores','Complete the Forest World.','Conclua a Forest World.','source-placard',['STORY','UNMISSABLE'],
    'Leve o Chocolate Milk do 302 e entregue a Jasper em Wish House. Use a pá que ele lhe dá para desenterrar a Rusted Bloody Key nas raízes da trilha sudeste. Guarde-a no baú via portal, volte a Wish House e recupere-a de lá para contornar a maldição. Abra a porta e avance com a Source Placard.'],
  ['b','Water Prison','Prisão d’Água','Complete the Water Prison World.','Conclua a Water Prison World.','watchfulness-placard',['STORY','UNMISSABLE'],
    'Abra a comporta no topo da torre e alinhe nas salas de vigilância as celas com camas ensanguentadas na posição de 1 hora. Pegue a Stun Gun antes do alinhamento final. Desça pelos buracos para iluminar o acesso à sala de tortura e use 0302 no painel.'],
  ['b','Concrete and Steel','Concreto e Aço','Complete the Building World.','Conclua a Building World.','chaos-placard',['STORY','UNMISSABLE'],
    'Pegue a Ghost’s Key no salão do bolo e use as chaves e o elevador para alcançar o Bar Southfield. Confira a placa pela janela do 302 para descobrir 3750. Abra a porta do bar, suba a longa escadaria e recolha a Chaos Placard. Ao retornar ao 302, examine o vaso antes de entrar no buraco de novo.'],
  ['b','South Ashfield Heights','South Ashfield Heights','Complete the Apartment World.','Conclua o Apartment World.','apartment-keys',['STORY','UNMISSABLE'],
    'No 301, examine a foto alaranjada à esquerda no quarto dos fundos. Use a chave do zelador no 105 para pegar as Apartment Keys na parede. Passe o papel da geladeira do 102 sob a porta do 302, entre pelo portal e leia o bilhete por dentro. Recolha a Doll Key junto à cama de Henry e use-a no 303 para concluir a visita.'],
  ['b','Room 302 of the Past','O Quarto do Passado','Complete Room 302 of the Past.','Conclua o Room 302 of the Past.','pickaxe-of-hope',['STORY','UNMISSABLE'],
    'No apartamento do passado, examine os diários e recolha a Pickaxe of Hope. Volte ao 302 atual, quebre a parede indicada no corredor e examine o corpo para achar as Keys of Liberation. Antes de usá-las, faça o desvio da terceira bala se quiser completá-lo nesta campanha.'],
  ['b','Outside at Last','Do Lado de Fora','Leave Room 302 through its front door.','Saia do Quarto 302 pela porta da frente.','outside-302',['STORY','UNMISSABLE'],
    'Depois de buscar a terceira Silver Bullet, se estiver fazendo esse desvio, use as Keys of Liberation nas correntes da entrada. Atravesse a porta para iniciar Outside Room 302.'],
  ['b','Haunted Room','Quarto Assombrado','Witness your first haunting in Room 302.','Testemunhe a primeira assombração no Quarto 302.','rattling-windows',['SIDE QUEST'],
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
  ['b','Old Habits','Velhos Hábitos','Examine the toilet after the first completed Building World visit.','Examine o vaso sanitário do 302 logo após concluir a primeira visita a Building World.','toilet',['SIDE QUEST','MISSABLE'],
    'Ao voltar ao 302 após pegar a Chaos Placard, examine o vaso sanitário antes de entrar no portal de novo. Escolha investigar quando o jogo perguntar. A reação de Henry é a referência a Silent Hill 2.'],
  ['b','Richard’s Revolver','Revólver do Richard','Obtain Richard’s Revolver.','Obtenha o Richard’s Revolver.','richards-revolver',['SIDE QUEST'],
    'Na primeira visita ao Apartment World, pegue Apartment Keys no 105 e abra o apartamento 207. O revólver está na cadeira da sala de Richard.'],
  ['b','Pickaxe of Despair','Picareta do Desespero','Obtain the Pickaxe of Despair.','Obtenha a Pickaxe of Despair.','pickaxe-of-despair',['SIDE QUEST'],
    'Na revisita à floresta, siga a trilha noroeste de Wish House, na direção do lago. Pegue a Pickaxe of Despair no chão dentro da caverna. A Pickaxe of Hope do apartamento do passado tem outra função.'],
  ['b','A Brand-New Fear','Um Novo Medo','Start a game in A Brand-new Fear.','Comece uma partida em A Brand-New Fear.','brand-new-fear',['SIDE QUEST'],
    'Ao terminar a primeira campanha, salve os dados de conclusão. Volte à tela de título e carregue esse arquivo, depois escolha a dificuldade para iniciar a campanha que preserva os desbloqueáveis.'],
  ['b','Full Arsenal','Arsenal Completo','Start a game in All Weapons Mode.','Comece uma partida no All Weapons Mode.','all-weapons-mode',['SIDE QUEST'],
    'Depois de terminar One Weapon Mode com 10 estrelas, carregue o arquivo de conclusão e pressione para a esquerda no seletor de dificuldade. Selecione All Weapons Mode e entre no Subway para confirmar a seleção.'],
  ['b','She Can Handle Herself','Ela Sabe Se Defender','Equip Eileen with one of her weapons.','Entregue uma arma para Eileen usar.','equip-eileen',['SIDE QUEST'],
    'Recolha Eileen’s Bag no primeiro andar do hospital. Após encontrá-la no segundo andar, fique perto dela e equipe a bolsa pelo inventário. Também vale usar uma das outras armas exclusivas dela nas revisitas.'],
].map(([tier,title,portuguese,english,description,art,tags,walkthrough])=>({
  tier,title,portuguese,english,description,art,tags,walkthrough,
}));

const sh4TrophyOrder=[
  0,1,33,3,22,20,23,24,34,25,35,31,2,39,28,29,30,32,19,36,17,26,21,27,18,8,4,
  37,9,10,5,
  16,12,7,
  13,6,15,
  38,11,14,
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

const sh4Longplay = {id:'6dD03FaQ70Q',credit:'LongplayArchive · Spazbo4'};
const sh4Chapters = [
  ['Room 302',467,'Leia os dois primeiros memorandos e examine o buraco do banheiro.'],
  ['Subway World',979,'Passe pelas catracas, abra os vagões e recolha a Temptation Placard.'],
  ['Forest World',3437,'Leve leite a Jasper e use o baú do 302 para transportar a chave.'],
  ['Water Prison World',5377,'Pegue a Stun Gun antes de resolver o alinhamento final. No 302, feche a torneira da banheira e olhe pelo olho mágico.'],
  ['Building World',8117,'Pegue as duas primeiras espadas e a Rusty Axe. Examine o vaso ao voltar ao 302.'],
  ['Apartment World',10484,'Reúna os cinco papéis vermelhos, o revólver e a boneca para o baú.'],
  ['Hospital World',13151,'Pegue o memorando na recepção, encontre Eileen e prepare a saída pelo poço do elevador.'],
  ['Subway World (revisita)',15060,'Lave a moeda na pia do 302. Pegue a espada e a primeira Silver Bullet.'],
  ['Forest World (revisita)',17697,'Passe pelas 16 inscrições com Eileen e pegue a picareta na caverna noroeste.'],
  ['Water Prison World (revisita)',19822,'Leia a camisa na banheira do 302. Derrube DeSalvo e prenda-o para pegar a chave.'],
  ['Building World (revisita)',21852,'Resolva a sequência de objetos e consulte o memorando do bar antes de passar pelo teclado.'],
  ['Room 302 of the Past',23957,'Leia os diários, pegue a picareta e abra a parede no quarto atual. Volte ao hospital pela última bala antes de usar as chaves.'],
  ['Outside Room 302',24589,'Recolha a espada no 202 e o cordão no 105. Em A Brand-new Fear, confira o uniforme no 303.'],
  ['Walter Sullivan',27511,'Use o cordão e as oito lanças. Para salvar Eileen, derrote Walter antes que ela alcance a piscina.'],
];

function sh4ChapterVideo(index, title = sh4Chapters[index][0]) {
  return {...sh4Longplay,title,start:sh4Chapters[index][1]};
}

const sh4TrophyVideos = {
  2: sh4ChapterVideo(6,'Hospital World no PS2'),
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
  12: {
    id:'hQXupiLYLVI',
    title:'Rota de referência para 10 estrelas',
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
  17: {
    id:'9gWs2d5CnVs',
    title:'Como identificar as assombrações do Quarto 302',
    credit:'SalopianGamer',
  },
  19: sh4ChapterVideo(8,'Caminhos da floresta na segunda visita'),
  20: {
    id:'4NiI1zudqxQ',
    title:'Stun Gun — o giro das celas e o salto até a arma',
    credit:'Shortcut G.Station',
  },
  38: {
    id:'TjYcLYmrfMY',
    title:'Ranking, modos extras, trajes e armas',
    credit:'Namirukai 95’',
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
  'UNMISSABLE','TIME LIMITED','SIDE QUEST',
].map(label => [label,sh4TrophyOrder.filter(i => sh4TrophyData[i].tags.includes(label))]);

const sh4Roadmap = [
  ['First Playthrough: Escape & Exploration',
    'Jogue em Easy ou Normal. Na primeira metade, priorize a Stun Gun, o memorando do zelador após Water Prison e a interação com o vaso após Building World. Use os checklists para os 52 memorandos e as cinco espadas. Depois do hospital, mantenha Eileen perto, exorcize o 302 e complete as 16 leituras na floresta. Guarde a volta ao hospital para a terceira Silver Bullet nesta campanha, antes de usar as chaves. Salve Eileen e grave os dados de conclusão.',
    [1,33,3,22,20,23,24,34,25,35,31,2,39,28,29,30,32,19,36,17,26,21,27,18,8,4]],
  ['Second Playthrough: Mother & Nurse Eileen',
    'Carregue os dados de conclusão e pegue a Chainsaw perto do carro de Jasper na primeira floresta. No trecho Outside Room 302, pegue o uniforme no apartamento 303 e mantenha-o no inventário. Deixe a maior parte das assombrações ativa e salve Eileen para obter Mother. Continue a partir do novo arquivo de conclusão.',
    [37,9,10,5]],
  ['Third Playthrough: Hard, 10 Stars & 21 Sacraments',
    'Carregue o clear data em Hard normal. Mire em menos de duas horas, 52 memorandos, 120 abates e zero continues. Reserve até dois saves se estiver no ritmo dessas metas. Deixe o 302 assombrado e deixe Eileen chegar à piscina antes de derrotar Walter. O final 21 Sacraments libera a marca do final, e o ranking de 10 estrelas libera One Weapon Mode.',
    [16,12,7]],
  ['Fourth Playthrough: One Weapon Mode & Eileen’s Death',
    'Carregue o clear data de 10 estrelas, selecione One Weapon Mode em Hard e pegue a Rusty Axe no Subway. Repita a rota de ranking e exorcize prontamente as manifestações que aparecerem. Espere Eileen morrer antes de derrotar Walter. Salve o quarto final e a segunda nota de 10 estrelas. Se a limpeza do 302 tomar muito tempo neste modo, troque a ordem dos dois finais difíceis.',
    [13,6,15]],
  ['Bonus Run: All Weapons Mode & Equipment',
    'No mesmo clear data, selecione All Weapons Mode e marque Nurse para Eileen. Veja Cynthia com o figurino alternativo na primeira visita ao Subway. Se a Submachine Gun ainda faltar, avance até Apartment World e procure no balcão da cozinha do 102. A campanha pode parar assim que você marcar os objetivos restantes.',
    [38,11,14,0]],
];

const sh4Checklists = {
  8: ["Os 52 memorandos",[
    "First Letter · No chão junto à porta do 302.",
    "Book Scrap · Atrás da estante, na sala do 302.",
    "Red Diary - April 8 · No banco do motorista do carro de Jasper.",
    "Jasper's Memo Pad · Sob a porta do 302 após usar o portal para guardar a chave enferrujada.",
    "Holy Scripture Scrap · No tapete perto do fundo de Wish House.",
    "Exploration Memo · No chão do bloco de celas do 1F.",
    "Guard's Diary · Na parede à direita do portal no corredor do 1F.",
    "Waterwheel Room Plate Message · Na placa do B2, perto da borda da roda-d’água.",
    "Prison Diary · No móvel da cela das 4 horas do 3F. Pegue antes de girar o andar ou siga a cela após a rotação.",
    "1F Surveillance Room Report · Na mesa da sala de vigilância do 1F.",
    "2F Surveillance Room Report · Na mesa da sala de vigilância do 2F.",
    "Secret Number Memo · Na parede da sala de vigilância do 3F.",
    "Red Diary - April 4 · Sob a porta do 302 após sair da prisão.",
    "Red Diary - July 23 · Sob a porta do 302 após sair da prisão.",
    "Superintendent's Memo · No 302, feche a torneira da banheira e olhe pelo olho mágico. Depois leia o papel sob a porta.",
    "Bartender's Memo · No balcão do Bar Southfield, no B15.",
    "Mike's Diary · Na mesa da sala do 301.",
    "Joseph's Article · No quarto dos fundos do 301, perto da chave do zelador.",
    "Superintendent's Diary (Umbilical Cord) · No móvel ao lado da cama do 105.",
    "Red Diary - May 2 · Sob a porta do 302 ao voltar pelo portal em Apartment World.",
    "Red Diary - May 14 · Papel do 301. Passe-o pela porta do 302 e leia por dentro.",
    "Red Diary - May 20 · Papel do 105, na caixa junto às chaves. Passe-o pela porta do 302 e leia por dentro.",
    "Red Diary Scrap · Papel rasgado da mesma caixa no 105. Passe-o pela porta do 302 e leia por dentro.",
    "Red Diary Scrap (Cont.) · Papel da geladeira do 102. Passe-o pela porta do 302 e leia por dentro.",
    "Mike's Love Letter · Papel da camisa no 203. Passe-o pela porta do 302 e leia por dentro.",
    "Red Diary - July 13 · Sob a porta do 302 após concluir a visita aos apartamentos.",
    "Nurse's Memo · Na mesa da recepção do 1F, perto do começo do hospital.",
    "Red Diary - July 20 · Leve Eileen ao portal do banheiro do 1F. Ao voltar ao 302, leia o diário sob a porta.",
    "Red Diary - ??/?? · Ao lado da estante após ler o diário de 20 de julho.",
    "Red Diary - June 11 · Ao lado da estante após ler o diário de 20 de julho.",
    "Red Diary - June 14 · Ao lado da estante após ler o diário de 20 de julho.",
    "Red Diary - July 25 · Sob a porta do 302 no início da segunda visita ao metrô.",
    "Kid's Letter · Sob a porta do 302 no início da segunda visita ao metrô.",
    "Red Diary - July 17 · Sob a porta do 302 ao voltar para lavar a moeda suja.",
    "Jasper's Burned Memo · No chão diante das ruínas de Wish House.",
    "Wheelchair Doll Text · Examine a boneca sentada na cadeira de rodas em Wish House.",
    "Red Diary - July 18 · Sob a porta do 302 após iniciar a revisita à floresta.",
    "Descent Of The Holy Mother - The 21 Sacraments · No altar sob Wish House, depois do quebra-cabeça da boneca.",
    "Note From The Bloody Prisoner's Shirt · Pegue a camisa na sala de tortura e mergulhe-a na banheira do 302.",
    "Red Diary - July 28 · Sob a porta do 302 após iniciar a revisita à prisão.",
    "Reminisces · No chão, perto do começo da revisita a Building World.",
    "Red Diary - July 29 · Sobre o balcão do bar na segunda visita.",
    "Later Bartender's Memo · No chão diante da porta marcada 302, no fim da escada em espiral.",
    "Red Diary - August 7 · Sobre a mesa de centro do apartamento do passado.",
    "Superintendent's Diary (Man With The Coat) · Sobre a mesma mesa de centro do apartamento do passado.",
    "Old Picture Book · Na cômoda do quarto no apartamento do passado.",
    "Crimson Tome · Na mesa do quarto no apartamento do passado.",
    "Red Diary - August 2 · Na mesma mesa do quarto no apartamento do passado.",
    "Red Diary - August 3 · No chão do quarto no apartamento do passado.",
    "Red Diary - August 4 · Sob a porta do 302 atual após iniciar a segunda visita a Building World. Confira ao voltar ao 302.",
    "Red Diary - August 5 · Sob a porta do 302 atual após concluir a segunda visita a Building World.",
    "Joseph's Letter · Sobre uma caixa sob o buraco da lavanderia do 302 atual, após a cena do apartamento do passado."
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
    "1 de outubro · Nordeste, no toco perto do carro de Jasper.",
    "2 de outubro · Sudoeste, na pedra ao fundo do cemitério, junto às árvores.",
    "3 de outubro · Sudoeste, na pedra entre os túmulos do centro do cemitério.",
    "4 de outubro · Fim do nordeste, na pedra à direita do portão.",
    "5 de outubro · Fim do nordeste, na pedra à esquerda do portão.",
    "6 de outubro · Fim do nordeste, em um toco de árvore.",
    "13 de outubro · Penúltimo trecho do sudeste, no tronco de uma árvore.",
    "14 de outubro · Fim do sudeste, na pedra à esquerda do portão.",
    "15 de outubro · Pátio de Wish House, na laje junto ao portão sudoeste.",
    "16 de outubro · Fim do sudeste, na pedra à direita do portão.",
    "17 de outubro · Fim do sudeste, na árvore perto do portal.",
    "18 de outubro · Ruínas de Wish House, na laje a leste, no lado sul.",
    "21 de outubro · Fim do noroeste, na placa da cerca à beira do lago.",
    "28 de outubro · Fim do noroeste, na lápide perto do portal do lago.",
    "10 de fevereiro · Fim do noroeste, na lápide da margem sul do lago.",
    "17 de março · Ruínas de Wish House, na pedra a leste, no lado norte.",
  ]],
};

const sh4MemoGroups = [
  ['Room 302 e Subway',0,2],
  ['Forest World',2,5],
  ['Water Prison World',5,15],
  ['Building World',15,16],
  ['Apartment World',16,26],
  ['Hospital World',26,31],
  ['Subway World (revisita)',31,34],
  ['Forest World (revisita)',34,38],
  ['Water Prison World (revisita)',38,40],
  ['Building World (revisita)',40,42],
  ['Room 302 of the Past e preparação final',42,52],
];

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
  const rows = items.map((item,index) => {
    const key = `${i}-${index}`;
    return `<label class="guide-check"><input type="checkbox" data-sh4-check="${key}" ${saved[key]?'checked':''}> ${esc(item)}</label>`;
  });
  const content = i === 8
    ? sh4MemoGroups.map(([chapter,start,end]) => `<details class="guide-checklist"><summary>${esc(chapter)} · ${end-start}</summary>${rows.slice(start,end).join('')}</details>`).join('')
    : rows.join('');
  return `<details class="guide-checklist" lang="pt-BR">
    <summary>${esc(label)}</summary>
    ${content}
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
    <div class="guide-intro"><p>Platina personalizada para a versão original de PS2, com spoilers. Faça quatro campanhas completas no mesmo clear data e comece uma quinta para os bônus. Os quatro finais e os dois rankings de 10 estrelas podem ser combinados nessa rota. A estimativa considera as revisitas e os colecionáveis.</p></div>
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
    <div class="guide-intro">
      <h3 lang="en">10-Star Route</h3>
      <p>Use Hard, menos de duas horas, 120 abates, 52 memorandos e zero continues como metas. Assim, sobram dois saves. Pontos práticos são depois de abrir caminho no hospital e no 302 logo antes de sair para o trecho final. Se estiver acima de duas horas, a margem para saves diminui. Confira a pontuação na referência de ranking.</p>
      <h3 lang="en">Eileen &amp; Room 302</h3>
      <p>Forneça espaço e tempo para Eileen alcançar portas e escadas. Se ela estiver ficando para trás, retire sua arma para evitar que pare para lutar. No 302, deixe o rádio ligado e exorcize as manifestações assim que as identificar nas campanhas de Escape e Eileen’s Death.</p>
    </div>
    <div class="guide-intro sh4-endings">
      <h3 lang="en">Chapter Walkthrough</h3>
      <table>
        <thead lang="en"><tr><th scope="col">Chapter</th><th scope="col">What to check</th><th scope="col">Video</th></tr></thead>
        <tbody>${sh4Chapters.map(([chapter,start,hint]) => `<tr>
          <th scope="row" lang="en">${esc(chapter)}</th><td>${esc(hint)}</td>
          <td><a href="https://www.youtube.com/watch?v=${sh4Longplay.id}&amp;t=${start}" target="_blank" rel="noopener" aria-label="Vídeo de ${esc(chapter)}">Assistir</a></td>
        </tr>`).join('')}</tbody>
      </table>
    </div>
    <div class="guide-intro"><h3 lang="en">Walkthrough &amp; References</h3></div>
    <ul class="sh4-references">
      <li><a href="https://www.silenthillmemories.net/sh4/speed_walkthrough_en.htm" lang="en">10-Star Route and 52 Memos in Order</a></li>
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
    <div class="crumb">${guide?'<a href="#guide-catalog" data-page="guide-catalog">Guides</a>':'<a href="#games" data-page="games">Games</a>'} ❯ ${game.name}${guide?' ❯ Trophy Guide':''}</div>
    <div class="tabs"><button ${sh4TrophyRoute} class="${guide?'':'active'}">Trophies</button><button ${game.route} class="${guide?'active':''}">Trophy Guide</button></div>
  </div>
  <div class="gamegrid ${guide?'guide-layout sh4-guide-layout':''}">
    <div class="sh4-main">
      ${guide?sh4GuideContent(earned):gameGuideShortcut('sh4')}
      <section class="guidebox">
        <h2 class="heading">${guide?'Trophy Details':game.name+' · Trophies'}</h2>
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
