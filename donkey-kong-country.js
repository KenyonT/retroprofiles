// Donkey Kong Country (SNES, 1994) — custom trophy list and guide.
const dkcWorlds = [
  ['Kongo Jungle','Very Gnawty',['Jungle Hijinxs','Ropey Rampage','Reptile Rumble','Coral Capers','Barrel Cannon Canyon']],
  ['Monkey Mines','Master Necky',['Winky’s Walkway','Mine Cart Carnage','Bouncy Bonanza','Stop & Go Station','Millstone Mayhem']],
  ['Vine Valley','Queen B.',['Vulture Culture','Tree Top Town','Forest Frenzy','Temple Tempest','Orang-utan Gang','Clam City']],
  ['Gorilla Glacier','Really Gnawty',['Snow Barrel Blast','Slipslide Ride','Ice Age Alley','Croctopus Chase','Torchlight Trouble','Rope Bridge Rumble']],
  ['Kremkroc Industries Inc.','Dumb Drum',['Oil Drum Alley','Trick Track Trek','Elevator Antics','Poison Pond','Mine Cart Madness','Blackout Basement']],
  ['Chimp Caverns','Master Necky Snr.',['Tanked Up Trouble','Manic Mincers','Misty Mine','Loopy Lights','Platform Perils']],
];

const dkcSecretsTip = world => `Use o checklist de ${world}. Uma fase só ganha o “!” no mapa quando não restam salas bônus a descobrir nela. Fases sem salas bônus recebem o “!” assim que você as termina. Procure barris que disparam para fora da tela, paredes falsas (role ou jogue um barril nelas) e buracos com bananas apontando o caminho. O vídeo de todas as salas bônus mostra cada entrada.`;

const dkcTrophyData = [
  ['p','Kong of the Jungle','Rei da Selva','Earn every other trophy.','Obtenha todos os outros troféus.','crown-gold',[],
    'Marque os outros 35 troféus conforme cumprir cada objetivo. A platina é liberada automaticamente pelo RetroProfiles.'],
  ['b','Gnawty Problem','Problema Roedor','Defeat Very Gnawty, the boss of Kongo Jungle.','Derrote Very Gnawty, o chefe de Kongo Jungle.','boss-gnawty',['STORY'],
    'O castor gigante pula pela arena e fica vulnerável ao aterrissar. Pule na cabeça dele quando ele parar. Cada acerto o deixa mais rápido; espere o pulo terminar antes de atacar.'],
  ['b','Beak Breaker','Bico Quebrado','Defeat Master Necky, the boss of Monkey Mines.','Derrote Master Necky, o chefe de Monkey Mines.','boss-necky',['STORY'],
    'A cabeça do abutre sai da parede e cospe nozes. Use o pneu para alcançar a altura dela e pule na cabeça quando ela se esticar para fora. Desvie das nozes entre um ataque e outro.'],
  ['b','Queen of the Hive','Rainha da Colmeia','Defeat Queen B., the boss of Vine Valley.','Derrote Queen B., a chefe de Vine Valley.','boss-queen-b',['STORY'],
    'A abelha gigante só pode ser atingida com barris. Pegue os barris que caem na arena e jogue nela quando estiver ao alcance. Ela fica mais rápida e agressiva a cada acerto.'],
  ['b','Thin Ice','Gelo Fino','Defeat Really Gnawty, the boss of Gorilla Glacier.','Derrote Really Gnawty, o chefe de Gorilla Glacier.','boss-gnawty-ice',['STORY'],
    'É uma versão mais forte de Very Gnawty, com pulos mais altos e estalactites caindo quando ele bate no chão. Fique fora da área do pouso e pule na cabeça dele logo depois que ele aterrissa.'],
  ['b','Drum Solo','Solo de Tambor','Defeat Dumb Drum, the boss of Kremkroc Industries Inc.','Derrote Dumb Drum, o chefe de Kremkroc Industries Inc.','boss-drum',['STORY'],
    'O tambor tenta esmagar você e solta inimigos em ondas. Derrote cada onda para causar dano ao tambor. Fique longe da sombra dele quando ele subir.'],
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
    'Termine todas as fases, derrote os sete chefes e encontre todas as salas bônus. A porcentagem aparece ao lado do arquivo na tela de seleção. Use a viagem de Funky para voltar aos mundos anteriores e confira se todas as fases mostram o “!” no mapa.'],
  ['b','Spell It Out','Soletrando','Collect K, O, N and G in a single level.','Colete K, O, N e G numa mesma fase.','kong-letters',['COLLECTABLE'],
    'As quatro letras ficam espalhadas pela fase em ordem. Juntar todas dá uma vida extra. Jungle Hijinxs, a primeira fase, é um bom lugar para isso: vá devagar e olhe acima das plataformas.'],
  ['s','Letter Perfect','Letra por Letra','Collect all four KONG letters in every level of one world.','Colete as quatro letras KONG em todas as fases de um mesmo mundo.','kong-letters-gold',['COLLECTABLE'],
    'Escolha um mundo curto, como Kongo Jungle, e repita cada fase até pegar as quatro letras. Não precisa ser numa mesma visita: marque no checklist conforme completar cada fase. Algumas letras ficam dentro de salas bônus ou atrás de barris escondidos.'],
  ['b','Rhino Rush','Investida de Rinoceronte','Ride Rambi the rhino.','Monte em Rambi, o rinoceronte.','token-rambi',['SIDE QUEST'],
    'Na primeira fase, Jungle Hijinxs, quebre a caixa com o desenho do rinoceronte e monte nele. Rambi derruba a maioria dos inimigos e abre passagens nas paredes.'],
  ['b','Ostrich Dash','Corrida de Avestruz','Ride Expresso the ostrich.','Monte em Expresso, o avestruz.','token-expresso',['SIDE QUEST'],
    'Procure a caixa de animal com o desenho do avestruz em fases mais adiante no jogo. Expresso corre rápido e plana com batidas de asa, mas não derrota inimigos grandes pulando neles.'],
  ['b','Swordfish Strike','Golpe de Espadarte','Ride Enguarde the swordfish.','Monte em Enguarde, o peixe-espada.','token-enguarde',['SIDE QUEST'],
    'Nas fases aquáticas, como Coral Capers em Kongo Jungle, quebre a caixa com o desenho do peixe-espada. Enguarde ataca com o bico e derrota inimigos que os Kongs não conseguem enfrentar na água.'],
  ['b','Leap Frog','Pulo de Sapo','Ride Winky the frog.','Monte em Winky, o sapo.','token-winky',['SIDE QUEST'],
    'Em Winky’s Walkway, a primeira fase de Monkey Mines, quebre a caixa com o desenho do sapo. Winky pula muito alto e derrota até os inimigos que resistem a pulos comuns.'],
  ['b','Light Bearer','Luz no Escuro','Finish Torchlight Trouble with Squawks lighting the way.','Termine Torchlight Trouble com Squawks iluminando o caminho.','token-squawks',['SIDE QUEST'],
    'Em Gorilla Glacier, abra a caixa de Squawks no começo de Torchlight Trouble. O papagaio segue os Kongs segurando uma lanterna. Mantenha-se perto da luz e chegue ao fim da fase com ele.'],
  ['s','Animal Kingdom','Reino Animal','Enter an animal bonus stage by collecting three matching animal tokens.','Entre numa fase bônus de animal ao juntar três fichas iguais.','tokens',['MINIGAME'],
    'As fichas douradas de animal ficam espalhadas pelas fases. Ao juntar três do mesmo animal, você vai para a fase bônus dele, onde coleta fichas pequenas por vidas extras. As fichas acumuladas ficam salvas entre as fases.'],
  ['s','Full Menagerie','Zoológico Completo','Enter the animal bonus stages of Rambi, Expresso, Enguarde and Winky.','Entre nas fases bônus de animal de Rambi, Expresso, Enguarde e Winky.','tokens-all',['MINIGAME'],
    'Junte três fichas de cada um dos quatro animais ao longo da campanha. Use o checklist para registrar cada fase bônus visitada. Fichas aparecem com frequência perto de caminhos secundários e dentro de salas bônus.'],
  ['b','Saved Progress','Progresso Salvo','Save your game at Candy’s Save Point.','Salve o jogo no Candy’s Save Point.','candy',['STORY'],
    'Entre no prédio de Candy Kong no mapa de Kongo Jungle e escolha salvar. O jogo só grava aí, então salve sempre que passar por um.'],
  ['b','Frequent Flyer','Passageiro Frequente','Travel to another world with Funky’s Flights.','Viaje para outro mundo com o Funky’s Flights.','funky',['STORY'],
    'Funky leva os Kongs no barril-avião para qualquer mundo já visitado. Entre na cabana dele no mapa e escolha um destino. É o jeito mais rápido de voltar às fases com salas bônus pendentes.'],
  ['b','Old-Timer’s Advice','Conselho do Veterano','Visit Cranky’s Cabin.','Visite a cabana de Cranky Kong.','cranky',['STORY'],
    'Entre na cabana de Cranky no mapa. Ele reclama dos jogos modernos, mas também dá dicas de salas bônus e segredos. As dicas mudam de mundo para mundo.'],
  ['b','Tag Team','Dupla Kong','Break a DK Barrel to free your partner.','Quebre um barril DK para libertar seu parceiro.','dk-barrel',['STORY'],
    'Quando um dos Kongs leva dano, o outro continua sozinho. Quebre um barril com as letras DK (pulando nele ou jogando-o) para trazer o parceiro de volta. Use Select para trocar quem vai na frente.'],
  ['b','Hundred Bananas','Cem Bananas','Collect 100 bananas to earn an extra life.','Junte 100 bananas para ganhar uma vida extra.','bananas',['COLLECTABLE'],
    'Cada banana soma 1 e cada cacho soma 10. A contagem continua entre as fases. Ao passar de 100, você ganha uma vida e o contador volta a zero.'],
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
    'Entre na luta com os dois Kongs e vença sem perder nenhum deles. Aprenda o padrão das corridas, dos saltos e das balas de canhão da fase final da luta. Se levar um acerto, saia pelo mapa e tente de novo.'],
  ['b','Banana Code','Código Banana','Start a game with 50 lives using the BARRAL code.','Comece uma partida com 50 vidas usando o código BARRAL.','code',['SECRET'],
    'Na tela de seleção de arquivo, deixe “Erase Game” destacado e aperte B, A, R, R, A, L. Depois escolha um arquivo: você começa com 50 vidas. Confira o número de vidas no topo da tela ao entrar na primeira fase.'],
];

const dkcTrophyRecords = dkcTrophyData.map(([tier,title,portuguese,english,description,art,tags,walkthrough])=>({tier,title,portuguese,english,description,art,tags,walkthrough}));

const dkcTrophyOrder = [
  0,
  35,24,26,17,15,27,19,28,29,1,25,
  20,30,32,2,3,18,4,21,5,31,6,33,7,
  22,23,8,9,10,11,12,13,14,16,
  34,
];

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
  storageKey: 'retroprofiles-dkc-v1',
  trophies: dkcTrophyRecords.map(({tier,title,description,walkthrough}) => [tier,title,description,walkthrough]),
};

const dkcTrophyRoute = 'data-page="dkc-trophies"';

function dkcTrophyBadge(i) {
  const {art} = dkcTrophyRecords[i];
  return `<span class="sh4-trophy-art dkc-trophy-art" data-art="${art}"><img src="assets/dkc-trophy-art/${art}.svg" alt="" loading="lazy"></span>`;
}

const dkcTrophyListText = {
  en: dkcTrophyRecords.map(({english}) => english),
  pt: dkcTrophyRecords.map(({portuguese}) => portuguese),
  secrets: [7,35],
};

const dkcTrophyVideos = {
  7: {id:'iDr2--LUy-U',title:'King K. Rool sem levar dano',credit:'Japancommercials4U2'},
  13: {id:'JO10V2cruso',title:'Chimp Caverns 101% — todas as salas bônus',credit:'Nostalgic Nintendo 64'},
  14: {id:'GvD2idlFEqY',title:'Todas as salas bônus do SNES',credit:'YTSunny'},
  23: {id:'EnZa0njj69g',title:'Todas as fases bônus de animais',credit:'KWep!c90 The Speedrunner'},
  34: {id:'iDr2--LUy-U',title:'King K. Rool sem levar dano',credit:'Japancommercials4U2'},
};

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

const dkcTrophyGroups = ['STORY','UNMISSABLE','COLLECTABLE','SIDE QUEST','MINIGAME','DIFFICULTY SPECIFIC','SECRET']
  .map(label => [label,dkcTrophyOrder.filter(i => label === 'UNMISSABLE' ? dkcTrophyRecords[i].tier !== 'p' : dkcTrophyRecords[i].tags.includes(label))]);

const dkcRoadmap = [
  ['Campaign: All Seven Worlds',
    'Antes de começar, use o código BARRAL na seleção de arquivo para ter 50 vidas. Jogue os mundos em ordem, salvando em Candy e visitando Cranky e Funky ao passar por eles. Monte nos animais quando aparecerem, junte KONG e bananas e entre nas salas bônus que encontrar pelo caminho, sem se prender a elas ainda. Termine derrotando King K. Rool.',
    [35,24,26,17,15,27,19,28,29,1,25,20,30,32,2,3,18,4,21,5,31,6,33,7]],
  ['Cleanup: 101% & Collectibles',
    'Use Funky’s Flights para voltar a cada mundo. Siga o checklist de salas bônus mundo a mundo, até o mapa mostrar “!” em todas as fases. No caminho, complete as letras KONG de um mundo inteiro e junte fichas de animal até visitar as quatro fases bônus. Confira o 101% na seleção de arquivo.',
    [22,23,8,9,10,11,12,13,14,16]],
  ['Challenge: Flawless King K. Rool',
    'Volte a Gang-Plank Galleon com os dois Kongs e repita a luta final até vencer sem levar nenhum acerto. Treinar os padrões com bastante vida ajuda: o código BARRAL serve para isso também.',
    [34,0]],
];

const dkcChecklists = Object.fromEntries([
  ...dkcWorlds.map(([world,,levels],w) => [8+w,[`Fases de ${world} com “!” no mapa`,levels]]),
  [14,['Mundos com todas as fases marcadas por “!”',dkcWorlds.map(([world,boss]) => `${world} (chefe: ${boss})`)]],
  [16,['Letras KONG em Kongo Jungle (o mundo mais curto)',dkcWorlds[0][2]]],
  [23,['Fases bônus de animais visitadas',['Rambi','Expresso','Enguarde','Winky']]],
]);

const dkcChecklistKey = 'retroprofiles-dkc-guide-v1';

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
      const key = `${i}-${index}`;
      return `<label class="guide-check"><input type="checkbox" data-dkc-check="${key}" ${saved[key]?'checked':''}> ${esc(item)}</label>`;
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
    <div class="guide-intro"><p>Platina personalizada para a versão original de Super Nintendo. Uma única campanha cobre tudo: nada fica perdido, porque todas as fases podem ser revisitadas pelo mapa ou pelo Funky’s Flights. O tempo é uma estimativa e inclui a caça às salas bônus para o 101%.</p></div>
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
    <div class="guide-intro"><h3 lang="en">Worlds &amp; Levels</h3></div>
    <div class="guide-intro sh4-endings"><table lang="en">
      <thead><tr><th scope="col">World</th><th scope="col">Levels</th><th scope="col">Boss</th></tr></thead>
      <tbody>${dkcWorlds.map(([world,boss,levels]) => `<tr><th scope="row">${esc(world)}</th><td>${levels.map(esc).join(' · ')}</td><td>${esc(boss)}</td></tr>`).join('')}
      <tr><th scope="row">Gang-Plank Galleon</th><td>—</td><td>King K. Rool</td></tr></tbody>
    </table></div>
    <div class="guide-intro"><p>Para achar salas bônus, desconfie de bananas formando setas, de barris em lugares estranhos e de paredes no fim de corredores. Rolar com DK ou jogar um barril numa parede suspeita costuma abrir a passagem. Cranky dá dicas sobre os segredos do mundo atual.</p></div>
    ${guideVideo(dkcTrophyVideos[14])}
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
    <div class="crumb"><a href="#guides" data-page="guide-catalog">Guides</a> ❯ ${game.name}${guide?' ❯ Trophy Guide':''}</div>
    <div class="tabs"><button ${dkcTrophyRoute} class="${guide?'':'active'}">Trophies</button><button ${game.route} class="${guide?'active':''}">Trophy Guide</button></div>
  </div>
  <div class="gamegrid ${guide?'guide-layout sh4-guide-layout':''}">
    <div class="sh4-main">
      ${guide?dkcGuideContent(earned):gameGuideShortcut('dkc')}
      <section class="guidebox">
        <h2 class="heading">${guide?'Trophy Guide':game.name+' · Trophies'}</h2>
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
