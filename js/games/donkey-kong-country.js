// Donkey Kong Country (SNES, 1994) — custom trophy list and guide.
const dkcFullVideo = '_8P8tRdM1s0';
const dkcBonusVideo = 'EXLsfqxVIh0';
const dkcBonusWorlds = [
  ['Kongo Jungle',[
    ['Jungle Hijinxs',68,[[9,'Parede depois da letra N, no trecho de Rambi'],[22,'Parede abaixo da letra G']]],
    ['Ropey Rampage',172,[[41],[63]]],
    ['Reptile Rumble',303,[[85],[105],[120]]],
    ['Coral Capers',397,[]],
    ['Barrel Cannon Canyon',627,[[140],[149]]],
  ]],
  ['Monkey Mines',[
    ['Winky’s Walkway',779,[[170,'Salte do Necky para o canhão acima dele']]],
    ['Mine Cart Carnage',836,[]],
    ['Bouncy Bonanza',931,[[180,'Parede direita abaixo do par de Zingers'],[231,'Canhão alto depois da letra G, alcançável com Winky ou pneu']]],
    ['Stop & Go Station',1048,[[244,'Use o barril depois do checkpoint na parede direita'],[266,'Empurre o pneu para a coluna de três bananas']]],
    ['Millstone Mayhem',1169,[[280,'Canhão acima da entrada, usando o pneu'],[294,'Canhão por cima da terceira roda de pedra'],[317,'Parede quebrável adiante nas ruínas']]],
  ]],
  ['Vine Valley',[
    ['Vulture Culture',1494,[[343],[370],[387]]],
    ['Tree Top Town',1627,[[403],[427]]],
    ['Forest Frenzy',1753,[[442],[472]]],
    ['Temple Tempest',1903,[[514],[524]]],
    ['Orang-utan Gang',2112,[[564],[613],[635],[649],[665]]],
    ['Clam City',2445,[]],
  ]],
  ['Gorilla Glacier',[
    ['Snow Barrel Blast',2609,[[679],[705],[730]]],
    ['Slipslide Ride',2761,[[744],[769],[789]]],
    ['Ice Age Alley',3097,[[812],[833]]],
    ['Croctopus Chase',3197,[]],
    ['Torchlight Trouble',3472,[[851],[868]]],
    ['Rope Bridge Rumble',3650,[[904,'Desça no canhão visível no segundo vão'],[919,'Use o segundo pneu depois da placa para alcançar a banana alta']]],
  ]],
  ['Kremkroc Industries, Inc.',[
    ['Oil Drum Alley',3795,[[935,'Revele a TNT abaixo da corda inicial e exploda o primeiro tambor'],[957,'Revele a TNT no chão abaixo do desnível e abra a parede esquerda'],[975,'No segundo bônus, alinhe três bananas simples e salte junto à parede direita com o barril'],[1025,'Depois do checkpoint, use Rambi ou um barril na parede perto do tambor suspenso']]],
    ['Trick Track Trek',3982,[[1038,'Salte para o canhão depois de a primeira plataforma parar'],[1059,'Procure a abertura acima do trecho da segunda plataforma'],[1093,'Desça para a plataforma perto do último Manky Kong']]],
    ['Elevator Antics',4241,[[1109,'Use a segunda corda para saltar de volta para cima à esquerda'],[1135,'Salte da última corda do trio para a plataforma alta à direita'],[1147,'Desça no último elevador abaixo do piso da saída']]],
    ['Poison Pond',4424,[]],
    ['Mine Cart Madness',4622,[[1164,'Acesse o trilho alto pela corda e salte no intervalo entre bananas'],[1178,'Depois da letra N, salte do carrinho para o pneu e depois para o canhão'],[1193,'Use os pneus abaixo da última descida para chegar ao barril']]],
    ['Blackout Basement',4754,[[1210],[1228]]],
  ]],
  ['Chimp Caverns',[
    ['Tanked Up Trouble',4953,[[1265,'Ignore o primeiro combustível e caia junto à primeira subida do trilho']]],
    ['Manic Mincers',5134,[[1290,'Depois do checkpoint, abra a parede direita do poço com Krusha'],[1311,'Use a TNT que fica acima da passagem da letra G para abrir a parede adiante']]],
    ['Misty Mine',5281,[[1337,'Na última corda, desça até a abertura junto à parede direita'],[1355,'Depois dos tambores, leve a TNT para abrir a parede do desvio']]],
    ['Loopy Lights',5398,[[1374,'Caia no primeiro vão para alcançar o barril'],[1385,'Pegue o barril depois do Necky e abra a parede direita']]],
    ['Platform Perils',5538,[[1411,'Na primeira plataforma com seta, caia à esquerda para achar outra abaixo'],[1440,'No fim, volte pela plataforma abaixo da saída para alcançar o barril']]],
  ]],
];

const dkcBossVideos = [
  ['Very Gnawty’s Lair',748],['Necky’s Nuts',1455],['Bumble B. Rumble',2547],
  ['Really Gnawty Rampage',3754],['Boss Dumb Drum',4885],['Necky’s Revenge',5811],
  ['Gang-Plank Galleon',5857],
];

function dkcVideoLink(id,start,label,description=label) {
  return `<a href="https://www.youtube.com/watch?v=${id}&amp;t=${start}s" target="_blank" rel="noopener" aria-label="${esc(description)}">${esc(label)}</a>`;
}

const dkcSecretsTip = world => `Abra o checklist de ${world} e acompanhe cada entrada pelo trecho de vídeo. Basta entrar na sala para somar ao save. Ao sair da fase, confira a exclamação no mapa, depois grave em Candy.`;

const dkcTrophyData = [
  ['p','Kong of the Jungle','Rei da Selva','Earn every other trophy.','Obtenha todos os outros troféus.','crown-gold',[],
    'A platina aparece automaticamente ao marcar os outros 24 troféus. Confira o arquivo de 101% e os desafios adicionais da lista.'],
  ['b','Gnawty Problem','Problema Roedor','Defeat Very Gnawty, the boss of Kongo Jungle.','Derrote Very Gnawty, o chefe de Kongo Jungle.','boss-gnawty',['STORY'],
    'O castor gigante pula pela arena e fica vulnerável ao aterrissar. Pule na cabeça dele quando ele parar. Cada acerto o deixa mais rápido; espere o pulo terminar antes de atacar.'],
  ['b','Beak Breaker','Bico Quebrado','Defeat Master Necky, the boss of Monkey Mines.','Derrote Master Necky, o chefe de Monkey Mines.','boss-necky',['STORY'],
    'A cabeça do abutre sai da parede e cospe nozes. Use o pneu para alcançar a altura dela e pule na cabeça quando ela se esticar para fora. Desvie das nozes entre um ataque e outro.'],
  ['b','Queen of the Hive','Rainha da Colmeia','Defeat Queen B., the boss of Vine Valley.','Derrote Queen B., a chefe de Vine Valley.','boss-queen-b',['STORY'],
    'Jogue um barril quando Queen B. estiver amarela. Depois do impacto, desvie dela enquanto estiver vermelha e volte a atirar quando a cor normal retornar.'],
  ['b','Thin Ice','Gelo Fino','Defeat Really Gnawty, the boss of Gorilla Glacier.','Derrote Really Gnawty, o chefe de Gorilla Glacier.','boss-gnawty-ice',['STORY'],
    'Depois de cada acerto, afaste-se e espere a série de saltos altos terminar. Ele aumenta a sequência conforme a luta avança. Acerte a cabeça quando Really Gnawty voltar aos saltos baixos.'],
  ['b','Drum Solo','Solo de Tambor','Defeat Dumb Drum, the boss of Kremkroc Industries Inc.','Derrote Dumb Drum, o chefe de Kremkroc Industries Inc.','boss-drum',['STORY'],
    'O tambor tenta esmagar você e solta inimigos em ondas. Desvie das batidas e elimine as cinco duplas de inimigos. Use Donkey Kong para pisar nos Klumps e ataque os Armys quando eles saírem da posição enrolada. No SNES, o tambor cai sozinho depois da última dupla.'],
  ['b','Old Bird','Ave Veterana','Defeat Master Necky Snr., the boss of Chimp Caverns.','Derrote Master Necky Snr., o chefe de Chimp Caverns.','boss-necky-snr',['STORY'],
    'Funciona como Master Necky, mas o abutre cospe nozes em sequência mais rápida e em ângulos diferentes. Pule na cabeça dele quando ela sair da parede e espere a rajada de nozes passar.'],
  ['g','Banana Hoard','Tesouro de Bananas','Defeat King K. Rool aboard Gang-Plank Galleon.','Derrote King K. Rool a bordo do Gang-Plank Galleon.','boss-krool',['STORY'],
    'Pule na cabeça de K. Rool depois que a coroa sair voando e desvie das corridas e saltos dele. Não largue o controle quando os créditos aparecerem no meio da luta: o confronto continua logo depois. Recupere a pilha de bananas para concluir.'],
  ['b','Jungle Secrets','Segredos da Selva','Find every bonus room in Kongo Jungle.','Encontre todas as salas bônus de Kongo Jungle.','map-1',['COLLECTABLE'],dkcSecretsTip('Kongo Jungle')],
  ['b','Mine Secrets','Segredos da Mina','Find every bonus room in Monkey Mines.','Encontre todas as salas bônus de Monkey Mines.','map-2',['COLLECTABLE'],dkcSecretsTip('Monkey Mines')],
  ['b','Valley Secrets','Segredos do Vale','Find every bonus room in Vine Valley.','Encontre todas as salas bônus de Vine Valley.','map-3',['COLLECTABLE'],dkcSecretsTip('Vine Valley')],
  ['b','Glacier Secrets','Segredos da Geleira','Find every bonus room in Gorilla Glacier.','Encontre todas as salas bônus de Gorilla Glacier.','map-4',['COLLECTABLE'],dkcSecretsTip('Gorilla Glacier')],
  ['b','Factory Secrets','Segredos da Fábrica','Find every bonus room in Kremkroc Industries Inc.','Encontre todas as salas bônus de Kremkroc Industries Inc.','map-5',['COLLECTABLE'],dkcSecretsTip('Kremkroc Industries Inc.')],
  ['b','Cavern Secrets','Segredos da Caverna','Find every bonus room in Chimp Caverns.','Encontre todas as salas bônus de Chimp Caverns.','map-6',['COLLECTABLE'],dkcSecretsTip('Chimp Caverns')],
  ['g','One Hundred and One','Cento e Um','Reach 101% completion on a save file.','Alcance 101% de conclusão num arquivo de save.','percent-101',['COLLECTABLE'],
    'O total vem de 33 fases, 67 bônus e da vitória contra K. Rool. Confira “!” nas fases com bônus e grave em Candy antes de verificar o arquivo. As fichas de animais e as letras KONG rendem vidas e têm troféus próprios.'],
  ['s','The KONG Route','A Rota de KONG','Collect all four KONG letters in each of Kongo Jungle’s five stages.','Colete as quatro letras KONG em cada uma das cinco fases de Kongo Jungle.','kong-letters-gold',['COLLECTABLE'],
    'Pegue as quatro letras na mesma passagem por cada fase e marque no checklist. Use os vídeos de Kongo Jungle abaixo para conferir a rota. Coral Capers tem quatro letras mesmo sem bônus de fase.'],
  ['b','Friends of the Jungle','Amigos da Selva','Ride Rambi, Enguarde, Winky and Expresso.','Monte em Rambi, Enguarde, Winky e Expresso.','token-rambi',['SIDE QUEST'],
    'Abra as caixas de Rambi em Jungle Hijinxs, de Enguarde em Coral Capers e de Winky em Winky’s Walkway. A caixa de Expresso fica em um bônus de Temple Tempest.'],
  ['b','Light Bearer','Luz no Escuro','Finish Torchlight Trouble with Squawks lighting the way.','Termine Torchlight Trouble com Squawks iluminando o caminho.','token-squawks',['SIDE QUEST'],
    'Em Gorilla Glacier, abra a caixa de Squawks no começo de Torchlight Trouble. O papagaio segue os Kongs segurando uma lanterna. Mantenha-se perto da luz e chegue ao fim da fase com ele.'],
  ['s','Full Menagerie','Zoológico Completo','Enter the animal bonus stages of Rambi, Expresso, Enguarde and Winky.','Entre nas fases bônus de animal de Rambi, Expresso, Enguarde e Winky.','tokens-all',['MINIGAME'],
    'Ao pegar a terceira ficha do mesmo animal, você é levado ao minigame correspondente. Registre as quatro visitas no checklist. Procure as fichas nos percursos alternativos e nos prêmios dos bônus.'],
  ['b','Barrel Blaster','Canhão de Barril','Clear Barrel Cannon Canyon.','Conclua Barrel Cannon Canyon.','barrel-cannon',['STORY'],
    'A última fase de Kongo Jungle exige pulos de barril em barril. Os barris com estrela disparam sozinhos; nos demais, aperte o botão quando o barril apontar para o próximo.'],
  ['b','Off the Rails','Fora dos Trilhos','Clear Mine Cart Carnage.','Conclua Mine Cart Carnage.','mine-cart',['STORY'],
    'Em Monkey Mines, o carrinho segue sozinho; você só pula. Pule nos buracos dos trilhos e por cima dos carrinhos dos Krash. Decore o ritmo dos saltos.'],
  ['s','Lights Out','Apagão','Clear Blackout Basement.','Conclua Blackout Basement.','lights-out',['STORY'],
    'Em Kremkroc Industries Inc., as luzes apagam e acendem em intervalos. Pare quando ficar escuro e avance só com a luz acesa. Memorize a posição das plataformas antes de cada apagão.'],
  ['s','Stop and Go','Pare e Siga','Clear Stop & Go Station.','Conclua Stop & Go Station.','stop-go',['STORY'],
    'Em Monkey Mines, os Rockkrocs são invencíveis enquanto correm. Acerte os barris de Stop & Go para deixá-los no vermelho e passe enquanto estão parados.'],
  ['s','Perilous Platforms','Plataformas Perigosas','Clear Platform Perils.','Conclua Platform Perils.','platform',['STORY'],
    'A última fase de Chimp Caverns usa plataformas que caem pouco depois de você subir. Mantenha o movimento constante e pule logo para a próxima.'],
  ['g','Untouchable','Intocável','Defeat King K. Rool without getting hit.','Derrote King K. Rool sem levar nenhum acerto.','shield',['DIFFICULTY SPECIFIC'],
    'Entre na luta com os dois Kongs e vença sem perder nenhum deles. Aprenda o padrão das corridas, dos saltos e das balas de canhão da fase final da luta. Se levar um acerto, reinicie a tentativa ou volte à luta pelo mapa assim que ela estiver disponível. Os créditos falsos ainda fazem parte da tentativa.'],
];

const dkcTrophyRecords = dkcTrophyData.map(([tier,title,portuguese,english,description,art,tags,walkthrough])=>({tier,title,portuguese,english,description,art,tags,walkthrough}));

const dkcTrophyOrder = [0,16,19,1,8,15,20,22,2,9,3,10,17,4,11,21,5,12,23,6,13,18,7,14,24];

const donkeyKongCountry = {
  id: 'dkc',
  name: 'Donkey Kong Country',
  title: 'Donkey Kong Country Trophy Guide',
  platform: 'SNES',
  platformName: 'Super Nintendo',
  route: 'data-page="dkc-guide"',
  hash: 'donkey-kong-country-guide',
  coverPath: 'assets/covers/donkey-kong-country-cover.webp',
  cover: () => `<div class="cover dkc-cover"><img src="${donkeyKongCountry.coverPath}" alt=""></div>`,
  difficulty: '5/10',
  playthroughs: 1,
  hours: 15,
  storageKey: 'retroprofiles-dkc-v2',
  trophies: dkcTrophyRecords.map(({tier,title,description,walkthrough}) => [tier,title,description,walkthrough]),
};

const dkcTrophyRoute = 'data-page="dkc-trophies"';

function dkcTrophyBadge(i) {
  const {art} = dkcTrophyRecords[i];
  return `<span class="sh4-trophy-art dkc-trophy-art" data-art="${art}"><img src="assets/dkc-trophy-art/${art}.webp" alt="" loading="lazy"></span>`;
}

const dkcTrophyListText = {
  en: dkcTrophyRecords.map(({english}) => english),
  pt: dkcTrophyRecords.map(({portuguese}) => portuguese),
  secrets: [7,24],
};

const dkcTrophyVideos = Object.fromEntries(dkcBossVideos.map(([title,start],i)=>[
  i+1,{id:dkcFullVideo,start,title,credit:'ModernXP (SNES)'},
]));
Object.assign(dkcTrophyVideos,{
  12:{id:dkcBonusVideo,start:975,title:'Oil Drum Alley — a sala dentro da sala',credit:'Dark Lord Chaos'},
  14:{id:dkcBonusVideo,title:'As entradas dos bônus',credit:'Dark Lord Chaos'},
  24:{id:dkcFullVideo,start:5857,title:'King K. Rool sem dano',credit:'ModernXP'},
});

function dkcProgress() {
  let saved = [];
  try {
    saved = JSON.parse(localStorage.getItem(donkeyKongCountry.storageKey) || '[]');
  } catch {}
  const total = donkeyKongCountry.trophies.length;
  const done = new Set(Array.isArray(saved) ? saved.filter(i => Number.isInteger(i) && i > 0 && i < total) : []);
  if (done.size === total - 1) done.add(0);
  return done;
}

function dkcListEntry() {
  const game = donkeyKongCountry;
  return `<div class="entry">${game.cover()}<div class="entrytext"><a ${dkcTrophyRoute}>${game.name}</a><br><span class="platform">${game.platform}</span></div>${guideTrophySummary(game.trophies)}</div>`;
}

const dkcTrophyGroups = ['STORY','COLLECTABLE','SIDE QUEST','MINIGAME','DIFFICULTY SPECIFIC']
  .map(label => [label,dkcTrophyOrder.filter(i => dkcTrophyRecords[i].tags.includes(label))]);

const dkcRoadmap = [
  ['Kongo Jungle and Monkey Mines',
    'Pegue Rambi e Enguarde em Kongo Jungle e procure Winky no começo de Monkey Mines. Se quiser pegar as letras sem revisitar Kongo Jungle, use o checklist desde Jungle Hijinxs. Em Bouncy Bonanza, a sala da caixa de Winky ajuda a alcançar o último canhão. Anote as entradas feitas e salve em Candy.',
    [16,19,8,15,1,20,22,9,2]],
  ['Vine Valley and Gorilla Glacier',
    'Use Expresso para alcançar os desvios de Orang-utan Gang e abra a caixa de Squawks em Torchlight Trouble. Nas fases de neve, espere o canhão apontar antes de disparar e use os vídeos para identificar os atalhos que pulam salas.',
    [10,3,17,11,4]],
  ['Kremkroc Industries and Chimp Caverns',
    'Em Oil Drum Alley, prepare Diddy e faça a sequência das três bananas simples. Em Tanked Up Trouble, deixe a primeira plataforma cair de propósito para a sala escondida. Termine os bônus pendentes dos mundos e registre as quatro salas especiais de animais.',
    [12,21,5,13,23,6,18]],
  ['Gang-Plank Galleon and 101%',
    'Vença King K. Rool, mantendo o controle durante os créditos falsos. Dá para combinar a vitória inicial e a luta sem dano. Se faltar algum bônus, volte de Funky, confira o “!” nas fases com salas e salve em Candy antes de confirmar o 101%.',
    [7,24,14,0]],
];

const dkcChecklists = Object.fromEntries([
  ...dkcBonusWorlds.map(([world,levels],i)=>[8+i,[world,levels.flatMap(([level,,rooms])=>
    rooms.map(([start,landmark],j)=>[`${level} · Bônus ${j+1}${landmark?' — '+landmark:''}`,dkcBonusVideo,start])
  )]]),
  [14,['Contagem do arquivo', ['33 fases normais concluídas','67 salas bônus visitadas','King K. Rool derrotado','101% confirmado após salvar em Candy']]],
  [15,['As cinco fases de Kongo Jungle',dkcBonusWorlds[0][1].map(([level,start])=>[level,dkcFullVideo,start])]],
  [16,['Amigos encontrados',['Rambi — Jungle Hijinxs','Enguarde — Coral Capers','Winky — Winky’s Walkway','Expresso — Temple Tempest']]],
  [18,['Minigames de animais visitados',['Rambi','Expresso','Enguarde','Winky']]],
]);

const dkcChecklistKey = 'retroprofiles-dkc-guide-v2';

function dkcChecklistState() {
  try {
    const saved = JSON.parse(localStorage.getItem(dkcChecklistKey));
    if (saved && typeof saved === 'object' && !Array.isArray(saved)) return saved;
  } catch {}
  return {};
}

function dkcChecklist(i) {
  if (!dkcChecklists[i]) return '';
  const [label,items] = dkcChecklists[i];
  const saved = dkcChecklistState();
  return `<details class="guide-checklist" lang="pt-BR">
    <summary>${esc(label)}</summary>
    ${items.map((item,index) => {
      const [text,id,start] = Array.isArray(item)?item:[item];
      const key = `${i}-${index}`;
      const checkbox = `<label class="guide-check"><input type="checkbox" data-dkc-check="${key}" ${saved[key]?'checked':''}> ${esc(text)}</label>`;
      return id ? `<div class="dkc-check-with-video">${checkbox}${dkcVideoLink(id,start,'Vídeo',`Ver no vídeo: ${text}`)}</div>` : checkbox;
    }).join('')}
  </details>`;
}

const dkcGuideSections = [
  ['dkc-overview','Overview'],
  ['dkc-roadmap','Roadmap'],
  ['dkc-strategies','Tips & Strategies'],
];

let dkcHideEarned = false;
let dkcActiveSection = 'dkc-overview';

function dkcTrophyLink(i, earned) {
  const [tier,name] = donkeyKongCountry.trophies[i];
  return `<a class="${tier}" lang="en" href="#dkc-trophy-${i}" data-dkc-earned="${earned.has(i)}">${cup(tier,true)}${name}</a>`;
}

function dkcStageCards(ids, earned) {
  return `<div class="guide-cards">${ids.map(i => {
    const [tier,name,description] = donkeyKongCountry.trophies[i];
    return `<div class="guide-card ${earned.has(i)?'earned':''}" data-dkc-earned="${earned.has(i)}">
      ${dkcTrophyBadge(i)}
      <a href="#dkc-trophy-${i}"><span class="${tier}" lang="en">${name}</span><small>${description}</small></a>
    </div>`;
  }).join('')}</div>`;
}

function dkcGuideContent(earned) {
  return `<section id="dkc-overview" tabindex="-1" class="guidebox" lang="pt-BR">
    <h2 class="heading" lang="en">Overview</h2>
    ${guideOverviewMetrics(donkeyKongCountry)}
    <div class="guide-tags" lang="en">${dkcTrophyGroups.map(([label,ids]) =>
      `<div class="guide-tagrow">${guideTagBadge(label)}<div>${ids.map(i => dkcTrophyLink(i,earned)).join('')}</div></div>`
    ).join('')}</div>
    <div class="guide-intro"><p>Platina personalizada para o SNES em uma campanha. Os 101% correspondem às 33 fases, às 67 salas bônus e à vitória final. Use o checklist de cada mundo para abrir o vídeo na entrada de cada sala.</p></div>
  </section>
  <section id="dkc-roadmap" tabindex="-1" class="guidebox" lang="pt-BR">
    <h2 class="heading" lang="en">Roadmap</h2>
    ${dkcRoadmap.map(([title,description,ids],stage) => `<section class="guide-stage">
      <h2 lang="en">Stage ${stage+1}: ${esc(title)}</h2>
      <p>${description}</p>
      ${dkcStageCards(ids,earned)}
    </section>`).join('')}
  </section>
  <section id="dkc-strategies" tabindex="-1" class="guidebox" lang="pt-BR">
    <h2 class="heading" lang="en">Tips &amp; Strategies</h2>
    <div class="guide-intro">
      <p><strong>Como o jogo conta os bônus.</strong> Entre na sala e use o mapa para conferir o “!” nas fases que têm bônus. Você pode sair sem ganhar o prêmio. A sala da caixa de Winky em Bouncy Bonanza e a passagem aberta da letra G em Manic Mincers ficam fora da contagem.</p>
      <p><strong>Oil Drum Alley.</strong> No segundo bônus, alinhe três bananas individuais, evitando os cachos. Pegue o barril de madeira com Diddy e pule encostado à parede direita segurando-o à frente. Se o jogo devolver você à fase antes da entrada, volte e tente de novo.</p>
      <p><strong>Revisitas e salvamento.</strong> Use Funky para voltar a mundos anteriores e Candy para guardar o progresso. Nas fases já concluídas, Start seguido de Select retorna ao mapa. Ter os dois Kongs ajuda nas revisitas, pois Diddy carrega barris à frente e Rambi quebra algumas paredes.</p>
      <p><strong>Salto de rolamento.</strong> Comece o rolamento na plataforma e pule logo depois de sair da beirada. Isso dá alcance extra para atravessar vãos ou voltar depois de pegar itens abaixo.</p>
    </div>
    <div class="guide-intro sh4-endings">
      <table>
        <thead><tr><th scope="col">World</th><th scope="col">Stages</th><th scope="col">Bonus Rooms</th><th scope="col">Video</th></tr></thead>
        <tbody>${dkcBonusWorlds.map(([world,levels],i)=>`<tr><th scope="row">${esc(world)}</th><td>${levels.length}</td><td>${levels.reduce((count,[,,rooms])=>count+rooms.length,0)}</td><td>${dkcVideoLink(dkcFullVideo,levels[0][1],'Watch',world)} · ${dkcVideoLink(dkcFullVideo,dkcBossVideos[i][1],'Boss',dkcBossVideos[i][0])}</td></tr>`).join('')}</tbody>
      </table>
    </div>
    <div class="guide-intro">
      <details class="guide-checklist">
        <summary>Vídeos das 33 fases</summary>
        ${dkcBonusWorlds.map(([world,levels])=>`<section><h4>${esc(world)}</h4>
          <ul>${levels.map(([level,start,rooms])=>`<li>${dkcVideoLink(dkcFullVideo,start,level)} · ${rooms.length===1?'1 bônus':rooms.length+' bônus'}</li>`).join('')}</ul>
        </section>`).join('')}
      </details>
    </div>
    <div class="guide-intro"><p><a href="https://gamefaqs.gamespot.com/snes/588282-donkey-kong-country/faqs/5450" target="_blank" rel="noopener">FAQ de salas bônus</a> · <a href="https://speeddemosarchive.com/DonkeyKongCountry.html" target="_blank" rel="noopener">Contagem dos 101%</a> · <a href="https://www.youtube.com/watch?v=${dkcFullVideo}" target="_blank" rel="noopener">Longplay SNES por ModernXP</a></p></div>
  </section>`;
}

function dkcSidebar(game, earned, completion) {
  const total = game.trophies.length;
  const totalPoints = game.trophies.reduce((sum,[tier]) => sum + tierPoints[tier],0);
  const wide = window.matchMedia?.('(min-width: 821px)').matches;
  return `<aside class="sh4-sidebar guide-side" aria-label="Donkey Kong Country guide sidebar">
    <section class="guidebox sh4-game-card">
      <div class="sh4-sidebar-art dkc-sidebar-art"><img src="${game.coverPath}" alt="${game.name} (SNES)"></div>
      <div class="sh4-game-meta">
        <span class="platform">${game.platform}</span>
        <div>${medals(false,game.trophies)}<br><small>${total} Trophies · ${totalPoints.toLocaleString('en-US')} Points</small></div>
      </div>
    </section>
    <section class="guidebox sh4-progress" aria-labelledby="dkc-progress-title">
      <h2 id="dkc-progress-title" class="heading">Progress</h2>
      <div class="guide-options">
        <b>${earned.size} / ${total} earned · ${completion}%</b>
        <div class="progress" role="progressbar" aria-label="Trophies earned" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${earned.size}"><div class="fill" style="width:${completion}%"></div></div>
        <label><input type="checkbox" id="dkc-hide-earned" ${dkcHideEarned?'checked':''}> Hide earned trophies</label>
        <small>Custom trophies · Local progress</small>
      </div>
    </section>
    <details class="guidebox sh4-guide-contents dkc-guide-contents" ${wide?'open':''}>
      <summary class="heading">Guide Contents</summary>
      <div class="guide-index">
        ${dkcGuideSections.map(([id,label]) => `<a href="#${id}">${label}</a>`).join('')}
        ${dkcTrophyOrder.map(i => dkcTrophyLink(i,earned)).join('')}
      </div>
    </details>
  </aside>`;
}

function bindDkcGuide(main) {
  const hide = $('dkc-hide-earned');
  function applyFilters() {
    main.querySelectorAll('[data-dkc-earned="true"]').forEach(item => { item.hidden = dkcHideEarned; });
    main.querySelectorAll('.guide-tagrow,.guide-cards').forEach(group => {
      group.hidden = !group.querySelector('[data-dkc-earned]:not([hidden])');
    });
  }
  function highlight() {
    main.querySelectorAll('.dkc-guide-contents a').forEach(link => {
      const active = link.hash === '#' + dkcActiveSection;
      link.classList.toggle('active',active);
      if (active) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
  }
  hide.onchange = () => { dkcHideEarned = hide.checked; applyFilters(); };
  main.querySelectorAll('[data-dkc-check]').forEach(input => {
    input.onchange = () => {
      const saved = dkcChecklistState();
      const key = input.dataset.dkcCheck;
      if (input.checked) saved[key] = true;
      else delete saved[key];
      localStorage.setItem(dkcChecklistKey,JSON.stringify(saved));
    };
  });
  main.querySelectorAll('a[href^="#dkc-"]').forEach(link => {
    link.onclick = event => {
      const target = $(link.hash.slice(1));
      if (!target || target.hidden) return;
      event.preventDefault();
      dkcActiveSection = target.id;
      highlight();
      target.focus({preventScroll:true});
      target.scrollIntoView({block:'start'});
    };
  });
  applyFilters();
  highlight();
}

function renderDonkeyKongCountry(main) {
  const guide = page === 'dkc-guide';
  const game = donkeyKongCountry;
  const earned = dkcProgress();
  const total = game.trophies.length;
  const completion = Math.floor(earned.size / total * 100);
  const stats = [[1,'Game owners (local)'],['—','Recent players'],[Number(earned.has(0)),'Platinum achievers (local)'],[completion+'%','Your completion'],[earned.size,'Trophies earned (local)'],[Number(earned.has(0)),'100% completed (local)']];
  $('stats').innerHTML = stats.map(([value,label]) => `<div class="stat"><b>${value}</b><small>${label}</small></div>`).join('');
  const rows = dkcTrophyOrder.map(i => {
    const [tier,name,description,walkthrough] = game.trophies[i];
    const complete = earned.has(i);
    const header = `<div class="icon sh4-trophy-icon">${dkcTrophyBadge(i)}</div>
      <div class="entrytext">${guide?`<h3 lang="en">${name}</h3>`:`<b>${name}</b>`}<p lang="pt-BR">${description}</p></div>
      ${guide?'':'<div class="rarity">—<small>No rarity data</small></div>'}
      <button class="tierbutton" data-dkc-i="${i}" ${i===0?'disabled':''} aria-label="${i===0?'Automatic platinum':(complete?'Unmark ':'Mark ')+name}">
        ${cup(tier)}<small>${complete?'Earned':i===0?'Auto':'Mark'}</small>
      </button>`;
    if (!guide) return `<div id="dkc-trophy-${i}" class="trophy ${complete?'earned':''}" data-trophy-tier="${tier}">${header}</div>`;
    return `<article id="dkc-trophy-${i}" class="guide-detail sh4-guide-entry" tabindex="-1" data-dkc-earned="${complete}">
      <div class="trophy sh4-guide-trophy ${complete?'earned':''}">${header}</div>
      <p class="sh4-trophy-walkthrough" lang="pt-BR">${walkthrough}</p>
      ${dkcTrophyVideos[i]?guideVideo(dkcTrophyVideos[i]):''}
      ${dkcChecklist(i)}
    </article>`;
  }).join('');
  main.innerHTML = `<div class="gamebar">
    <div class="crumb">${guide?'<a href="#guide-catalog" data-page="guide-catalog">Guides</a>':'<a href="#games" data-page="games">Games</a>'} ❯ ${game.name}${guide?' ❯ Trophy Guide':''}</div>
    <div class="tabs"><button ${dkcTrophyRoute} class="${guide?'':'active'}">Trophies</button><button ${game.route} class="${guide?'active':''}">Trophy Guide</button></div>
  </div>
  <div class="gamegrid ${guide?'guide-layout sh4-guide-layout':''}">
    <div class="sh4-main">
      ${guide?dkcGuideContent(earned):gameGuideShortcut('dkc')}
      <section class="guidebox">
        <h2 class="heading">${guide?'Trophy Details':game.name+' · Trophies'}</h2>
        ${guide?'':`<div class="tools">
          <input id="dkc-search" type="search" aria-label="Search trophies" placeholder="Search trophies">
          <select id="dkc-filter" aria-label="Filter trophies">${[
            ['all','All trophies'],['earned','Earned'],['locked','Unearned'],['p','Platinum'],['g','Gold'],['s','Silver'],['b','Bronze'],
          ].map(([value,label])=>`<option value="${value}">${label}</option>`).join('')}</select>
        </div>`}
        <div id="${guide?'dkc-guide-list':'dkc-list'}">${rows}</div>
        ${guide?'':'<div id="dkc-trophy-empty" class="empty" role="status" hidden>No trophies found.</div>'}
      </section>
    </div>
    ${guide?dkcSidebar(game,earned,completion):gameSidebar('dkc',earned,game.trophies)}
  </div>`;
  if (guide) bindDkcGuide(main);
}

function toggleDkcTrophy(button) {
  const index = Number(button.dataset.dkcI);
  if (!Number.isInteger(index) || index < 1 || index >= donkeyKongCountry.trophies.length) return;
  const earned = dkcProgress();
  if (earned.has(index)) earned.delete(index);
  else earned.add(index);
  localStorage.setItem(donkeyKongCountry.storageKey, JSON.stringify([...earned].filter(i => i > 0)));
  const scroll = window.scrollY;
  render();
  const updated = $('main').querySelector(`[data-dkc-i="${index}"]`);
  if (updated?.closest('[hidden]')) $('dkc-hide-earned')?.focus({preventScroll:true});
  else updated?.focus({preventScroll:true});
  window.scrollTo(0,scroll);
}
