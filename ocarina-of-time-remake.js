// The Legend of Zelda: Ocarina of Time (Nintendo Switch 2, 2026).
// IDs 0–44 mirror the N64 guide in ocarina-of-time-guide.js so the remake keeps the
// same objectives; IDs 45+ cover features that only exist in the remake.

const ootrTipOverrides = {
  0:'Marque os outros 50 troféus. O RetroProfiles libera a platina automaticamente quando a lista estiver completa.',
  2:'Explore por região e idade. Nas áreas externas, volte à noite quando necessário. Derrote a aranha e recolha o token com o Boomerang, Hookshot ou Longshot quando estiver fora do alcance. Algumas Skulltulas mudaram de lugar no remake, então use o vídeo do Switch 2 abaixo em vez das rotas do N64 e confirme o total de 100 na Quest Status.',
  3:'O remake mantém os 36 Pedaços de Coração, mas alguns mudaram de lugar ou foram trocados em relação ao N64. Some os três corações iniciais e os oito Heart Containers dos chefes para chegar a 20. Nenhum fragmento é perdível, mas vários exigem voltar com itens novos ou trocar de idade. Siga o vídeo do Switch 2 abaixo e use o checklist de regiões para acompanhar.',
  5:'Junte os sete Cuccos de Kakariko, ganhe o jogo dos Super Cuccos no Lon Lon Ranch e entregue a carta de Ruto a King Zora para liberar a terceira garrafa. Para a quarta, como adulto, monte Epona, derrube os dez Big Poes de Hyrule Field com flechas e guarde cada espírito em uma garrafa vazia. Entregue-os ao Poe Collector em Castle Town.',
};

const ootrRemakeTrophies = [
  ['b','Leap of Faith','Salto de Fé','Jump using the new jump button.','Pule usando o novo botão de pulo.','leap-of-faith.webp','NEW IN REMAKE',
    'O remake adiciona um botão de pulo, além da câmera livre e da corrida ao segurar o rolamento. Confira o mapeamento em Opções e pule em qualquer área aberta, como Kokiri Forest, logo no começo.'],
  ['b','Humming Hero','Melodia Cantarolada','Play a song on the ocarina through the Switch 2 microphone.','Toque uma música da ocarina pelo microfone do Switch 2.','humming-hero.webp','NEW IN REMAKE',
    'Ative a entrada por microfone e cantarole ou toque a melodia em uma ocarina real perto do console. Zelda’s Lullaby ou Saria’s Song são boas primeiras tentativas. Se o reconhecimento falhar, use um lugar silencioso e notas mais longas.'],
  ['b','Threads of Time','Fios do Tempo','Complete a mission tracked in the Threads of Time log.','Conclua uma missão acompanhada pelo registro Threads of Time.','threads-of-time.webp','NEW IN REMAKE',
    'Threads of Time é o novo registro de missões e eventos da história. Abra-o no menu, escolha um objetivo ativo e conclua-o. A primeira missão da história, em Kokiri Forest, já conta.'],
  ['b','Hall of Fallen Foes','Salão dos Inimigos Derrotados','Visit the Hall of Fallen Foes.','Visite o Hall of Fallen Foes.','hall-of-fallen-foes.webp','NEW IN REMAKE',
    'Os guias do Switch 2 indicam que o salão abre depois do Forest Temple. Volte a ser criança com a Master Sword e durma na cama verde brilhante da casa ao sul de Kakariko Village para entrar. Os guias ainda divergem sobre o gatilho exato; se a cama não brilhar, avance a história e confira de novo. Lá dentro, examine uma das estátuas para marcar o troféu.'],
  ['s','Rematch','Revanche','Win a boss rematch in the Hall of Fallen Foes.','Vença uma revanche contra um chefe no Hall of Fallen Foes.','rematch.webp','NEW IN REMAKE',
    'Escolha um chefe já derrotado no salão. Leve fadas em garrafas e use as mesmas estratégias dos troféus de cada dungeon. Queen Gohma ou King Dodongo são as revanches mais curtas.'],
  ['g','Boss Rush','Maratona de Chefes','Clear a boss rush in the Hall of Fallen Foes.','Conclua uma maratona de chefes no Hall of Fallen Foes.','boss-rush.webp','NEW IN REMAKE',
    'As maratonas são iniciadas pelas estátuas de coruja do salão. Os guias citam três provas, e a última, Trial of the Hero of Time, termina em Ganondorf e Ganon. Vá com os 20 corações, a magia dobrada, Nayru’s Love, a Biggoron’s Sword e garrafas com fadas. Os guias divergem sobre a vida passar de uma luta para outra; se cair, volte ao início da prova.'],
];

const ootrClassicGoalArtwork = [
  'legend-reborn.webp','ganon.webp','skulltula-token.webp','heart-container.webp','biggoron-sword.webp',
  'bottles.webp','ocarina-maestro.webp','great-fairy.webp','mask-of-truth.webp','six-sages.webp',
  'fully-equipped.webp','ice-arrow.webp','horseback-archery.webp','bombchu-bowling.webp','golden-scale.webp',
  'hylian-loach.webp','epona.webp','kokiri-sword.webp','gohma.webp','king-dodongo.webp',
  'barinade.webp','royal-ocarina.webp','master-sword.webp','phantom-ganon.webp','volvagia.webp',
  'morpha.webp','dark-link.webp','bongo-bongo.webp','twinrova.webp','ganondorf.webp',
  'lens-of-truth.webp','iron-boots.webp','gerudo-pass.webp','hookshot-race.webp','light-arrow.webp',
  'quick-runner.webp','shooting-gallery.webp','treasure-chest.webp','young-angler.webp','silver-scale.webp',
  'frog-chorus.webp','cuccos.webp','richard.webp','scarecrow-song.webp','tunics.webp',
];

const ootrTrophyData = [
  ...ootTrophyData.map((t,i)=>({...t,art:ootrClassicGoalArtwork[i],tip:ootrTipOverrides[i]||t.tip})),
  ...ootrRemakeTrophies.map(([tier,title,portugueseTitle,englishDescription,description,art,tag,tip])=>({
    tier,title,portugueseTitle,englishDescription,description,art,tag,tip,
  })),
];
ootrTrophyData[0] = {...ootrTrophyData[0],title:'Legend Reborn',portugueseTitle:'Lenda Renascida'};

const ootrTrophyOrder = [
  0,
  45,46,47,17,18,19,20,21,22,33,23,24,31,26,25,30,27,32,28,9,34,29,1,
  16,4,3,2,6,5,7,8,11,14,10,
  12,13,15,35,36,37,38,39,40,41,42,43,44,
  48,49,50,
];

const ootRemake = {
  id: 'ootr',
  name: 'The Legend of Zelda: Ocarina of Time (Remake)',
  title: 'The Legend of Zelda: Ocarina of Time (Remake) Trophy Guide',
  platform: 'NS2',
  platformName: 'Nintendo Switch 2',
  route: 'data-page="ootr-guide"',
  hash: 'ocarina-of-time-remake-guide',
  coverPath: 'assets/covers/ocarina-of-time-remake-cover.webp',
  cover: () => `<div class="cover ootr-cover"><img src="${ootRemake.coverPath}" alt=""></div>`,
  difficulty: '4/10',
  playthroughs: 1,
  hours: 45,
  storageKey: 'retroprofiles-ootr-v1',
  trophies: ootrTrophyData.map(({tier,portugueseTitle,title,description,tip}) => [tier,title,description,tip]),
};

function ootrTrophyBadge(i) {
  const {art} = ootrTrophyData[i];
  return `<span class="sh4-trophy-art ootr-trophy-art" data-art="${art}"><img src="assets/ootr-trophy-art/${art}" alt="" loading="lazy"></span>`;
}

const ootrTrophyListText = {
  en: ootrTrophyData.map(({englishDescription}) => englishDescription),
  pt: ootrTrophyData.map(({portugueseTitle}) => portugueseTitle),
  secrets: [1,26,29,50],
};

const ootrTrophyRoute = 'data-page="ootr-trophies"';

function ootrProgress() {
  let saved = [];
  try {
    saved = JSON.parse(localStorage.getItem(ootRemake.storageKey) || '[]');
  } catch {}
  const total = ootRemake.trophies.length;
  const done = new Set(Array.isArray(saved) ? saved.filter(i => Number.isInteger(i) && i > 0 && i < total) : []);
  if (done.size === total - 1) done.add(0);
  return done;
}

function ootrListEntry() {
  const game = ootRemake;
  return `<div class="entry">${game.cover()}<div class="entrytext"><a ${ootrTrophyRoute}>${game.name}</a><br><span class="platform">${game.platform}</span></div>${guideTrophySummary(game.trophies)}</div>`;
}

const ootrTrophyGroups = ['STORY','UNMISSABLE','NEW IN REMAKE','COLLECTABLE','SIDE QUEST','MINIGAME']
  .map(label => [label,ootrTrophyOrder.filter(i => label === 'UNMISSABLE' ? ootrTrophyData[i].tier !== 'p' : ootrTrophyData[i].tag === label)]);

const ootrRoadmap = [
  ['New Controls & the Three Spiritual Stones',
    'Comece como criança e experimente logo os recursos novos: pule, toque uma música pelo microfone e conclua a primeira missão do Threads of Time. Depois siga a mesma rota do N64: abra Death Mountain, obtenha as três pedras e recupere a Ocarina of Time. Aproveite a noite no Market e as visitas a Lake Hylia para os objetivos infantis e ensine uma melodia a Bonooru antes de avançar o tempo.',
    [45,46,47,17,18,19,39,20,21,8,13,36,38,41,42,22]],
  ['Forest, Fire & Water',
    'Já adulto, obtenha Epona e o Hookshot. Pegue o Fairy Bow no Forest Temple, o Megaton Hammer no Fire Temple e o Longshot no Water Temple. As Iron Boots da Ice Cavern abrem a rota de Morpha. Volte à tumba de Dampé para o desafio de tempo.',
    [16,33,23,24,31,26,25,35]],
  ['Shadow, Spirit & Gerudo',
    'Volte criança para obter a Lens of Truth antes do Shadow Temple. Liberte os carpinteiros, atravesse o deserto e complete o Spirit Temple nas duas idades para conseguir as Silver Gauntlets e o Mirror Shield. Reserve uma visita ao Gerudo Training Ground e duas pontuações no arco a cavalo. Receba as Light Arrows ao reunir os medalhões.',
    [30,27,32,28,9,11,34,12]],
  ['Collectibles & Side Quests',
    'Use a troca de idade para fechar corações, Skulltulas, músicas e recompensas das fadas. Complete a troca de Biggoron, reúna os dez Big Poes para a última garrafa e trate o Hylian Loach como uma pescaria separada da Golden Scale. Salve antes da reta final para poder voltar aos objetivos opcionais.',
    [2,3,4,5,6,7,10,14,15,37,40,43,44]],
  ['Ganon & the Hall of Fallen Foes',
    'Use as Light Arrows no castelo, derrote Ganondorf no topo da torre e fuja com Zelda. Recupere a Master Sword e acerte o golpe final em Ganon. Com o equipamento completo, visite o Hall of Fallen Foes, vença uma revanche e encare a maratona de chefes antes de conferir a platina.',
    [29,1,48,49,50,0]],
];

const ootrChecklists = {
  2:['Kokiri Forest / Lost Woods / Sacred Forest Meadow','Hyrule Field / Market / Castle','Kakariko / Graveyard','Death Mountain / Goron City','Zora’s River / Domain / Fountain','Lake Hylia / Lon Lon Ranch','Gerudo Valley / Fortress / Desert','Todas as dungeons'],
  4:['Pocket Egg / Pocket Cucco','Cojiro','Odd Mushroom / Odd Potion','Poacher’s Saw','Broken Goron’s Sword','Prescription / Eyeball Frog','Eye Drops','Claim Check / Biggoron’s Sword'],
  5:['Cuccos de Kakariko','Super Cuccos','Carta de Ruto','10 Big Poes entregues ao Poe Collector'],
  6:['Zelda’s Lullaby','Epona’s Song','Saria’s Song','Sun’s Song','Song of Time','Song of Storms','Minuet of Forest','Bolero of Fire','Serenade of Water','Requiem of Spirit','Nocturne of Shadow','Prelude of Light'],
  7:['Death Mountain Trail','Hyrule Castle','Zora’s Fountain','Death Mountain Crater','Desert Colossus','Ganon’s Castle'],
  8:['Keaton Mask — guarda de Kakariko','Skull Mask — Skull Kid de Lost Woods','Spooky Mask — garoto no cemitério','Bunny Hood — Running Man em Hyrule Field','Pague as vendas e pegue a Mask of Truth'],
  9:['Light Medallion','Forest Medallion','Fire Medallion','Water Medallion','Shadow Medallion','Spirit Medallion'],
  10:['Bombas: 40','Flechas: 50','Carteira: 500'],
  12:['1.000 pontos e Pedaço de Coração','1.500 pontos e upgrade da aljava'],
  13:['Pedaço de Coração','Upgrade da Bomb Bag'],
  40:['Fragmento da Song of Storms','Fragmento do jogo das borboletas'],
  44:['Kokiri Tunic','Goron Tunic','Zora Tunic','Kokiri Boots','Iron Boots','Hover Boots'],
  50:['Queen Gohma','King Dodongo','Barinade','Phantom Ganon','Volvagia','Morpha','Bongo Bongo','Twinrova','Ganondorf / Ganon'],
};

const ootrTrophyVideos = {
  2:{id:'HAWjxTJVT6A',title:'As 100 Gold Skulltulas do remake, do início ao fim (Switch 2)',credit:'vAnother Level'},
  3:{id:'FEsNEmLUGL8',title:'Os 36 Pedaços de Coração do remake, em ordem (Switch 2)',credit:'YTSunny'},
  48:{id:'Vp-PELSrlAU',title:'Como chegar ao Hall of Fallen Foes',credit:'Ape Knight Gaming'},
  50:{id:'Y2KjdGsDMO4',title:'Trial of the Hero of Time — maratona final de chefes (spoilers)',credit:'BeardBear'},
};

const ootrChecklistKey = 'retroprofiles-ootr-guide-v1';

function ootrChecklistState() {
  try {
    const saved = JSON.parse(localStorage.getItem(ootrChecklistKey));
    if (saved && typeof saved === 'object' && !Array.isArray(saved)) return saved;
  } catch {}
  return {};
}

function ootrChecklist(i) {
  const items = ootrChecklists[i];
  if (!items) return '';
  const saved = ootrChecklistState();
  return `<details class="guide-checklist" lang="pt-BR">
    <summary>Checklist</summary>
    ${items.map((item,index) => {
      const key = `${i}-${index}`;
      return `<label class="guide-check"><input type="checkbox" data-ootr-check="${key}" ${saved[key]?'checked':''}> ${esc(item)}</label>`;
    }).join('')}
  </details>`;
}

const ootrGuideSections = [
  ['ootr-overview', 'Overview'],
  ['ootr-roadmap', 'Roadmap'],
  ['ootr-strategies', 'Remake Changes'],
];

let ootrHideEarned = false;
let ootrActiveSection = 'ootr-overview';

function ootrTrophyLink(i, earned) {
  const [tier,name] = ootRemake.trophies[i];
  return `<a class="${tier}" lang="en" href="#ootr-trophy-${i}" data-ootr-earned="${earned.has(i)}">${cup(tier,true)}${name}</a>`;
}

function ootrStageCards(ids, earned) {
  return `<div class="guide-cards">${ids.map(i => {
    const [tier,name,description] = ootRemake.trophies[i];
    return `<div class="guide-card ${earned.has(i)?'earned':''}" data-ootr-earned="${earned.has(i)}">
      ${ootrTrophyBadge(i)}
      <a href="#ootr-trophy-${i}"><span class="${tier}" lang="en">${name}</span><small>${description}</small></a>
    </div>`;
  }).join('')}</div>`;
}

function ootrGuideContent(earned) {
  return `<section id="ootr-overview" tabindex="-1" class="guidebox" lang="pt-BR">
    <h2 class="heading" lang="en">Overview</h2>
    ${guideOverviewMetrics(ootRemake)}
    <div class="guide-tags" lang="en">${ootrTrophyGroups.map(([label,ids]) =>
      `<div class="guide-tagrow">${guideTagBadge(label)}<div>${ids.map(i => ootrTrophyLink(i,earned)).join('')}</div></div>`
    ).join('')}</div>
    <div class="guide-intro"><p>Platina personalizada para o remake de Nintendo Switch 2 (5 de novembro de 2026), com spoilers. A lista parte dos 45 troféus do guia de Nintendo 64 do RetroProfiles, já que o remake mantém a história, as regiões e as dungeons, e acrescenta seis troféus para os recursos novos. As rotas e quantidades de colecionáveis seguem a versão original; confira no jogo se algum detalhe mudou. O progresso é separado do Ocarina of Time de N64.</p></div>
  </section>
  <section id="ootr-roadmap" tabindex="-1" class="guidebox" lang="pt-BR">
    <h2 class="heading" lang="en">Roadmap</h2>
    ${ootrRoadmap.map(([title,description,ids],stage) => `<section class="guide-stage">
      <h2 lang="en">Stage ${stage+1}: ${esc(title)}</h2>
      <p>${description}</p>
      ${ootrStageCards(ids,earned)}
    </section>`).join('')}
  </section>
  <section id="ootr-strategies" tabindex="-1" class="guidebox" lang="pt-BR">
    <h2 class="heading" lang="en">Remake Changes</h2>
    <ul class="sh4-references">
      <li>Botão de pulo, câmera livre e corrida ao segurar o rolamento.</li>
      <li>Ocarina pelo microfone do Switch 2: cantarole ou toque uma ocarina real.</li>
      <li>Threads of Time: registro de missões e eventos da história, com uma tapeçaria do progresso.</li>
      <li>Hall of Fallen Foes: museu dos inimigos com revanches e maratona de chefes.</li>
      <li>Dublagem completa e trilha orquestrada.</li>
    </ul>
    <div class="guide-intro"><h3 lang="en">References</h3></div>
    <ul class="sh4-references">
      <li><a href="https://www.gematsu.com/2026/06/the-legend-of-zelda-ocarina-of-time-remake-announced-for-switch-2" lang="en">Announcement (Gematsu)</a></li>
      <li><a href="https://www.creativebloq.com/reviews/the-legend-of-zelda-ocarina-of-time-review-a-sublime-remake-that-enhances-and-enchants-in-equal-measure" lang="en">Review: new features (Creative Bloq)</a></li>
      <li><a href="https://www.gamebrief.net/blog/ocarina-of-time-remake-changes-2026" lang="en">What’s new vs the N64 (GameBrief)</a></li>
    </ul>
  </section>`;
}

function ootrSidebar(game, earned, completion) {
  const total = game.trophies.length;
  const totalPoints = game.trophies.reduce((sum,[tier]) => sum + tierPoints[tier],0);
  const wide = window.matchMedia?.('(min-width: 821px)').matches;
  return `<aside class="sh4-sidebar guide-side" aria-label="Ocarina of Time remake guide sidebar">
    <section class="guidebox sh4-game-card">
      <div class="sh4-sidebar-art"><img src="${game.coverPath}" alt="${game.name} (Switch 2)"></div>
      <div class="sh4-game-meta">
        <span class="platform">${game.platform}</span>
        <div>${medals(false,game.trophies)}<br><small>${total} Trophies · ${totalPoints.toLocaleString('en-US')} Points</small></div>
      </div>
    </section>
    <section class="guidebox sh4-progress" aria-labelledby="ootr-progress-title">
      <h2 id="ootr-progress-title" class="heading">Progress</h2>
      <div class="guide-options">
        <b>${earned.size} / ${total} earned · ${completion}%</b>
        <div class="progress" role="progressbar" aria-label="Trophies earned" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${earned.size}"><div class="fill" style="width:${completion}%"></div></div>
        <label><input type="checkbox" id="ootr-hide-earned" ${ootrHideEarned?'checked':''}> Hide earned trophies</label>
        <small>Custom trophies · Local progress</small>
      </div>
    </section>
    <details class="guidebox sh4-guide-contents" ${wide?'open':''}>
      <summary class="heading">Guide Contents</summary>
      <div class="guide-index">
        ${ootrGuideSections.map(([id,label]) => `<a href="#${id}">${label}</a>`).join('')}
        ${ootrTrophyOrder.map(i => ootrTrophyLink(i,earned)).join('')}
      </div>
    </details>
  </aside>`;
}

function bindOotrGuide(main) {
  const hide = $('ootr-hide-earned');

  function applyFilters() {
    main.querySelectorAll('[data-ootr-earned="true"]').forEach(item => {
      item.hidden = ootrHideEarned;
    });
    main.querySelectorAll('.guide-tagrow,.guide-cards').forEach(group => {
      group.hidden = !group.querySelector('[data-ootr-earned]:not([hidden])');
    });
  }

  function highlight() {
    main.querySelectorAll('.sh4-guide-contents a').forEach(link => {
      const active = link.hash === '#' + ootrActiveSection;
      link.classList.toggle('active',active);
      if (active) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
  }

  hide.onchange = () => {
    ootrHideEarned = hide.checked;
    applyFilters();
  };

  main.querySelectorAll('[data-ootr-check]').forEach(input => {
    input.onchange = () => {
      const saved = ootrChecklistState();
      const key = input.dataset.ootrCheck;
      if (input.checked) saved[key] = true;
      else delete saved[key];
      localStorage.setItem(ootrChecklistKey,JSON.stringify(saved));
    };
  });

  main.querySelectorAll('a[href^="#ootr-"]').forEach(link => {
    link.onclick = event => {
      const target = $(link.hash.slice(1));
      if (!target || target.hidden) return;
      event.preventDefault();
      ootrActiveSection = target.id;
      highlight();
      target.focus({preventScroll:true});
      target.scrollIntoView({block:'start'});
    };
  });
  applyFilters();
  highlight();
}

function renderOcarinaRemake(main) {
  const guide = page === 'ootr-guide';
  const game = ootRemake;
  const earned = ootrProgress();
  const total = game.trophies.length;
  const completion = Math.floor(earned.size / total * 100);
  const stats = [[1,'Game owners (local)'],['—','Recent players'],[Number(earned.has(0)),'Platinum achievers (local)'],[completion+'%','Your completion'],[earned.size,'Trophies earned (local)'],[Number(earned.has(0)),'100% completed (local)']];
  $('stats').innerHTML = stats.map(([value,label]) => `<div class="stat"><b>${value}</b><small>${label}</small></div>`).join('');
  const rows = ootrTrophyOrder.map(i => {
    const [tier,name,description,walkthrough] = game.trophies[i];
    const complete = earned.has(i);
    const header = `<div class="icon sh4-trophy-icon">${ootrTrophyBadge(i)}</div>
      <div class="entrytext">${guide?`<h3 lang="en">${name}</h3>`:`<b>${name}</b>`}<p lang="pt-BR">${description}</p></div>
      ${guide?'':'<div class="rarity">—<small>No rarity data</small></div>'}
      <button class="tierbutton" data-ootr-i="${i}" ${i===0?'disabled':''} aria-label="${i===0?'Automatic platinum':(complete?'Unmark ':'Mark ')+name}">
        ${cup(tier)}<small>${complete?'Earned':i===0?'Auto':'Mark'}</small>
      </button>`;
    if (!guide) return `<div id="ootr-trophy-${i}" class="trophy ${complete?'earned':''}" data-trophy-tier="${tier}">${header}</div>`;
    return `<article id="ootr-trophy-${i}" class="guide-detail sh4-guide-entry" tabindex="-1" data-ootr-earned="${complete}">
      <div class="trophy sh4-guide-trophy ${complete?'earned':''}">${header}</div>
      <p class="sh4-trophy-walkthrough" lang="pt-BR">${walkthrough}</p>
      ${ootrTrophyVideos[i]?guideVideo(ootrTrophyVideos[i]):''}
      ${ootrChecklist(i)}
    </article>`;
  }).join('');
  main.innerHTML = `<div class="gamebar">
    <div class="crumb"><a href="#guides" data-page="guide-catalog">Guides</a> ❯ ${game.name}${guide?' ❯ Trophy Guide':''}</div>
    <div class="tabs"><button ${ootrTrophyRoute} class="${guide?'':'active'}">Trophies</button><button ${game.route} class="${guide?'active':''}">Trophy Guide</button></div>
  </div>
  <div class="gamegrid ${guide?'guide-layout sh4-guide-layout':''}">
    <div class="sh4-main">
      ${guide?ootrGuideContent(earned):gameGuideShortcut('ootr')}
      <section class="guidebox">
        <h2 class="heading">${guide?'Trophy Guide':game.name+' · Trophies'}</h2>
        ${guide?'':`<div class="tools">
          <input id="ootr-search" type="search" aria-label="Search trophies" placeholder="Search trophies">
          <select id="ootr-filter" aria-label="Filter trophies">${[
            ['all','All trophies'],['earned','Earned'],['locked','Unearned'],['p','Platinum'],['g','Gold'],['s','Silver'],['b','Bronze'],
          ].map(([value,label])=>`<option value="${value}">${label}</option>`).join('')}</select>
        </div>`}
        <div id="${guide?'ootr-guide-list':'ootr-list'}">${rows}</div>
        ${guide?'':'<div id="ootr-trophy-empty" class="empty" role="status" hidden>No trophies found.</div>'}
      </section>
    </div>
    ${guide?ootrSidebar(game,earned,completion):gameSidebar('ootr',earned,game.trophies)}
  </div>`;
  if (guide) bindOotrGuide(main);
}

function toggleOotrTrophy(button) {
  const index = Number(button.dataset.ootrI);
  if (!Number.isInteger(index) || index < 1 || index >= ootRemake.trophies.length) return;
  const earned = ootrProgress();
  if (earned.has(index)) earned.delete(index);
  else earned.add(index);
  localStorage.setItem(ootRemake.storageKey, JSON.stringify([...earned].filter(i => i > 0)));
  const scroll = window.scrollY;
  render();
  const updated = $('main').querySelector(`[data-ootr-i="${index}"]`);
  if (updated?.closest('[hidden]')) $('ootr-hide-earned')?.focus({preventScroll:true});
  else updated?.focus({preventScroll:true});
  window.scrollTo(0,scroll);
}
