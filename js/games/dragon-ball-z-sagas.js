// Dragon Ball Z: Sagas (PS2, 2005) — custom trophy list and guide.
const dbzLevels = [
  ['Saiyan Saga','The Arrival','Raditz'],
  ['Saiyan Saga','The Mighty Nappa','Nappa'],
  ['Saiyan Saga','Saiyan’s Duel','Vegeta'],
  ['Namek Saga','Journey to Namek',''],
  ['Ginyu Saga','Captain Ginyu','Captain Ginyu'],
  ['Ginyu Saga','Goku isn’t Goku?','Ginyu (no corpo do Goku)'],
  ['Frieza Saga','Tyranny of Frieza','Frieza'],
  ['Frieza Saga','Super Saiyan Goku','Frieza'],
  ['Yardrat Saga','Goku on Yardrat','Soba'],
  ['Trunks Saga','Future of Trunks',''],
  ['Trunks Saga','Last Hope',''],
  ['Android Saga','The Androids',''],
  ['Android Saga','Super Saiyan Vegeta',''],
  ['Android Saga','Piccolo’s Fusion',''],
  ['Cell Saga','The Time Chamber',''],
  ['Cell Saga','Imperfect Cell','Cell'],
  ['Cell Saga','Super Saiyan Gohan',''],
  ['Cell Games Saga','The Cell Games','Cell Juniors'],
  ['Cell Games Saga','The Final Showdown','Perfect Cell'],
];

const dbzLevelTip = (n, extra = '') => `É a fase ${n} (${dbzLevels[n-1][0]} — ${dbzLevels[n-1][1]}). Limpe as ondas de inimigos, quebre pedras e árvores com ataques de ki para achar cápsulas e moedas e só então siga para o fim da fase.${extra ? ' ' + extra : ''} Se morrer, a fase pode ser repetida pelo menu.`;

const dbzBossTip = (n, boss, extra = '') => `O chefe ${boss} fica na fase ${n} (${dbzLevels[n-1][1]}). Entre com a vida cheia e com as cápsulas de melhoria equipadas. Desvie dos ataques fortes, puna com combos curtos e use os ataques de ki quando ele abrir a guarda.${extra ? ' ' + extra : ''}`;

const dbzTrophyData = [
  ['p','Legendary Warrior','Guerreiro Lendário','Earn every other trophy.','Obtenha todos os outros troféus.','dragon-ball',[],
    'Marque os outros 27 troféus conforme cumprir cada objetivo. A platina é liberada automaticamente pelo RetroProfiles.'],
  ['b','The Arrival','A Chegada','Defeat Raditz in The Arrival.','Derrote Raditz em The Arrival.','boss-raditz',['STORY'],dbzBossTip(1,'Raditz')],
  ['b','The Mighty Nappa','O Poderoso Nappa','Defeat Nappa in The Mighty Nappa.','Derrote Nappa em The Mighty Nappa.','boss-nappa',['STORY'],
    dbzBossTip(2,'Nappa','Você joga com Gohan, e a missão pede encontrar as sete Esferas do Dragão antes da luta. Os locais estão no troféu Wish Granted.')],
  ['s','Saiyan’s Duel','Duelo Saiyajin','Defeat Vegeta in Saiyan’s Duel.','Derrote Vegeta em Saiyan’s Duel.','boss-vegeta',['STORY'],
    dbzBossTip(3,'Vegeta','A fase é só a luta contra ele, então chegue com as melhorias das fases anteriores.')],
  ['b','Journey to Namek','Viagem a Namekusei','Complete Journey to Namek.','Conclua Journey to Namek.','planet-namek',['STORY'],dbzLevelTip(4,' Você joga com Vegeta, e a missão pede encontrar as sete Esferas do Dragão de Namekusei. Os locais estão no troféu Wish Granted.')],
  ['b','Captain Ginyu','Capitão Ginyu','Defeat Captain Ginyu.','Derrote o Capitão Ginyu.','boss-ginyu',['STORY'],
    dbzBossTip(5,'Captain Ginyu','Detonados apontam esta como uma das lutas mais fáceis do jogo.')],
  ['b','Body Swap','Troca de Corpos','Defeat Ginyu in Goku’s body in Goku isn’t Goku?.','Derrote Ginyu no corpo do Goku em Goku isn’t Goku?.','boss-ginyu-goku',['STORY'],dbzBossTip(6,'Ginyu (no corpo do Goku)')],
  ['b','Tyranny of Frieza','Tirania de Freeza','Complete Tyranny of Frieza.','Conclua Tyranny of Frieza.','boss-frieza',['STORY'],dbzLevelTip(7)],
  ['s','Super Saiyan Goku','Goku Super Saiyajin','Defeat Frieza in Super Saiyan Goku.','Derrote Freeza em Super Saiyan Goku.','super-saiyan',['STORY'],
    dbzBossTip(8,'Frieza','Aqui Goku luta como Super Saiyajin: mantenha a barra de ki alta para os ataques especiais.')],
  ['b','Escape from Yardrat','Fuga de Yardrat','Defeat Soba and escape Yardrat.','Derrote Soba e escape de Yardrat.','boss-soba',['STORY'],
    dbzBossTip(9,'Soba','É a única fase da saga Yardrat e a luta não costuma ser difícil.')],
  ['b','Future of Trunks','O Futuro de Trunks','Complete Future of Trunks.','Conclua Future of Trunks.','sword',['STORY'],dbzLevelTip(10,'A fase se passa no futuro de Trunks, contra os androides daquela linha do tempo.')],
  ['b','Last Hope','Última Esperança','Complete Last Hope.','Conclua Last Hope.','sword-glow',['STORY'],dbzLevelTip(11)],
  ['b','The Androids','Os Androides','Complete The Androids.','Conclua The Androids.','android',['STORY'],dbzLevelTip(12)],
  ['b','Prince of Saiyans','Príncipe dos Saiyajins','Complete Super Saiyan Vegeta.','Conclua Super Saiyan Vegeta.','vegeta-ss',['STORY'],dbzLevelTip(13)],
  ['b','Piccolo’s Fusion','A Fusão de Piccolo','Complete Piccolo’s Fusion.','Conclua Piccolo’s Fusion.','namekian',['STORY'],dbzLevelTip(14)],
  ['b','The Time Chamber','A Sala do Tempo','Complete The Time Chamber.','Conclua The Time Chamber.','time-chamber',['STORY'],dbzLevelTip(15)],
  ['b','Imperfect Cell','Cell Imperfeito','Complete Imperfect Cell.','Conclua Imperfect Cell.','boss-cell',['STORY'],dbzLevelTip(16)],
  ['b','Super Saiyan Gohan','Gohan Super Saiyajin','Complete Super Saiyan Gohan.','Conclua Super Saiyan Gohan.','gohan-ss',['STORY'],dbzLevelTip(17)],
  ['s','Cell Games','Jogos de Cell','Defeat every Cell Junior in The Cell Games.','Derrote todos os Cell Juniors em The Cell Games.','cell-jr',['STORY'],
    'É a fase 18 e a única com os Cell Juniors. Segundo os detonados, eles precisam ser atordoados quase ao mesmo tempo para serem derrotados: junte vários com golpes de área e finalize em sequência.'],
  ['g','The Final Showdown','O Confronto Final','Defeat Perfect Cell in The Final Showdown.','Derrote Cell Perfeito em The Final Showdown.','kamehameha',['STORY'],
    'A fase 19 é só a luta final: Gohan adolescente contra Cell Perfeito. A missão pede alcançar o Super Saiyajin 2 e vencer o choque de rajadas de ki contra Cell. Aperte o botão indicado o mais rápido possível durante o choque.'],
  ['b','Pendulum Room','Sala do Pêndulo','Replay a level in the Pendulum Room.','Jogue de novo uma fase na Sala do Pêndulo.','pendulum',['UNLOCKABLE'],
    'A Sala do Pêndulo é liberada ao terminar a história. Ela deixa repetir qualquer fase com qualquer personagem, inclusive os secretos. Entre e conclua uma fase qualquer.'],
  ['s','Legendary Super Saiyan','Super Saiyajin Lendário','Play a level as Broly.','Jogue uma fase como Broly.','broly',['UNLOCKABLE'],
    'Broly é liberado ao terminar a história, segundo guias e prévias da época. Escolha-o na Sala do Pêndulo e conclua uma fase.'],
  ['b','Father of Goku','Pai do Goku','Play a level as Bardock.','Jogue uma fase como Bardock.','bardock',['UNLOCKABLE'],
    'Bardock também é liberado ao terminar a história. Escolha-o na Sala do Pêndulo e conclua uma fase.'],
  ['s','Old Friends','Velhos Amigos','Play a level as Krillin, Tien and Yamcha.','Jogue uma fase com Kuririn, Tenshinhan e Yamcha.','z-fighters',['UNLOCKABLE'],
    'Os três são liberados ao terminar a história. Conclua ao menos uma fase com cada um na Sala do Pêndulo e use o checklist para acompanhar.'],
  ['b','Better Together','Melhor em Dupla','Finish a level in two-player co-op.','Termine uma fase em cooperativo para dois jogadores.','coop',['MULTIPLAYER ONLY'],
    'Conecte um segundo controle e chame um amigo. O cooperativo funciona nas fases da história: termine uma fase inteira com os dois jogadores.'],
  ['s','Wish Granted','Desejo Realizado','Find all seven Dragon Balls in a level.','Encontre as sete Esferas do Dragão numa fase.','dragon-balls',['COLLECTABLE'],
    'Só duas fases têm Esferas do Dragão, sete em cada (14 no total): The Mighty Nappa (fase 2, com Gohan) e Journey to Namek (fase 4, com Vegeta). Juntar as sete é obrigatório para concluir essas fases, então nenhuma esfera é perdível e o troféu vem ao terminar a fase 2.<br><br><b>The Mighty Nappa:</b> 1) debaixo de pedras numa plataforma elevada; 2) na plataforma à direita do caminho; 3) escondida nos arbustos à esquerda; 4) numa plataforma elevada à esquerda; 5) na plataforma à direita da quarta esfera; 6) no centro da última área de combate contra os Saibamen; 7) na plataforma à esquerda, depois dos Saibamen maiores.<br><br><b>Journey to Namek:</b> 1) debaixo de pedras perto da parede, no início; 2) debaixo de pedras numa bifurcação; 3) no caminho principal, perto de uma Senzu; 4) numa pequena plataforma perto de uma casa namekuseijin; 5) debaixo de pedras perto do Dende; 6) à direita, depois de subir as escadas de pedra; 7) atrás de uma casa namekuseijin destrutível.'],
  ['b','Capsule Corp.','Corporação Cápsula','Collect an upgrade capsule.','Pegue uma cápsula de melhoria.','capsule',['COLLECTABLE'],
    'Inimigos e cenário destruído soltam cápsulas e moedas. Pegue qualquer cápsula de melhoria e equipe no menu do personagem.'],
  ['g','Full Power','Poder Total','Fully upgrade a character.','Melhore um personagem ao máximo.','power-up',['GRIND'],
    'Continue juntando cápsulas e moedas ao longo da campanha e na Sala do Pêndulo até um personagem ter todas as melhorias. Repetir fases curtas com muito cenário destrutível é o jeito mais rápido.'],
];

const dbzTrophyRecords = dbzTrophyData.map(([tier,title,portuguese,english,description,art,tags,walkthrough])=>({tier,title,portuguese,english,description,art,tags,walkthrough}));

const dbzTrophyOrder = [
  26,1,25,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,
  20,21,22,23,
  24,27,0,
];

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
  secrets: [19,21,22],
};

const dbzTrophyVideos = {
  1: {id:'_jDqiUeZtKE',title:`Fase 1 — ${dbzLevels[0][1]}`,credit:'PlayGamesLK'},
  2: {id:'ugnav8FldS4',title:`Fase 2 — ${dbzLevels[1][1]}`,credit:'PlayGamesLK'},
  3: {id:'Qv36xQr3Luc',title:`Fase 3 — ${dbzLevels[2][1]}`,credit:'PlayGamesLK'},
  4: {id:'BzNh2ftuJDU',title:`Fase 4 — ${dbzLevels[3][1]}`,credit:'PlayGamesLK'},
  5: {id:'bEVuDBESPrI',title:`Fase 5 — ${dbzLevels[4][1]}`,credit:'PlayGamesLK'},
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

function dbzProgress() {
  let saved = [];
  try {
    saved = JSON.parse(localStorage.getItem(dbzSagas.storageKey) || '[]');
  } catch {}
  const total = dbzSagas.trophies.length;
  const done = new Set(Array.isArray(saved) ? saved.filter(i => Number.isInteger(i) && i > 0 && i < total) : []);
  if (done.size === total - 1) done.add(0);
  return done;
}

function dbzListEntry() {
  const game = dbzSagas;
  return `<div class="entry">${game.cover()}<div class="entrytext"><a ${dbzTrophyRoute}>${game.name}</a><br><span class="platform">${game.platform}</span></div>${guideTrophySummary(game.trophies)}</div>`;
}

const dbzTrophyGroups = ['STORY','UNLOCKABLE','COLLECTABLE','MULTIPLAYER ONLY','GRIND']
  .map(label => [label,dbzTrophyOrder.filter(i => dbzTrophyRecords[i].tags.includes(label))]);

const dbzRoadmap = [
  ['Story Mode: All 19 Levels',
    'Jogue as 19 fases em ordem, da chegada de Raditz até o Cell Perfeito. Quebre o cenário com ataques de ki para juntar cápsulas e moedas, e equipe as melhorias entre as fases. As Esferas do Dragão só aparecem em The Mighty Nappa e Journey to Namek, e as sete de cada fase são obrigatórias: Wish Granted vem junto com a fase 2.',
    [26,1,25,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19]],
  ['Pendulum Room: Hidden Characters',
    'O final libera a Sala do Pêndulo e os personagens secretos. Repita fases com Broly, Bardock, Kuririn, Tenshinhan e Yamcha.',
    [20,21,22,23]],
  ['Co-op & Cleanup',
    'Chame um segundo jogador para terminar uma fase em cooperativo e continue repetindo fases até um personagem ter todas as melhorias.',
    [24,27,0]],
];

const dbzChecklists = {
  19: ['As 19 fases', dbzLevels.map(([saga,name,boss],i) => `${i+1}. ${name} — ${saga}${boss?` (chefe: ${boss})`:''}`)],
  23: ['Personagens secretos jogados', ['Broly','Bardock','Kuririn','Tenshinhan','Yamcha']],
};

const dbzChecklistKey = 'retroprofiles-dbz-guide-v1';

function dbzChecklistState() {
  try {
    const saved = JSON.parse(localStorage.getItem(dbzChecklistKey));
    if (saved && typeof saved === 'object' && !Array.isArray(saved)) return saved;
  } catch {}
  return {};
}

function dbzChecklist(i) {
  if (!dbzChecklists[i]) return '';
  const [label,items] = dbzChecklists[i];
  const saved = dbzChecklistState();
  return `<details class="guide-checklist" lang="pt-BR">
    <summary>${esc(label)}</summary>
    ${items.map((item,index) => {
      const key = `${i}-${index}`;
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
  return `<a class="${tier}" lang="en" href="#dbz-trophy-${i}" data-dbz-earned="${earned.has(i)}">${cup(tier,true)}${name}</a>`;
}

function dbzStageCards(ids, earned) {
  return `<div class="guide-cards">${ids.map(i => {
    const [tier,name,description] = dbzSagas.trophies[i];
    return `<div class="guide-card ${earned.has(i)?'earned':''}" data-dbz-earned="${earned.has(i)}">
      ${dbzTrophyBadge(i)}
      <a href="#dbz-trophy-${i}"><span class="${tier}" lang="en">${name}</span><small>${description}</small></a>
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
    <div class="guide-intro"><p>Platina personalizada para a versão de PlayStation 2. Uma campanha de 19 fases cobre das sagas dos Saiyajins até os Jogos de Cell. Depois do final, a Sala do Pêndulo permite repetir qualquer fase com qualquer personagem, então nenhum troféu fica perdido. Detalhes de desbloqueio seguem guias e prévias da época e podem variar entre versões.</p></div>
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
    <div class="guide-intro"><h3 lang="en">Levels &amp; Bosses</h3></div>
    <div class="guide-intro sh4-endings"><table lang="en">
      <thead><tr><th scope="col">#</th><th scope="col">Saga</th><th scope="col">Level</th><th scope="col">Boss</th></tr></thead>
      <tbody>${dbzLevels.map(([saga,name,boss],i) => `<tr><th scope="row">${i+1}</th><td>${esc(saga)}</td><td>${esc(name)}</td><td>${esc(boss||'—')}</td></tr>`).join('')}</tbody>
    </table></div>
    <div class="guide-intro"><p>Pedras, plantas e árvores podem ser destruídas com ataques de ki e escondem cápsulas e moedas. As Esferas do Dragão só aparecem nas fases 2 e 4. Explore cada área antes de seguir: as melhorias deixam as lutas contra chefes bem mais fáceis.</p></div>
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
    const complete = earned.has(i);
    const header = `<div class="icon sh4-trophy-icon">${dbzTrophyBadge(i)}</div>
      <div class="entrytext">${guide?`<h3 lang="en">${name}</h3>`:`<b>${name}</b>`}<p lang="pt-BR">${description}</p></div>
      ${guide?'':'<div class="rarity">—<small>No rarity data</small></div>'}
      <button class="tierbutton" data-dbz-i="${i}" ${i===0?'disabled':''} aria-label="${i===0?'Automatic platinum':(complete?'Unmark ':'Mark ')+name}">
        ${cup(tier)}<small>${complete?'Earned':i===0?'Auto':'Mark'}</small>
      </button>`;
    if (!guide) return `<div id="dbz-trophy-${i}" class="trophy ${complete?'earned':''}" data-trophy-tier="${tier}">${header}</div>`;
    return `<article id="dbz-trophy-${i}" class="guide-detail sh4-guide-entry" tabindex="-1" data-dbz-earned="${complete}">
      <div class="trophy sh4-guide-trophy ${complete?'earned':''}">${header}</div>
      <p class="sh4-trophy-walkthrough" lang="pt-BR">${walkthrough}</p>
      ${dbzTrophyVideos[i]?guideVideo(dbzTrophyVideos[i]):''}
      ${dbzChecklist(i)}
    </article>`;
  }).join('');
  main.innerHTML = `<div class="gamebar">
    <div class="crumb"><a href="#guides" data-page="guide-catalog">Guides</a> ❯ ${game.name}${guide?' ❯ Trophy Guide':''}</div>
    <div class="tabs"><button ${dbzTrophyRoute} class="${guide?'':'active'}">Trophies</button><button ${game.route} class="${guide?'active':''}">Trophy Guide</button></div>
  </div>
  <div class="gamegrid ${guide?'guide-layout sh4-guide-layout':''}">
    <div class="sh4-main">
      ${guide?dbzGuideContent(earned):gameGuideShortcut('dbz')}
      <section class="guidebox">
        <h2 class="heading">${guide?'Trophy Guide':game.name+' · Trophies'}</h2>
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
  const earned = dbzProgress();
  if (earned.has(index)) earned.delete(index);
  else earned.add(index);
  localStorage.setItem(dbzSagas.storageKey, JSON.stringify([...earned].filter(i => i > 0)));
  const scroll = window.scrollY;
  render();
  const updated = $('main').querySelector(`[data-dbz-i="${index}"]`);
  if (updated?.closest('[hidden]')) $('dbz-hide-earned')?.focus({preventScroll:true});
  else updated?.focus({preventScroll:true});
  window.scrollTo(0,scroll);
}
