// Ghost Rider (PS2, 2007) — custom trophy list and guide.
const grChapters = [
  ['Arrival in Hell','Terrorsmith'],['Hell’s Highway',''],['Meet the Devil',''],['Hell Scrapper Duel','Vengeance'],
  ['A New Face in Town',''],['The Valley of Death',''],['The Mine’s Dark Heart','Earth Elemental'],['Back to the Surface',''],
  ['Desert Rain',''],['Lightning Strikes','Lilith'],['Perimeter Breach',''],['Flooded Depths',''],
  ['The Lower Levels','Water Elemental'],['Swimming with Sharks',''],['Back on Top',''],['In Blackout’s Wake','Blackout'],
  ['Bar Fight',''],['City Limits',''],['Civil Disturbance',''],['The Danger Zone',''],
  ['High Rise',''],['Ride Like the Wind',''],['The Church Awaits',''],['Psycho Storm','Scarecrow'],
  ['All the Fun of the Fair',''],['Route 666',''],['Demon Bayou','Muck Monster'],['Carnival Return',''],
  ['The Summit',''],['Hell on Earth','Blackheart'],
];

const grBossTip = (chapter, boss) => `O chefe ${boss} fica no capítulo ${chapter} (${grChapters[chapter-1][0]}). Entre com a barra de vida cheia e compre melhorias de vida e espírito na loja antes. Mantenha distância nos ataques fortes, quebre a defesa com combos de corrente e guarde o espírito para o Hellfire quando ele abrir a guarda. O vídeo mostra a luta inteira.`;

const grTrophyData = [
  ['p','Spirit of Vengeance','Espírito da Vingança','Earn every other trophy.','Obtenha todos os outros troféus.','flame-skull',[],
    'Marque os outros 29 troféus conforme cumprir cada objetivo. A platina é liberada automaticamente pelo RetroProfiles.'],
  ['b','Welcome to Hell','Bem-vindo ao Inferno','Defeat the Terrorsmith in Arrival in Hell.','Derrote o Terrorsmith em Arrival in Hell.','boss-terrorsmith',['STORY'],grBossTip(1,'Terrorsmith')],
  ['b','Meet the Devil','Encontro com o Diabo','Complete Meet the Devil.','Conclua Meet the Devil.','chapter-devil',['STORY'],
    'É o capítulo 3. Siga até o fim enfrentando as ondas de inimigos. Use o tempo entre os capítulos para gastar almas na loja: golpes novos deixam o resto da campanha bem mais fácil.'],
  ['b','Scrapper Duel','Duelo na Estrada','Defeat Vengeance in Hell Scrapper Duel.','Derrote Vengeance em Hell Scrapper Duel.','boss-vengeance',['STORY'],grBossTip(4,'Vengeance')],
  ['b','Rock Bottom','No Fundo da Mina','Defeat the Earth Elemental.','Derrote o Elemental da Terra.','boss-earth',['STORY'],grBossTip(7,'Earth Elemental')],
  ['b','Lightning Strikes','Raio Certeiro','Defeat Lilith in Lightning Strikes.','Derrote Lilith em Lightning Strikes.','boss-lilith',['STORY'],grBossTip(10,'Lilith')],
  ['b','Tidal Breaker','Quebra-Ondas','Defeat the Water Elemental.','Derrote o Elemental da Água.','boss-water',['STORY'],grBossTip(13,'Water Elemental')],
  ['b','Blackout','Apagão','Defeat Blackout in In Blackout’s Wake.','Derrote Blackout em In Blackout’s Wake.','boss-blackout',['STORY'],grBossTip(16,'Blackout')],
  ['s','Harvest of Fear','Colheita do Medo','Defeat Scarecrow and rescue Roxanne.','Derrote Scarecrow e resgate Roxanne.','boss-scarecrow',['STORY'],
    grBossTip(24,'Scarecrow') + ' Roxanne fica presa na igreja no capítulo anterior, The Church Awaits.'],
  ['b','Bayou Cleanup','Limpeza no Pântano','Defeat the Muck Monster in Demon Bayou.','Derrote o Muck Monster em Demon Bayou.','boss-muck',['STORY'],grBossTip(27,'Muck Monster')],
  ['g','Hell on Earth','Inferno na Terra','Defeat Blackheart and finish the story.','Derrote Blackheart e termine a história.','boss-blackheart',['STORY'],
    'No capítulo 30, Blackheart vira um monstro do tamanho de um prédio e a luta acontece nos telhados. Corra pelo telhado desviando dos golpes, ataque quando ele expuser o ponto fraco e guarde o Hellfire para as fases finais da luta. Use o checklist para acompanhar os 30 capítulos.'],
  ['b','Back to the Surface','De Volta à Superfície','Complete Back to the Surface.','Conclua Back to the Surface.','chapter-surface',['STORY'],
    'É o capítulo 8, logo depois do Elemental da Terra. Nada pode ser perdido: siga até o fim e aproveite para juntar almas.'],
  ['b','Bar Fight','Briga de Bar','Complete Bar Fight.','Conclua Bar Fight.','chapter-bar',['STORY'],
    'É o capítulo 17. A luta acontece em espaço fechado: use golpes de área da corrente para não ser cercado.'],
  ['b','All the Fun of the Fair','Diversão no Parque','Complete All the Fun of the Fair.','Conclua All the Fun of the Fair.','chapter-fair',['STORY'],
    'É o capítulo 25, no parque de diversões, logo depois de Scarecrow. Mantenha o espírito cheio para as ondas maiores de inimigos.'],
  ['b','Route 666','Rota 666','Complete Route 666.','Conclua Route 666.','chapter-route',['STORY'],
    'É o capítulo 26. Siga em frente até o fim; se morrer, o jogo recomeça no último checkpoint.'],
  ['b','The Summit','O Cume','Complete The Summit.','Conclua The Summit.','chapter-summit',['STORY'],
    'É o capítulo 29, o último antes do confronto com Blackheart. Antes de seguir para o capítulo final, gaste as almas em vida e espírito.'],
  ['b','Hell’s Highway','Rodovia do Inferno','Complete Hell’s Highway.','Conclua Hell’s Highway.','bike',['STORY'],
    'É o capítulo 2. Acelere, desvie dos obstáculos e use a corrente nos inimigos que se aproximarem.'],
  ['b','Ride Like the Wind','Como o Vento','Complete Ride Like the Wind.','Conclua Ride Like the Wind.','bike-fast',['STORY'],
    'É o capítulo 22. Mantenha a velocidade e ataque os inimigos que chegarem pelos lados.'],
  ['b','Soul Trader','Mercador de Almas','Spend souls on a new combat move.','Gaste almas num golpe novo.','soul',['UNLOCKABLE'],
    'Os inimigos derrotados soltam almas. Entre na loja de melhorias entre os capítulos e compre qualquer golpe novo.'],
  ['b','Comic Collector','Colecionador de HQs','Unlock a comic book with souls.','Desbloqueie um quadrinho com almas.','comic',['UNLOCKABLE'],
    'Na loja, além de golpes, vida e espírito, há extras: quadrinhos clássicos, artes e vídeos. Compre qualquer quadrinho e abra pelo menu de extras.'],
  ['s','Behind the Scenes','Bastidores','Unlock an artwork gallery or a movie with souls.','Desbloqueie uma galeria de arte ou um vídeo com almas.','film',['UNLOCKABLE'],
    'Junte almas suficientes e compre uma galeria de arte ou um vídeo de bastidores na loja. Priorize golpes e vida na primeira campanha e deixe os extras para depois.'],
  ['s','Daywalker','Caminhante Diurno','Play a chapter as Blade.','Jogue um capítulo como Blade.','skin-blade',['UNLOCKABLE'],
    'Segundo guias de truques, Blade é liberado ao terminar a história no Easy ou no Normal. Selecione o visual dele antes de começar um capítulo.'],
  ['b','Rider of the Future','Motoqueiro do Futuro','Play a chapter as Ghost Rider 2099.','Jogue um capítulo como Ghost Rider 2099.','skin-2099',['UNLOCKABLE'],
    'Liberado ao terminar a história no Easy ou no Normal, segundo guias de truques. Escolha o visual antes de iniciar um capítulo.'],
  ['b','Ultimate Rider','Motoqueiro Supremo','Play a chapter as Ultimate Ghost Rider.','Jogue um capítulo como Ultimate Ghost Rider.','skin-ultimate',['UNLOCKABLE'],
    'Também é liberado ao terminar a história no Easy ou no Normal, segundo guias de truques. Escolha o visual antes de iniciar um capítulo.'],
  ['b','Vengeance Unleashed','Vingança Liberta','Play a chapter as Vengeance.','Jogue um capítulo como Vengeance.','skin-vengeance',['UNLOCKABLE'],
    'O rival da história vira visual jogável depois do primeiro final, segundo guias de truques. Escolha-o antes de iniciar um capítulo.'],
  ['s','Old School','Velha Guarda','Play a chapter as Classic Ghost Rider.','Jogue um capítulo como o Classic Ghost Rider.','skin-classic',['UNLOCKABLE','DIFFICULTY SPECIFIC'],
    'Segundo guias de truques, o visual clássico só é liberado ao terminar a história na dificuldade Extreme. Use o checklist para registrar os visuais que já testou.'],
  ['g','Extreme Rider','Motoqueiro Extremo','Finish the story on Extreme difficulty.','Termine a história na dificuldade Extreme.','extreme',['DIFFICULTY SPECIFIC'],
    'A dificuldade Extreme aparece depois do primeiro final. Comece com os golpes e melhorias já comprados, se o jogo permitir carregá-los, e foque em vida e espírito. Desvie mais do que bloqueia e use o Hellfire nas ondas grandes.'],
  ['b','Tough Skin','Couro Duro','Buy a health upgrade.','Compre uma melhoria de vida.','health',['UNLOCKABLE'],
    'Na loja entre os capítulos, gaste almas numa melhoria de vida. É a compra mais útil no começo do jogo.'],
  ['s','Fully Charged','Carga Completa','Buy every health and spirit upgrade.','Compre todas as melhorias de vida e de espírito.','spirit',['GRIND'],
    'Continue juntando almas ao longo da campanha e compre cada melhoria de vida e de espírito. Se faltar alma, repita capítulos curtos com muitos inimigos.'],
  ['g','Master of Hellfire','Mestre do Fogo Infernal','Buy every combat move in the shop.','Compre todos os golpes da loja.','chain',['GRIND'],
    'Gaste almas nos golpes de corrente, de motocicleta e de espírito até a loja não ter mais nada a comprar. Repetir capítulos já concluídos é a forma mais rápida de juntar as almas que faltarem.'],
];

const grTrophyRecords = grTrophyData.map(([tier,title,portuguese,english,description,art,tags,walkthrough])=>({tier,title,portuguese,english,description,art,tags,walkthrough}));

const grTrophyOrder = [
  0,
  1,16,2,3,4,11,5,6,7,12,17,8,13,14,9,15,10,
  18,27,19,20,22,23,24,21,
  26,25,
  28,29,
];

const ghostRider = {
  id: 'gr',
  name: 'Ghost Rider',
  title: 'Ghost Rider Trophy Guide',
  platform: 'PS2',
  platformName: 'PlayStation 2',
  route: 'data-page="gr-guide"',
  hash: 'ghost-rider-guide',
  coverPath: 'assets/covers/ghost-rider-cover.webp',
  cover: () => `<div class="cover gr-cover"><img src="${ghostRider.coverPath}" alt=""></div>`,
  difficulty: '4/10',
  playthroughs: 2,
  hours: 20,
  storageKey: 'retroprofiles-gr-v1',
  trophies: grTrophyRecords.map(({tier,title,description,walkthrough}) => [tier,title,description,walkthrough]),
};

const grTrophyRoute = 'data-page="gr-trophies"';

function grTrophyBadge(i) {
  const {art} = grTrophyRecords[i];
  return `<span class="sh4-trophy-art gr-trophy-art" data-art="${art}"><img src="assets/gr-trophy-art/${art}.svg" alt="" loading="lazy"></span>`;
}

const grTrophyListText = {
  en: grTrophyRecords.map(({english}) => english),
  pt: grTrophyRecords.map(({portuguese}) => portuguese),
  secrets: [10,25,26],
};

const grTrophyVideos = {
  1: {id:'b8IpMXzmDFY',title:'Capítulo 1 — Arrival in Hell e Terrorsmith',credit:'Mirauder’s Gaming'},
  3: {id:'TiKumXc_3A0',title:'Capítulo 4 — Hell Scrapper Duel e Vengeance',credit:'Mirauder’s Gaming'},
  4: {id:'aLOX8HzdmKA',title:'Capítulo 7 — Elemental da Terra',credit:'Mirauder’s Gaming'},
  5: {id:'lygM6eRaTqM',title:'Capítulo 10 — Lightning Strikes e Lilith',credit:'Mirauder’s Gaming'},
  6: {id:'20TxSVgWMHg',title:'Capítulo 13 — Elemental da Água',credit:'Mirauder’s Gaming'},
  7: {id:'3fj2c6IjtNk',title:'Capítulo 16 — Blackout',credit:'Mirauder’s Gaming'},
  8: {id:'RBe21eIhMM0',title:'Capítulo 24 — Psycho Storm e Scarecrow',credit:'Mirauder’s Gaming'},
  9: {id:'fDrTFS94e4I',title:'Capítulo 27 — Demon Bayou e Muck Monster',credit:'Mirauder’s Gaming'},
  10: {id:'_1C4uHvi70o',title:'Capítulo 30 — Blackheart e final (spoilers)',credit:'Mirauder’s Gaming'},
  16: {id:'_dx6hmdsR3k',title:'Capítulo 2 — Hell’s Highway',credit:'Mirauder’s Gaming'},
  17: {id:'FyGi_trRHgQ',title:'Capítulo 22 — Ride Like the Wind',credit:'Mirauder’s Gaming'},
  21: {id:'NWYEM_sNuTs',title:'Todos os personagens secretos',credit:'AcidGlow'},
  25: {id:'Ju0UYpp4Zsg',title:'Classic Ghost Rider em ação',credit:'Mirauder’s Gaming'},
};

function grProgress() {
  let saved = [];
  try {
    saved = JSON.parse(localStorage.getItem(ghostRider.storageKey) || '[]');
  } catch {}
  const total = ghostRider.trophies.length;
  const done = new Set(Array.isArray(saved) ? saved.filter(i => Number.isInteger(i) && i > 0 && i < total) : []);
  if (done.size === total - 1) done.add(0);
  return done;
}

function grListEntry() {
  const game = ghostRider;
  return `<div class="entry">${game.cover()}<div class="entrytext"><a ${grTrophyRoute}>${game.name}</a><br><span class="platform">${game.platform}</span></div>${guideTrophySummary(game.trophies)}</div>`;
}

const grTrophyGroups = ['STORY','UNMISSABLE','UNLOCKABLE','DIFFICULTY SPECIFIC','GRIND']
  .map(label => [label,grTrophyOrder.filter(i => label === 'UNMISSABLE' ? grTrophyRecords[i].tier !== 'p' : grTrophyRecords[i].tags.includes(label))]);

const grRoadmap = [
  ['First Playthrough: Story on Easy or Normal',
    'Jogue os 30 capítulos em ordem numa dificuldade confortável. Gaste as almas entre os capítulos: primeiro vida e golpes, depois quadrinhos e extras. Todos os chefes e capítulos da lista entram nesta campanha.',
    [1,16,2,3,4,11,5,6,7,12,17,8,13,14,9,15,10,18,27,19]],
  ['Unlockable Costumes',
    'Depois do primeiro final, confira os visuais liberados e jogue ao menos um capítulo com cada um. Aproveite para comprar uma galeria ou um vídeo na loja.',
    [22,23,24,21,20]],
  ['Second Playthrough: Extreme',
    'Comece a história na dificuldade Extreme, liberada pelo primeiro final. Ao terminar, o visual Classic Ghost Rider fica disponível, segundo guias de truques. Jogue um capítulo com ele.',
    [26,25]],
  ['Cleanup: Every Upgrade',
    'Repita capítulos com muitos inimigos para juntar almas até comprar todas as melhorias de vida, de espírito e todos os golpes da loja.',
    [28,29,0]],
];

const grChecklists = {
  10: ['Os 30 capítulos', grChapters.map(([name,boss],i) => `${i+1}. ${name}${boss?` (chefe: ${boss})`:''}`)],
  25: ['Visuais jogados', ['Blade','Ghost Rider 2099','Ultimate Ghost Rider','Vengeance','Classic Ghost Rider']],
};

const grChecklistKey = 'retroprofiles-gr-guide-v1';

function grChecklistState() {
  try {
    const saved = JSON.parse(localStorage.getItem(grChecklistKey));
    if (saved && typeof saved === 'object' && !Array.isArray(saved)) return saved;
  } catch {}
  return {};
}

function grChecklist(i) {
  if (!grChecklists[i]) return '';
  const [label,items] = grChecklists[i];
  const saved = grChecklistState();
  return `<details class="guide-checklist" lang="pt-BR">
    <summary>${esc(label)}</summary>
    ${items.map((item,index) => {
      const key = `${i}-${index}`;
      return `<label class="guide-check"><input type="checkbox" data-gr-check="${key}" ${saved[key]?'checked':''}> ${esc(item)}</label>`;
    }).join('')}
  </details>`;
}

const grGuideSections = [
  ['gr-overview','Overview'],
  ['gr-roadmap','Roadmap'],
  ['gr-strategies','Tips & Strategies'],
];

let grHideEarned = false;
let grActiveSection = 'gr-overview';

function grTrophyLink(i, earned) {
  const [tier,name] = ghostRider.trophies[i];
  return `<a class="${tier}" lang="en" href="#gr-trophy-${i}" data-gr-earned="${earned.has(i)}">${cup(tier,true)}${name}</a>`;
}

function grStageCards(ids, earned) {
  return `<div class="guide-cards">${ids.map(i => {
    const [tier,name,description] = ghostRider.trophies[i];
    return `<div class="guide-card ${earned.has(i)?'earned':''}" data-gr-earned="${earned.has(i)}">
      ${grTrophyBadge(i)}
      <a href="#gr-trophy-${i}"><span class="${tier}" lang="en">${name}</span><small>${description}</small></a>
    </div>`;
  }).join('')}</div>`;
}

function grGuideContent(earned) {
  return `<section id="gr-overview" tabindex="-1" class="guidebox" lang="pt-BR">
    <h2 class="heading" lang="en">Overview</h2>
    ${guideOverviewMetrics(ghostRider)}
    <div class="guide-tags" lang="en">${grTrophyGroups.map(([label,ids]) =>
      `<div class="guide-tagrow">${guideTagBadge(label)}<div>${ids.map(i => grTrophyLink(i,earned)).join('')}</div></div>`
    ).join('')}</div>
    <div class="guide-intro"><p>Platina personalizada para a versão de PlayStation 2. São duas campanhas: uma em dificuldade confortável e outra no Extreme, mais o tempo de juntar almas para todas as melhorias. Os capítulos podem ser repetidos, então nenhum troféu fica perdido. As condições de desbloqueio dos visuais seguem guias de truques e podem variar entre versões.</p></div>
  </section>
  <section id="gr-roadmap" tabindex="-1" class="guidebox" lang="pt-BR">
    <h2 class="heading" lang="en">Roadmap</h2>
    ${grRoadmap.map(([title,description,ids],stage) => `<section class="guide-stage">
      <h2 lang="en">Stage ${stage+1}: ${esc(title)}</h2>
      <p>${description}</p>
      ${grStageCards(ids,earned)}
    </section>`).join('')}
  </section>
  <section id="gr-strategies" tabindex="-1" class="guidebox" lang="pt-BR">
    <h2 class="heading" lang="en">Tips &amp; Strategies</h2>
    <div class="guide-intro"><h3 lang="en">Chapters &amp; Bosses</h3></div>
    <div class="guide-intro sh4-endings"><table lang="en">
      <thead><tr><th scope="col">#</th><th scope="col">Chapter</th><th scope="col">Boss</th></tr></thead>
      <tbody>${grChapters.map(([name,boss],i) => `<tr><th scope="row">${i+1}</th><td>${esc(name)}</td><td>${esc(boss||'—')}</td></tr>`).join('')}</tbody>
    </table></div>
    <div class="guide-intro"><p>As almas que os inimigos soltam são a moeda da loja entre os capítulos. Na primeira campanha, compre vida, espírito e golpes de corrente. Os extras (quadrinhos, artes e vídeos) ficam para depois.</p></div>
  </section>`;
}

function grSidebar(game, earned, completion) {
  const total = game.trophies.length;
  const totalPoints = game.trophies.reduce((sum,[tier]) => sum + tierPoints[tier],0);
  const wide = window.matchMedia?.('(min-width: 821px)').matches;
  return `<aside class="sh4-sidebar guide-side" aria-label="Ghost Rider guide sidebar">
    <section class="guidebox sh4-game-card">
      <div class="sh4-sidebar-art gr-sidebar-art"><img src="${game.coverPath}" alt="${game.name} (PS2)"></div>
      <div class="sh4-game-meta">
        <span class="platform">${game.platform}</span>
        <div>${medals(false,game.trophies)}<br><small>${total} Trophies · ${totalPoints.toLocaleString('en-US')} Points</small></div>
      </div>
    </section>
    <section class="guidebox sh4-progress" aria-labelledby="gr-progress-title">
      <h2 id="gr-progress-title" class="heading">Progress</h2>
      <div class="guide-options">
        <b>${earned.size} / ${total} earned · ${completion}%</b>
        <div class="progress" role="progressbar" aria-label="Trophies earned" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${earned.size}"><div class="fill" style="width:${completion}%"></div></div>
        <label><input type="checkbox" id="gr-hide-earned" ${grHideEarned?'checked':''}> Hide earned trophies</label>
        <small>Custom trophies · Local progress</small>
      </div>
    </section>
    <details class="guidebox sh4-guide-contents gr-guide-contents" ${wide?'open':''}>
      <summary class="heading">Guide Contents</summary>
      <div class="guide-index">
        ${grGuideSections.map(([id,label]) => `<a href="#${id}">${label}</a>`).join('')}
        ${grTrophyOrder.map(i => grTrophyLink(i,earned)).join('')}
      </div>
    </details>
  </aside>`;
}

function bindGrGuide(main) {
  const hide = $('gr-hide-earned');
  function applyFilters() {
    main.querySelectorAll('[data-gr-earned="true"]').forEach(item => { item.hidden = grHideEarned; });
    main.querySelectorAll('.guide-tagrow,.guide-cards').forEach(group => {
      group.hidden = !group.querySelector('[data-gr-earned]:not([hidden])');
    });
  }
  function highlight() {
    main.querySelectorAll('.gr-guide-contents a').forEach(link => {
      const active = link.hash === '#' + grActiveSection;
      link.classList.toggle('active',active);
      if (active) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
  }
  hide.onchange = () => { grHideEarned = hide.checked; applyFilters(); };
  main.querySelectorAll('[data-gr-check]').forEach(input => {
    input.onchange = () => {
      const saved = grChecklistState();
      const key = input.dataset.grCheck;
      if (input.checked) saved[key] = true;
      else delete saved[key];
      localStorage.setItem(grChecklistKey,JSON.stringify(saved));
    };
  });
  main.querySelectorAll('a[href^="#gr-"]').forEach(link => {
    link.onclick = event => {
      const target = $(link.hash.slice(1));
      if (!target || target.hidden) return;
      event.preventDefault();
      grActiveSection = target.id;
      highlight();
      target.focus({preventScroll:true});
      target.scrollIntoView({block:'start'});
    };
  });
  applyFilters();
  highlight();
}

function renderGhostRider(main) {
  const guide = page === 'gr-guide';
  const game = ghostRider;
  const earned = grProgress();
  const total = game.trophies.length;
  const completion = Math.floor(earned.size / total * 100);
  const stats = [[1,'Game owners (local)'],['—','Recent players'],[Number(earned.has(0)),'Platinum achievers (local)'],[completion+'%','Your completion'],[earned.size,'Trophies earned (local)'],[Number(earned.has(0)),'100% completed (local)']];
  $('stats').innerHTML = stats.map(([value,label]) => `<div class="stat"><b>${value}</b><small>${label}</small></div>`).join('');
  const rows = grTrophyOrder.map(i => {
    const [tier,name,description,walkthrough] = game.trophies[i];
    const complete = earned.has(i);
    const header = `<div class="icon sh4-trophy-icon">${grTrophyBadge(i)}</div>
      <div class="entrytext">${guide?`<h3 lang="en">${name}</h3>`:`<b>${name}</b>`}<p lang="pt-BR">${description}</p></div>
      ${guide?'':'<div class="rarity">—<small>No rarity data</small></div>'}
      <button class="tierbutton" data-gr-i="${i}" ${i===0?'disabled':''} aria-label="${i===0?'Automatic platinum':(complete?'Unmark ':'Mark ')+name}">
        ${cup(tier)}<small>${complete?'Earned':i===0?'Auto':'Mark'}</small>
      </button>`;
    if (!guide) return `<div id="gr-trophy-${i}" class="trophy ${complete?'earned':''}" data-trophy-tier="${tier}">${header}</div>`;
    return `<article id="gr-trophy-${i}" class="guide-detail sh4-guide-entry" tabindex="-1" data-gr-earned="${complete}">
      <div class="trophy sh4-guide-trophy ${complete?'earned':''}">${header}</div>
      <p class="sh4-trophy-walkthrough" lang="pt-BR">${walkthrough}</p>
      ${grTrophyVideos[i]?guideVideo(grTrophyVideos[i]):''}
      ${grChecklist(i)}
    </article>`;
  }).join('');
  main.innerHTML = `<div class="gamebar">
    <div class="crumb"><a href="#guides" data-page="guide-catalog">Guides</a> ❯ ${game.name}${guide?' ❯ Trophy Guide':''}</div>
    <div class="tabs"><button ${grTrophyRoute} class="${guide?'':'active'}">Trophies</button><button ${game.route} class="${guide?'active':''}">Trophy Guide</button></div>
  </div>
  <div class="gamegrid ${guide?'guide-layout sh4-guide-layout':''}">
    <div class="sh4-main">
      ${guide?grGuideContent(earned):gameGuideShortcut('gr')}
      <section class="guidebox">
        <h2 class="heading">${guide?'Trophy Guide':game.name+' · Trophies'}</h2>
        ${guide?'':`<div class="tools">
          <input id="gr-search" type="search" aria-label="Search trophies" placeholder="Search trophies">
          <select id="gr-filter" aria-label="Filter trophies">${[
            ['all','All trophies'],['earned','Earned'],['locked','Unearned'],['p','Platinum'],['g','Gold'],['s','Silver'],['b','Bronze'],
          ].map(([value,label])=>`<option value="${value}">${label}</option>`).join('')}</select>
        </div>`}
        <div id="${guide?'gr-guide-list':'gr-list'}">${rows}</div>
        ${guide?'':'<div id="gr-trophy-empty" class="empty" role="status" hidden>No trophies found.</div>'}
      </section>
    </div>
    ${guide?grSidebar(game,earned,completion):gameSidebar('gr',earned,game.trophies)}
  </div>`;
  if (guide) bindGrGuide(main);
}

function toggleGrTrophy(button) {
  const index = Number(button.dataset.grI);
  if (!Number.isInteger(index) || index < 1 || index >= ghostRider.trophies.length) return;
  const earned = grProgress();
  if (earned.has(index)) earned.delete(index);
  else earned.add(index);
  localStorage.setItem(ghostRider.storageKey, JSON.stringify([...earned].filter(i => i > 0)));
  const scroll = window.scrollY;
  render();
  const updated = $('main').querySelector(`[data-gr-i="${index}"]`);
  if (updated?.closest('[hidden]')) $('gr-hide-earned')?.focus({preventScroll:true});
  else updated?.focus({preventScroll:true});
  window.scrollTo(0,scroll);
}
