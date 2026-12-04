// Dragon Ball Z: Sagas (PS2, 2005) — custom trophy list and guide.
const dbzLevels = [
  ['Saiyan Saga','The Arrival','Raditz'],
  ['Saiyan Saga','The Mighty Nappa','Nappa'],
  ['Saiyan Saga','Saiyan’s Duel','Vegeta'],
  ['Ginyu Saga','Journey to Namek','Recoome'],
  ['Ginyu Saga','Captain Ginyu','Captain Ginyu'],
  ['Ginyu Saga','Goku isn’t Goku?','Ginyu (no corpo do Goku)'],
  ['Frieza Saga','Tyranny of Frieza','Frieza'],
  ['Frieza Saga','Super Saiyan Goku','Frieza'],
  ['Yardrat Saga','Goku on Yardrat','Soba'],
  ['Trunks Saga','Future of Trunks','Android 17'],
  ['Trunks Saga','Last Hope','Android 17 & Android 18'],
  ['Android Saga','The Androids',''],
  ['Android Saga','Super Saiyan Vegeta','Android 19 & Android 20'],
  ['Android Saga','Piccolo’s Fusion','Android 17'],
  ['Cell Saga','The Time Chamber',''],
  ['Cell Saga','Imperfect Cell','Cell'],
  ['Cell Saga','Super Saiyan Gohan',''],
  ['Cell Games Saga','The Cell Games','Cell Juniors'],
  ['Cell Games Saga','The Final Showdown','Perfect Cell'],
];

// IDs stay fixed for saved progress, unlock dates, guide links and the OBS detector.
const dbzTrophyData = {
  0: ['p','Legendary Warrior','Guerreiro Lendário','Earn every other trophy.','Obtenha todos os outros troféus.','dragon-ball',[],
    'Marque os outros 22 troféus conforme cumprir cada objetivo. O RetroProfiles libera a platina automaticamente.'],
  1: ['b','The Arrival','A Chegada','Defeat Raditz in The Arrival.','Derrote Raditz em The Arrival.','boss-raditz',['STORY','UNMISSABLE'],
    'Na primeira fase, reúna quatro Z-Coins e compre Special Move na estação de melhorias para abrir o caminho até Raditz. Na luta, trave a mira, mantenha distância enquanto ele ataca e solte o Kamehameha carregado quando tiver espaço.'],
  2: ['b','The Mighty Nappa','O Poderoso Nappa','Defeat Nappa in The Mighty Nappa.','Derrote Nappa em The Mighty Nappa.','boss-nappa',['STORY','UNMISSABLE'],
    'Jogue com Gohan, elimine os Saibamen e encontre as sete Esferas do Dragão. Use o checklist de Wish Granted para localizar as que ficam acima da trilha. Guarde ki para o Masenko e aproveite as pausas de Nappa para atacar.'],
  3: ['s','Saiyan’s Duel','Duelo Saiyajin','Defeat Vegeta in Saiyan’s Duel.','Derrote Vegeta em Saiyan’s Duel.','boss-vegeta',['STORY','UNMISSABLE'],
    'A fase começa na arena. Olhe ao redor antes de enfrentar Vegeta para aproveitar os itens espalhados. Quando ele preparar o Galick Gun, mova-se para o lado e ataque assim que a rajada passar.'],
  5: ['b','Captain Ginyu','Capitão Ginyu','Defeat Captain Ginyu.','Derrote o Capitão Ginyu.','boss-ginyu',['STORY','UNMISSABLE'],
    'Passe pela Força Ginyu e vença Burter e Jeice antes do capitão. Depois da luta em dupla, volte às margens do lago e recolha as Z-Coins acima da água antes de seguir Jeice.'],
  6: ['b','Body Swap','Troca de Corpos','Defeat Ginyu in Goku’s body in Goku isn’t Goku?.','Derrote Ginyu no corpo do Goku em Goku isn’t Goku?.','boss-ginyu-goku',['STORY','UNMISSABLE'],
    'Controle Vegeta nesta revanche. Aproveite as cápsulas amarelas e as moedas da arena e use os intervalos entre as rajadas do falso Goku para encaixar seus golpes.'],
  8: ['s','Super Saiyan Goku','Goku Super Saiyajin','Defeat Frieza in Super Saiyan Goku.','Derrote Freeza em Super Saiyan Goku.','super-saiyan',['STORY','UNMISSABLE'],
    'Goku começa a luta transformado. Use Teleport, se já comprou a habilidade, para se aproximar e encaixar combos. Se a transformação acabar, use golpes físicos para encher a barra de Super Saiyajin e segure R1 + X para se transformar de novo.'],
  9: ['b','Escape from Yardrat','Fuga de Yardrat','Defeat Soba and escape Yardrat.','Derrote Soba e escape de Yardrat.','boss-soba',['STORY','UNMISSABLE'],
    'A luta contra Soba começa assim que você chega a Yardrat. Se precisar de recursos, recolha os itens soltos e use rajadas contra as pedras da arena. Trave a mira para manter Soba em quadro quando ele se mover.'],
  11: ['b','Last Hope','Última Esperança','Complete Last Hope.','Conclua Last Hope.','sword-glow',['STORY','UNMISSABLE'],
    'Na segunda fase do futuro, reúna as seis turbinas da Máquina do Tempo com Trunks. Revise as áreas laterais antes de seguir para os confrontos com os Androides 17 e 18. O vídeo mostra o caminho completo pelas peças.'],
  13: ['b','Prince of Saiyans','Príncipe dos Saiyajins','Complete Super Saiyan Vegeta.','Conclua Super Saiyan Vegeta.','vegeta-ss',['STORY','UNMISSABLE'],
    'Proteja Goku e enfrente os Androides 19 e 20 com Vegeta. Priorize combos físicos durante os confrontos e use os itens do cenário para repor vida e ki entre encontros.'],
  14: ['b','Piccolo’s Fusion','A Fusão de Piccolo','Complete Piccolo’s Fusion.','Conclua Piccolo’s Fusion.','namekian',['STORY','UNMISSABLE'],
    'Controle Piccolo depois da fusão com Kami e enfrente o Androide 17. A fase começa na luta. Alterne defesa e combos enquanto o adversário estiver ao alcance.'],
  16: ['b','Imperfect Cell','Cell Imperfeito','Complete Imperfect Cell.','Conclua Imperfect Cell.','boss-cell',['STORY','UNMISSABLE'],
    'O encontro inicial com Cell abre a fase. Quando ele fugir, avance com Vegeta, recolha as cápsulas no trecho de exploração e siga até o segundo combate, que fecha o capítulo.'],
  17: ['b','Super Saiyan Gohan','Gohan Super Saiyajin','Complete Super Saiyan Gohan.','Conclua Super Saiyan Gohan.','gohan-ss',['STORY','UNMISSABLE'],
    'No treino da Sala do Tempo, supere Goku na disputa de combos. Repita as sequências que consegue executar com consistência para acumular pontos antes que o tempo acabe.'],
  18: ['s','Cell Games','Jogos de Cell','Defeat every Cell Junior in The Cell Games.','Derrote todos os Cell Juniors em The Cell Games.','cell-jr',['STORY','UNMISSABLE'],
    'Derrube os seis Cell Juniors ao mesmo tempo. Eles se levantam depois de alguns segundos, então entre com o ki cheio, derrube um alvo por vez com rajadas e volte logo aos que se levantarem. Se estiver cercado, use Roundhouse para abrir espaço.'],
  19: ['g','The Final Showdown','O Confronto Final','Defeat Perfect Cell in The Final Showdown.','Derrote Cell Perfeito em The Final Showdown.','kamehameha',['STORY','UNMISSABLE'],
    'Encha a barra com combos e segure R1 + X para transformar Gohan em Super Saiyajin 2. Reduza a vida de Cell e dispare o Kamehameha quando ele soltar o dele para iniciar o choque de energia. Siga o comando indicado na tela.'],
  20: ['b','Pendulum Room','Sala do Pêndulo','Replay a level in the Pendulum Room.','Jogue de novo uma fase na Sala do Pêndulo.','pendulum',['SIDE QUEST'],
    'Depois de terminar a campanha, carregue o save concluído e abra Pendulum no menu principal. Escolha uma fase e vá até a tela de resultados. Você pode usar essa mesma partida para contar Broly, Bardock ou um dos Velhos Amigos.'],
  21: ['s','Legendary Super Saiyan','Super Saiyajin Lendário','Play a level as Broly.','Jogue uma fase como Broly.','broly',['SIDE QUEST'],
    'Selecione Broly na Sala do Pêndulo liberada após o final. Para uma revisita rápida, escolha Saiyan’s Duel, que começa direto contra Vegeta, e confirme Broly na tela de resultados.'],
  22: ['b','Father of Goku','Pai do Goku','Play a level as Bardock.','Jogue uma fase como Bardock.','bardock',['SIDE QUEST'],
    'Carregue o save da campanha concluída, abra Pendulum e selecione Bardock. Termine uma fase com ele até o resultado. Goku on Yardrat é outra opção de fase curta.'],
  23: ['s','Old Friends','Velhos Amigos','Play a level as Krillin, Tien and Yamcha.','Jogue uma fase com Kuririn, Tenshinhan e Yamcha.','z-fighters',['SIDE QUEST'],
    'No Pendulum, termine uma fase com Kuririn (Krillin), uma com Tenshinhan (Tien) e uma com Yamcha. Pode repetir o mesmo capítulo nas três tentativas. Use o checklist para registrar cada resultado.'],
  24: ['b','Better Together','Melhor em Dupla','Finish a level in two-player co-op.','Termine uma fase em cooperativo para dois jogadores.','coop',['OFFLINE CO-OP','MULTIPLAYER ONLY'],
    'Conecte dois controles, escolha Two Player na seleção de modo e pressione Start no segundo controle. Conclua uma fase com os dois jogadores locais. O detector por OBS usa os dois nomes na tela de resultados.'],
  25: ['s','Wish Granted','Desejo Realizado','Find all seven Dragon Balls in a level.','Encontre as sete Esferas do Dragão numa fase.','dragon-balls',['COLLECTABLE','UNMISSABLE'],
    'O primeiro conjunto aparece em The Mighty Nappa, com Gohan. Journey to Namek oferece outro conjunto de sete com Vegeta. Completar qualquer um deles vale o troféu. Use o radar na visualização de Esferas e o checklist abaixo para localizar as que ficam em plataformas ou atrás do cenário. Em Namek, a esfera de sete estrelas costuma ser encontrada antes da quarta.'],
  26: ['b','Capsule Corp.','Corporação Cápsula','Collect your first Health or Ki Capsule.','Pegue sua primeira cápsula de vida ou de ki.','capsule',['COLLECTABLE'],
    'Logo no início de The Arrival, suba na primeira saliência e quebre com um ataque de ki a pedra à esquerda para revelar uma cápsula vermelha. As vermelhas contam para a vida e as amarelas para o ki. O jogo aplica esses itens ao pegá-los.'],
  27: ['g','Full Power','Poder Total','Buy every upgrade and max out Health and Ki.','Compre todas as melhorias e maximize a vida e o ki.','power-up',['COLLECTABLE','GRIND'],
    'Vasculhe as fases de exploração por Z-Coins, cápsulas vermelhas e amarelas. Compre todas as melhorias disponíveis nas estações, nas categorias de ki, golpes físicos e combos. Cada dez cápsulas de uma cor aumentam a capacidade da barra correspondente. Confira as compras na estação e os máximos de vida e ki no HUD. Se faltar algum item, use os resultados para escolher uma fase com coletas incompletas e revisite-a no Pendulum.'],
};

const dbzTrophyIds = Object.keys(dbzTrophyData).map(Number);
const dbzTrophyIndex = id => dbzTrophyIds.indexOf(id);
const dbzTrophyRecords = dbzTrophyIds.map(id => {
  const [tier,title,portuguese,english,description,art,tags,walkthrough] = dbzTrophyData[id];
  return {tier,title,portuguese,english,description,art,tags,walkthrough};
});

const dbzTrophyOrder = [
  0,26,1,25,2,3,5,6,8,9,11,13,14,16,17,18,19,20,21,22,23,24,27,
].map(dbzTrophyIndex);

const dbzSagas = {
  id: 'dbz',
  name: 'Dragon Ball Z: Sagas',
  title: 'Dragon Ball Z: Sagas Trophy Guide',
  platform: 'PS2',
  platformName: 'PlayStation 2',
  route: 'data-page="dbz-guide"',
  hash: 'dragon-ball-z-sagas-guide',
  coverPath: 'assets/covers/dragon-ball-z-sagas-cover.webp',
  cover: () => `<div class="cover dbz-cover"><img src="${dbzSagas.coverPath}" alt=""></div>`,
  difficulty: '3/10',
  playthroughs: 1,
  hours: 12,
  storageKey: 'retroprofiles-dbz-v1',
  trophies: dbzTrophyRecords.map(({tier,title,description,walkthrough}) => [tier,title,description,walkthrough]),
};

const dbzTrophyRoute = 'data-page="dbz-trophies"';

function dbzTrophyBadge(i) {
  const {art} = dbzTrophyRecords[i];
  return `<span class="sh4-trophy-art dbz-trophy-art" data-art="${art}"><img src="assets/dbz-trophy-art/v2/${art}.webp" alt="" loading="lazy"></span>`;
}

const dbzTrophyListText = {
  en: dbzTrophyRecords.map(({english}) => english),
  pt: dbzTrophyRecords.map(({portuguese}) => portuguese),
  secrets: [19,21,22].map(dbzTrophyIndex),
};

const dbzTrophyVideos = {
  1: {id:'_jDqiUeZtKE',title:`Fase 1 — ${dbzLevels[0][1]}`,credit:'PlayGamesLK'},
  2: {id:'ugnav8FldS4',title:`Fase 2 — ${dbzLevels[1][1]}`,credit:'PlayGamesLK'},
  3: {id:'Qv36xQr3Luc',title:`Fase 3 — ${dbzLevels[2][1]}`,credit:'PlayGamesLK'},
  4: {id:'BzNh2ftuJDU',title:`Fase 4 — ${dbzLevels[3][1]}`,credit:'PlayGamesLK'},
  5: {id:'bEVuDBESPrI',title:`Fase 5 — ${dbzLevels[4][1]}`,credit:'PlayGamesLK'},
  6: {id:'T4OxZL_Og-w',title:`Fase 6 — ${dbzLevels[5][1]}`,credit:'zBlake',start:4469},
  7: {id:'nzjD0_mmCx8',title:`Fase 7 — ${dbzLevels[6][1]}`,credit:'PlayGamesLK'},
  8: {id:'AYnK-l-eAw0',title:`Fase 8 — ${dbzLevels[7][1]}`,credit:'PlayGamesLK'},
  9: {id:'jYTo_RGU_3s',title:`Fase 9 — ${dbzLevels[8][1]}`,credit:'PlayGamesLK'},
  10: {id:'HWVfhtB_RRE',title:`Fase 10 — ${dbzLevels[9][1]}`,credit:'PlayGamesLK'},
  11: {id:'GY8aSalN0NM',title:`Fase 11 — ${dbzLevels[10][1]}`,credit:'PlayGamesLK'},
  12: {id:'R2yAtRA8t78',title:`Fase 12 — ${dbzLevels[11][1]}`,credit:'PlayGamesLK'},
  13: {id:'EJIwaJNa5Mw',title:`Fase 13 — ${dbzLevels[12][1]}`,credit:'PlayGamesLK'},
  14: {id:'4DbTgzCftW4',title:`Fase 14 — ${dbzLevels[13][1]}`,credit:'PlayGamesLK'},
  15: {id:'Vee-SxDqf1k',title:`Fase 15 — ${dbzLevels[14][1]}`,credit:'PlayGamesLK'},
  16: {id:'MqdwtMyxTTs',title:`Fase 16 — ${dbzLevels[15][1]}`,credit:'PlayGamesLK'},
  17: {id:'wU6zboW-oEk',title:`Fase 17 — ${dbzLevels[16][1]}`,credit:'PlayGamesLK'},
  18: {id:'65sUj0WwUzU',title:`Fase 18 — ${dbzLevels[17][1]}`,credit:'PlayGamesLK'},
  19: {id:'QsljX_a6_w0',title:`Fase 19 — ${dbzLevels[18][1]}`,credit:'PlayGamesLK'},
  21: {id:'22uG9dJ-d4A',title:'Broly na Sala do Pêndulo',credit:'Longplay Legends'},
  22: {id:'h9Cc9VRA3R0',title:'Desbloqueando Broly e Bardock',credit:'Marcanine'},
};

function dbzSavedTrophies() {
  let saved = [];
  try {
    saved = JSON.parse(localStorage.getItem(dbzSagas.storageKey) || '[]');
  } catch {}
  return new Set(Array.isArray(saved) ? saved.filter(id => Number.isInteger(id) && id > 0 && id <= 27) : []);
}

function dbzProgress() {
  const done = new Set([...dbzSavedTrophies()].map(dbzTrophyIndex).filter(i => i > 0));
  if (done.size === dbzTrophyIds.length - 1) done.add(0);
  return done;
}

function dbzListEntry() {
  const game = dbzSagas;
  return `<div class="entry">${game.cover()}<div class="entrytext"><a ${dbzTrophyRoute}>${game.name}</a><br><span class="platform">${game.platform}</span></div>${guideTrophySummary(game.trophies)}</div>`;
}

const dbzTrophyGroups = ['STORY','UNMISSABLE','COLLECTABLE','SIDE QUEST','OFFLINE CO-OP','MULTIPLAYER ONLY','GRIND']
  .map(label => [label,dbzTrophyOrder.filter(i => dbzTrophyRecords[i].tags.includes(label))]);

const dbzRoadmap = [
  ['Saiyan Saga: Raditz, Nappa and Vegeta',
    'Nas fases 1 a 3, compre Special Move com as quatro primeiras Z-Coins e comece a juntar cápsulas. Em The Mighty Nappa, pegue as sete Esferas do Dragão antes de enfrentar Nappa. Confira Wish Granted pelo radar e pelo vídeo. Termine a etapa no duelo contra Vegeta.',
    [26,1,25,2,3]],
  ['Namek, Frieza and Yardrat',
    'Nas fases 4 a 9, encontre as Esferas de Namek e Dende, vença a Força Ginyu, escolte Dende e derrote Freeza com Goku transformado. Em Yardrat, quebre as pedras da arena antes de fechar a etapa contra Soba.',
    [5,6,8,9]],
  ['Future Trunks, the Androids and the Cell Games',
    'Nas fases 10 a 19, encontre o antídoto e as turbinas, proteja a Capsule Corp e avance até Cell. Aproveite os treinos da Sala do Tempo para praticar combos. Derrube os seis Cell Juniors juntos e vença o choque de rajadas com Gohan no confronto final.',
    [11,13,14,16,17,18,19]],
  ['Pendulum Room, Co-op and Cleanup',
    'Carregue o save concluído e repita capítulos curtos com Broly, Bardock, Kuririn, Tenshinhan e Yamcha. Termine uma fase em cooperativo local em qualquer ponto da campanha e use as revisitas para completar as melhorias de combate, vida e ki.',
    [20,21,22,23,24,27,0]],
].map(([title,description,ids]) => [title,description,ids.map(dbzTrophyIndex)]);

const dbzDragonBallLocations = [
  ['The Mighty Nappa', [
    '1 estrela · Sob as pedras em uma plataforma elevada.',
    '7 estrelas · Plataforma à esquerda, depois dos primeiros Saibamen maiores.',
    '3 estrelas · Nos arbustos junto à parede esquerda, voltando um pouco daquela plataforma.',
    '2 estrelas · Plataforma à direita da trilha, depois do Saibaman roxo.',
    '4 estrelas · Plataforma elevada à esquerda.',
    '5 estrelas · Plataforma à direita da quarta esfera.',
    '6 estrelas · Centro da área dos Saibamen.',
  ]],
  ['Journey to Namek', [
    '1 estrela · Sob as pedras perto da parede, no início.',
    '2 estrelas · Sob as pedras em um dos caminhos da bifurcação.',
    '3 estrelas · Na trilha principal, ao lado de uma Senzu.',
    '7 estrelas · Atrás da casa namekuseijin destrutível depois da terceira esfera.',
    '4 estrelas · Pequena plataforma depois da segunda casa.',
    '6 estrelas · À direita no topo das escadas de pedra.',
    '5 estrelas · Sob as pedras ao lado de Dende.',
  ]],
];

const dbzChecklists = {
  19: ['As 19 fases', dbzLevels.map(([saga,name,boss],i) => `${i+1}. ${name} — ${saga}${boss?` (chefe: ${boss})`:''}`)],
  23: ['Personagens secretos jogados', ['Broly','Bardock','Kuririn','Tenshinhan','Yamcha']],
  25: ['As Esferas do Dragão', dbzDragonBallLocations.flatMap(([level,locations]) => locations.map(location => `${level} · ${location}`))],
  27: ['Melhorias para conferir', ['Todas as habilidades de ki compradas','Todos os golpes físicos comprados','Todos os combos comprados','Barra de vida no máximo','Barra de ki no máximo']],
};

const dbzLevelObjectives = [
  'Compre Special Move e resgate Gohan.',
  'Encontre as sete Esferas da Terra e vença Nappa.',
  'Enfrente Vegeta na arena.',
  'Reúna as sete Esferas de Namek, encontre Dende e vença Recoome.',
  'Passe por Burter e Jeice até chegar ao Capitão Ginyu.',
  'Enfrente Ginyu no corpo de Goku com Vegeta.',
  'Escolte Dende até a nave e defenda-o enquanto ele remove as Esferas.',
  'Vença Freeza com Goku em Super Saiyajin.',
  'Derrote Soba e saia de Yardrat.',
  'Encontre o antídoto para Goku e confronte o Androide 17.',
  'Reúna as seis turbinas da Máquina do Tempo e enfrente os Androides 17 e 18.',
  'Defenda os prédios da Capsule Corp. dos protótipos.',
  'Proteja Goku e enfrente os Androides 19 e 20.',
  'Enfrente o Androide 17 com Piccolo.',
  'Conclua o treino de combos com Trunks na Sala do Tempo.',
  'Persiga Cell e conclua os dois encontros.',
  'Supere Goku no treino de combos.',
  'Derrube os seis Cell Juniors simultaneamente.',
  'Use o Super Saiyajin 2 e vença o choque de rajadas.',
];

const dbzChecklistKey = 'retroprofiles-dbz-guide-v1';

function dbzChecklistState() {
  try {
    const saved = JSON.parse(localStorage.getItem(dbzChecklistKey));
    if (saved && typeof saved === 'object' && !Array.isArray(saved)) return saved;
  } catch {}
  return {};
}

function dbzChecklist(id) {
  if (!dbzChecklists[id]) return '';
  const [label,items] = dbzChecklists[id];
  const saved = dbzChecklistState();
  return `<details class="guide-checklist" lang="pt-BR">
    <summary>${esc(label)}</summary>
    ${items.map((item,index) => {
      const key = `${id}-${index}`;
      return `<label class="guide-check"><input type="checkbox" data-dbz-check="${key}" ${saved[key]?'checked':''}> ${esc(item)}</label>`;
    }).join('')}
  </details>`;
}

const dbzGuideSections = [
  ['dbz-overview','Overview'],
  ['dbz-roadmap','Roadmap'],
  ['dbz-strategies','Tips & Strategies'],
];

let dbzHideEarned = false;
let dbzActiveSection = 'dbz-overview';

function dbzTrophyLink(i, earned) {
  const [tier,name] = dbzSagas.trophies[i];
  return `<a class="${tier}" lang="en" href="#dbz-trophy-${dbzTrophyIds[i]}" data-dbz-earned="${earned.has(i)}">${cup(tier,true)}${name}</a>`;
}

function dbzStageCards(ids, earned) {
  return `<div class="guide-cards">${ids.map(i => {
    const [tier,name,description] = dbzSagas.trophies[i];
    return `<div class="guide-card ${earned.has(i)?'earned':''}" data-dbz-earned="${earned.has(i)}">
      ${dbzTrophyBadge(i)}
      <a href="#dbz-trophy-${dbzTrophyIds[i]}"><span class="${tier}" lang="en">${name}</span><small>${description}</small></a>
    </div>`;
  }).join('')}</div>`;
}

function dbzGuideContent(earned) {
  return `<section id="dbz-overview" tabindex="-1" class="guidebox" lang="pt-BR">
    <h2 class="heading" lang="en">Overview</h2>
    ${guideOverviewMetrics(dbzSagas)}
    <div class="guide-tags" lang="en">${dbzTrophyGroups.map(([label,ids]) =>
      `<div class="guide-tagrow">${guideTagBadge(label)}<div>${ids.map(i => dbzTrophyLink(i,earned)).join('')}</div></div>`
    ).join('')}</div>
    <div class="guide-intro"><p>Platina personalizada para PlayStation 2. Uma campanha de 19 fases cobre da chegada dos Saiyajins aos Jogos de Cell. A Sala do Pêndulo abre as revisitas após o final. A dificuldade é livre, e um segundo controle é necessário para Better Together.</p></div>
  </section>
  <section id="dbz-roadmap" tabindex="-1" class="guidebox" lang="pt-BR">
    <h2 class="heading" lang="en">Roadmap</h2>
    ${dbzRoadmap.map(([title,description,ids],stage) => `<section class="guide-stage">
      <h2 lang="en">Stage ${stage+1}: ${esc(title)}</h2>
      <p>${description}</p>
      ${dbzStageCards(ids,earned)}
    </section>`).join('')}
  </section>
  <section id="dbz-strategies" tabindex="-1" class="guidebox" lang="pt-BR">
    <h2 class="heading" lang="en">Tips &amp; Strategies</h2>
    <div class="guide-intro">
      <p><strong>Exploração.</strong> Quebre pedras com rajadas e sobrevoe os caminhos. Muitas moedas e cápsulas ficam fora da trilha principal. Use R3 para alternar a função do radar. Lucky mostra itens e Turbo Ki Charge acelera a recarga com R1 + X.</p>
      <p><strong>Revisitas.</strong> Guarde o save após terminar a campanha. O resultado de cada fase mostra quantos itens você coletou, e o checklist de The Final Showdown registra a campanha completa.</p>
    </div>
    <div class="guide-intro sh4-endings">
      <table>
        <thead lang="en"><tr><th scope="col">#</th><th scope="col">Level</th><th scope="col">Objective</th><th scope="col">Video</th></tr></thead>
        <tbody>${dbzLevels.map(([,name],i) => {
          const video = dbzTrophyVideos[i+1];
          const timestamp = video.start ? `&amp;t=${video.start}` : '';
          return `<tr><th scope="row">${i+1}</th><td lang="en">${esc(name)}</td><td>${esc(dbzLevelObjectives[i])}</td><td><a href="https://www.youtube.com/watch?v=${video.id}${timestamp}" target="_blank" rel="noopener" aria-label="Vídeo da fase ${esc(name)}">Assistir</a></td></tr>`;
        }).join('')}</tbody>
      </table>
    </div>
    <div class="guide-intro"><p><a href="https://www.videogamemanual.com/PS2/Dragon%20Ball%20Z-%20Sagas%20%28USA%29.pdf" target="_blank" rel="noopener">Manual de PS2</a> · <a href="https://gamefaqs.gamespot.com/ps2/925169-dragon-ball-z-sagas/faqs/36036" target="_blank" rel="noopener">Detonado de SayainPrince</a> · <a href="https://www.youtube.com/watch?v=T4OxZL_Og-w" target="_blank" rel="noopener">Longplay de PS2 por zBlake</a></p></div>
  </section>`;
}

function dbzSidebar(game, earned, completion) {
  const total = game.trophies.length;
  const totalPoints = game.trophies.reduce((sum,[tier]) => sum + tierPoints[tier],0);
  const wide = window.matchMedia?.('(min-width: 821px)').matches;
  return `<aside class="sh4-sidebar guide-side" aria-label="Dragon Ball Z: Sagas guide sidebar">
    <section class="guidebox sh4-game-card">
      <div class="sh4-sidebar-art dbz-sidebar-art"><img src="${game.coverPath}" alt="${game.name} (PS2)"></div>
      <div class="sh4-game-meta">
        <span class="platform">${game.platform}</span>
        <div>${medals(false,game.trophies)}<br><small>${total} Trophies · ${totalPoints.toLocaleString('en-US')} Points</small></div>
      </div>
    </section>
    <section class="guidebox sh4-progress" aria-labelledby="dbz-progress-title">
      <h2 id="dbz-progress-title" class="heading">Progress</h2>
      <div class="guide-options">
        <b>${earned.size} / ${total} earned · ${completion}%</b>
        <div class="progress" role="progressbar" aria-label="Trophies earned" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${earned.size}"><div class="fill" style="width:${completion}%"></div></div>
        <label><input type="checkbox" id="dbz-hide-earned" ${dbzHideEarned?'checked':''}> Hide earned trophies</label>
        <small>Custom trophies · Local progress</small>
      </div>
    </section>
    <details class="guidebox sh4-guide-contents dbz-guide-contents" ${wide?'open':''}>
      <summary class="heading">Guide Contents</summary>
      <div class="guide-index">
        ${dbzGuideSections.map(([id,label]) => `<a href="#${id}">${label}</a>`).join('')}
        ${dbzTrophyOrder.map(i => dbzTrophyLink(i,earned)).join('')}
      </div>
    </details>
  </aside>`;
}

function bindDbzGuide(main) {
  const hide = $('dbz-hide-earned');
  function applyFilters() {
    main.querySelectorAll('[data-dbz-earned="true"]').forEach(item => { item.hidden = dbzHideEarned; });
    main.querySelectorAll('.guide-tagrow,.guide-cards').forEach(group => {
      group.hidden = !group.querySelector('[data-dbz-earned]:not([hidden])');
    });
  }
  function highlight() {
    main.querySelectorAll('.dbz-guide-contents a').forEach(link => {
      const active = link.hash === '#' + dbzActiveSection;
      link.classList.toggle('active',active);
      if (active) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
  }
  hide.onchange = () => { dbzHideEarned = hide.checked; applyFilters(); };
  main.querySelectorAll('[data-dbz-check]').forEach(input => {
    input.onchange = () => {
      const saved = dbzChecklistState();
      const key = input.dataset.dbzCheck;
      if (input.checked) saved[key] = true;
      else delete saved[key];
      localStorage.setItem(dbzChecklistKey,JSON.stringify(saved));
    };
  });
  main.querySelectorAll('a[href^="#dbz-"]').forEach(link => {
    link.onclick = event => {
      const target = $(link.hash.slice(1));
      if (!target || target.hidden) return;
      event.preventDefault();
      dbzActiveSection = target.id;
      highlight();
      target.focus({preventScroll:true});
      target.scrollIntoView({block:'start'});
    };
  });
  applyFilters();
  highlight();
}

function renderDbzSagas(main) {
  const guide = page === 'dbz-guide';
  const game = dbzSagas;
  const earned = dbzProgress();
  const total = game.trophies.length;
  const completion = Math.floor(earned.size / total * 100);
  const stats = [[1,'Game owners (local)'],['—','Recent players'],[Number(earned.has(0)),'Platinum achievers (local)'],[completion+'%','Your completion'],[earned.size,'Trophies earned (local)'],[Number(earned.has(0)),'100% completed (local)']];
  $('stats').innerHTML = stats.map(([value,label]) => `<div class="stat"><b>${value}</b><small>${label}</small></div>`).join('');
  const rows = dbzTrophyOrder.map(i => {
    const [tier,name,description,walkthrough] = game.trophies[i];
    const id = dbzTrophyIds[i];
    const complete = earned.has(i);
    const header = `<div class="icon sh4-trophy-icon">${dbzTrophyBadge(i)}</div>
      <div class="entrytext">${guide?`<h3 lang="en">${name}</h3>`:`<b>${name}</b>`}<p lang="pt-BR">${description}</p></div>
      ${guide?'':'<div class="rarity">—<small>No rarity data</small></div>'}
      <button class="tierbutton" data-dbz-i="${i}" ${i===0?'disabled':''} aria-label="${i===0?'Automatic platinum':(complete?'Unmark ':'Mark ')+name}">
        ${cup(tier)}<small>${complete?'Earned':i===0?'Auto':'Mark'}</small>
      </button>`;
    if (!guide) return `<div id="dbz-trophy-${dbzTrophyIds[i]}" class="trophy ${complete?'earned':''}" data-trophy-tier="${tier}">${header}</div>`;
    return `<article id="dbz-trophy-${dbzTrophyIds[i]}" class="guide-detail sh4-guide-entry" tabindex="-1" data-dbz-earned="${complete}">
      <div class="trophy sh4-guide-trophy ${complete?'earned':''}">${header}</div>
      <p class="sh4-trophy-walkthrough" lang="pt-BR">${walkthrough}</p>
      ${(id === 25 ? [2,4] : id === 26 ? [1] : [id])
        .filter(videoId => dbzTrophyVideos[videoId])
        .map(videoId => guideVideo(dbzTrophyVideos[videoId])).join('')}
      ${dbzChecklist(id)}
    </article>`;
  }).join('');
  main.innerHTML = `<div class="gamebar">
    <div class="crumb">${guide?'<a href="#guide-catalog" data-page="guide-catalog">Guides</a>':'<a href="#games" data-page="games">Games</a>'} ❯ ${game.name}${guide?' ❯ Trophy Guide':''}</div>
    <div class="tabs"><button ${dbzTrophyRoute} class="${guide?'':'active'}">Trophies</button><button ${game.route} class="${guide?'active':''}">Trophy Guide</button></div>
  </div>
  <div class="gamegrid ${guide?'guide-layout sh4-guide-layout':''}">
    <div class="sh4-main">
      ${guide?dbzGuideContent(earned):gameGuideShortcut('dbz')}
      <section class="guidebox">
        <h2 class="heading">${guide?'Trophy Details':game.name+' · Trophies'}</h2>
        ${guide?'':`<div class="tools">
          <input id="dbz-search" type="search" aria-label="Search trophies" placeholder="Search trophies">
          <select id="dbz-filter" aria-label="Filter trophies">${[
            ['all','All trophies'],['earned','Earned'],['locked','Unearned'],['p','Platinum'],['g','Gold'],['s','Silver'],['b','Bronze'],
          ].map(([value,label])=>`<option value="${value}">${label}</option>`).join('')}</select>
        </div>`}
        <div id="${guide?'dbz-guide-list':'dbz-list'}">${rows}</div>
        ${guide?'':'<div id="dbz-trophy-empty" class="empty" role="status" hidden>No trophies found.</div>'}
      </section>
    </div>
    ${guide?dbzSidebar(game,earned,completion):gameSidebar('dbz',earned,game.trophies)}
  </div>`;
  if (guide) bindDbzGuide(main);
}

function toggleDbzTrophy(button) {
  const index = Number(button.dataset.dbzI);
  if (!Number.isInteger(index) || index < 1 || index >= dbzSagas.trophies.length) return;
  const id = dbzTrophyIds[index];
  const earned = dbzSavedTrophies();
  if (earned.has(id)) earned.delete(id);
  else earned.add(id);
  localStorage.setItem(dbzSagas.storageKey, JSON.stringify([...earned]));
  const scroll = window.scrollY;
  render();
  const updated = $('main').querySelector(`[data-dbz-i="${index}"]`);
  if (updated?.closest('[hidden]')) $('dbz-hide-earned')?.focus({preventScroll:true});
  else updated?.focus({preventScroll:true});
  window.scrollTo(0,scroll);
}
