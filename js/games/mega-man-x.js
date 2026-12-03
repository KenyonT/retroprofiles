// Mega Man X (SNES) — stable IDs for local progress, dates and the stream overlay.
const mmxMavericks = [
  ['Chill Penguin','Shotgun Ice','Fire Wave','chill-penguin','Pegue o dash no meio da fase. Na primeira visita, use disparos carregados do X-Buster e salte quando ele deslizar. Quando ele puxar a alavanca, desvie dos pinguins de gelo.'],
  ['Storm Eagle','Storm Tornado','Chameleon Sting','storm-eagle','Dê dash contra o vento para ficar na plataforma. Use o X-Buster carregado na rota sugerida. Quando ele mergulhar, mude de lado e dispare na recuperação.'],
  ['Flame Mammoth','Fire Wave','Storm Tornado','flame-mammoth','Atire o tornado de longe quando ele pisar no chão. Salte quando ele saltar, pois o impacto pode paralisar X se ele estiver no chão.'],
  ['Spark Mandrill','Electric Spark','Shotgun Ice','spark-mandrill','Acerte Shotgun Ice para congelá-lo e espere o gelo quebrar antes de disparar outra vez. Vencer Storm Eagle primeiro também muda partes da usina.'],
  ['Armored Armadillo','Rolling Shield','Electric Spark','armored-armadillo','Acerte Electric Spark para arrancar a armadura. Evite gastar tiros enquanto ele estiver enrolado e use as paredes para fugir das investidas.'],
  ['Launch Octopus','Homing Torpedo','Rolling Shield','launch-octopus','Dispare Rolling Shield quando ele estiver no chão. Use os saltos prolongados da água para escapar do redemoinho e dos torpedos.'],
  ['Boomer Kuwanger','Boomerang Cutter','Homing Torpedo','boomer-kuwanger','Homing Torpedo segue o chefe quando ele reaparece. Evite ficar no mesmo canto quando ele sumir e deixe espaço para escapar da investida.'],
  ['Sting Chameleon','Chameleon Sting','Boomerang Cutter','sting-chameleon','Boomerang Cutter derruba o chefe quando ele se prende no teto. Desvie dos espinhos, aguarde ele reaparecer e acerte novamente.'],
];

const mmxTrophyData = [
  ['p','The Maverick Hunter','O Caçador de Mavericks','Earn every other trophy.','Obtenha todos os outros troféus.','platinum',[],
    'Marque os outros 21 troféus. A platina é liberada automaticamente pelo RetroProfiles.'],
  ['b','Highway to the Future','Estrada para o Futuro','Complete the opening Highway stage.','Conclua a fase introdutória da rodovia.','highway',['STORY'],
    'Avance pelos carros e plataformas da rodovia e derrote os helicópteros Bee Blader mirando na cabine. No encontro final com Vile, deixe a cena acontecer: Zero aparece e o seletor dos Mavericks é liberado.'],
  ...mmxMavericks.map(([boss,weapon,weakness,art,tip])=>[
    'b',boss,boss,`Defeat ${boss} and obtain ${weapon}.`,`Derrote ${boss} e obtenha ${weapon}.`,art,['STORY'],
    `${tip} A fraqueza é ${weakness}.`,
  ]),
  ['b','Dash Boots','Botas de Dash','Get the leg parts in Chill Penguin’s stage.','Obtenha as pernas na fase de Chill Penguin.','dash',['COLLECTABLE','STORY'],
    'Entre na cápsula de Dr. Light no caminho principal de Snow Mountain. O dash ajuda a cruzar vãos e ganhar alcance ao saltar de uma parede.'],
  ['b','Head Start','De Cabeça','Get the head parts in Storm Eagle’s stage.','Obtenha o capacete na fase de Storm Eagle.','helmet',['COLLECTABLE'],
    'No aeroporto, desça pelo lado direito da torre alta de metal depois da primeira parte de plataformas. Detone os tanques inflamáveis da passagem escondida e entre na cápsula do capacete.'],
  ['s','Arm Cannon Upgrade','Canhão Reforçado','Obtain the arm parts from the capsule or Zero.','Obtenha a melhoria do canhão na cápsula ou com Zero.','buster',['COLLECTABLE'],
    'Na fábrica de Flame Mammoth, salte com dash da borda para os blocos quebráveis do teto perto do início da área grande. O capacete rompe os blocos e revela a cápsula. Se pulá-la, Zero entrega a melhoria depois de derrotar Vile na primeira fase da fortaleza.'],
  ['s','Built to Last','Blindagem Reforçada','Get the body parts in Sting Chameleon’s stage.','Obtenha a armadura do corpo na fase de Sting Chameleon.','armor',['COLLECTABLE'],
    'Antes de entrar na caverna de pedras que caem, suba pela parede externa e entre na arena acima da entrada. Derrote o robô verde RT-55J acertando a cabeça quando estiver exposta para fazer a cápsula aparecer.'],
  ['s','Heart of a Hunter','Coração de Caçador','Collect all eight Heart Tanks.','Colete os oito Heart Tanks.','heart-tanks',['COLLECTABLE'],
    'Cada fase dos Mavericks tem um Heart Tank. Use o checklist e o vídeo e deixe as revisitas para depois de reunir as armas. Vencer Chill Penguin congela a lava de Flame Mammoth. Vencer Launch Octopus inunda a área baixa de Sting Chameleon.'],
  ['s','Reserve Power','Energia de Reserva','Collect all four Sub-Tanks.','Colete os quatro Sub-Tanks.','sub-tanks',['COLLECTABLE'],
    'Os quatro ficam nas fases de Storm Eagle, Flame Mammoth, Spark Mandrill e Armored Armadillo. A reserva acumula energia coletada com a vida de X cheia. Encha os tanques antes da fortaleza.'],
  ['g','Hadouken!','Hadouken!','Learn Hadouken from the hidden capsule.','Aprenda Hadouken na cápsula secreta.','hadouken',['SECRET','SIDE QUEST'],
    'Reúna as oito armas, os oito Heart Tanks, os quatro Sub-Tanks e as quatro partes da armadura. Em Armored Armadillo, salte do último carrinho para a plataforma acima da porta do chefe. Faça quatro visitas anteriores e volte pela quinta vez com a vida cheia. Você pode perder uma vida após cada visita para voltar ao checkpoint. Na vida cheia, execute baixo, diagonal para a frente, frente e disparo. A senha do SNES não guarda o golpe.'],
  ['s','Zero’s Revenge','A Vingança de Zero','Defeat Vile and Bospider in Sigma Fortress 1.','Derrote Vile e Bospider na primeira fase da fortaleza.','bospider',['STORY'],
    'O primeiro encontro de Vile na armadura é roteirizado. Depois da intervenção de Zero, use Rolling Shield em Vile sem a armadura. Bospider abre o ponto fraco por um instante ao tocar o chão: espere e acerte com Shotgun Ice.'],
  ['b','Eyes on the Wall','Olhos na Parede','Defeat Rangda Bangda in Sigma Fortress 2.','Derrote Rangda Bangda na segunda fase da fortaleza.','rangda-bangda',['STORY'],
    'Use Chameleon Sting nos olhos quando eles abrirem e na parte central que ataca depois. Quando as paredes fecharem, fique acima dos espinhos escalando.'],
  ['b','Dinosaur Down','Dinossauro Derrubado','Defeat D-Rex in Sigma Fortress 3.','Derrote D-Rex na terceira fase da fortaleza.','d-rex',['STORY'],
    'Acerte a cabeça com Boomerang Cutter. Fique móvel quando a parte de cima se separar e escale a parede para abrir espaço durante a investida.'],
  ['g','The End of Sigma','O Fim de Sigma','Defeat Sigma’s final form and finish the game.','Derrote a forma final de Sigma e termine o jogo.','sigma',['STORY'],
    'Use Shotgun Ice em Velguarder e Electric Spark em Sigma com o sabre. Na forma final, use Rolling Shield na cabeça. Suba pelas mãos quando puder e desça antes da descarga; guarde os Sub-Tanks para essa parte.'],
  ['s','Buster Only','Só no Buster','Defeat any of the eight Mavericks using only the X-Buster.','Derrote um dos oito Mavericks usando apenas o X-Buster.','buster-only',['CHALLENGE'],
    'Faça junto de Chill Penguin na primeira visita. Use só tiros normais ou carregados do X-Buster durante a luta, sem trocar para uma arma especial. O dash continua permitido.'],
];

const mmxTrophyRecords = mmxTrophyData.map(([tier,title,portuguese,english,description,art,tags,walkthrough])=>({tier,title,portuguese,english,description,art,tags,walkthrough}));
const mmxTrophyOrder = [0,1,10,2,21,11,3,12,4,5,6,7,8,13,9,14,15,16,17,18,19,20];

const megaManX = {
  id:'mmx', name:'Mega Man X', title:'Mega Man X Trophy Guide',
  platform:'SNES', platformName:'Super Nintendo',
  route:'data-page="mmx-guide"', hash:'mmx-guide',
  coverPath:'assets/covers/mega-man-x-cover.webp?v=328ae612e8',
  cover:()=>`<div class="cover tag-cover"><img src="${megaManX.coverPath}" alt=""></div>`,
  difficulty:'4/10', playthroughs:1, hours:8,
  storageKey:'retroprofiles-mmx-v1',
  trophies:mmxTrophyRecords.map(({tier,title,description,walkthrough})=>[tier,title,description,walkthrough]),
};
const mmxTrophyRoute='href="#mega-man-x" data-page="mega-man-x"';

function mmxTrophyBadge(i){
  const {art}=mmxTrophyRecords[i];
  return `<span class="sh4-trophy-art mmx-trophy-art" data-art="${art}"><img src="assets/mmx-trophy-art/${art}.webp" alt="" loading="lazy"></span>`;
}
const mmxTrophyListText={
  en:mmxTrophyRecords.map(({english})=>english),
  pt:mmxTrophyRecords.map(({portuguese})=>portuguese),
  secrets:[16,20],
};
const mmxTrophyVideos = {
  14:{id:'rwefGrblb3Y',title:'Heart Tanks, Sub-Tanks e cápsulas no SNES',credit:'8-Bit Walkthru'},
  16:{id:'HEhWdFqcxVQ',start:2692,title:'Como abrir a cápsula do Hadouken',credit:'ESPAÇO RETROGAMER'},
  20:{id:'HEhWdFqcxVQ',start:3860,title:'Luta final contra Sigma',credit:'ESPAÇO RETROGAMER'},
};

function mmxProgress() {
  let saved = [];
  try {
    saved = JSON.parse(localStorage.getItem(megaManX.storageKey) || '[]');
  } catch {}
  const total = megaManX.trophies.length;
  const done = new Set(Array.isArray(saved) ? saved.filter(i => Number.isInteger(i) && i > 0 && i < total) : []);
  if (done.size === total - 1) done.add(0);
  return done;
}

function mmxListEntry() {
  const game = megaManX;
  return `<div class="entry">${game.cover()}<div class="entrytext"><a ${mmxTrophyRoute}>${game.name}</a><br><span class="platform">${game.platform}</span></div>${guideTrophySummary(game.trophies)}</div>`;
}

const mmxTrophyGroups = ['STORY','COLLECTABLE','SIDE QUEST','SECRET','CHALLENGE']
  .map(label=>[label,mmxTrophyOrder.filter(i=>mmxTrophyRecords[i].tags.includes(label))]);

const mmxRoadmap = [
  ['Highway and the Eight Mavericks',
    'Comece pela rodovia. Em Chill Penguin, pegue as pernas e faça a luta só no X-Buster. Depois vá ao aeroporto de Storm Eagle para o capacete. Use Storm Tornado contra Flame Mammoth e siga a cadeia de fraquezas: Spark Mandrill, Armored Armadillo, Launch Octopus, Boomer Kuwanger e Sting Chameleon. Pegue os tanques que estiverem no caminho.',
    [1,10,2,21,11,3,12,4,5,6,7,8,13,9]],
  ['Complete the Arsenal',
    'Volte às fases que ainda têm tanques. Fire Wave abre a cabana de Chill Penguin. Boomerang Cutter ajuda a alcançar itens em Spark Mandrill e na própria torre de Boomer Kuwanger. A água liberada em Sting Chameleon ajuda a alcançar o Heart Tank. Com todas as melhorias e armas, vá à fase de Armored Armadillo para o Hadouken.',
    [14,15,16]],
  ['Sigma Fortress',
    'Leve os quatro Sub-Tanks cheios para as fases da fortaleza. Reutilize as fraquezas nos reencontros com os Mavericks. Na última fase, equipe Shotgun Ice para Velguarder, Electric Spark para Sigma com sabre e Rolling Shield para a forma final.',
    [17,18,19,20,0]],
];

const mmxChecklists = {
  14:['Heart Tanks',[
    'Chill Penguin — queime a cabana na parte alta da fase com Fire Wave.',
    'Storm Eagle — suba nas plataformas móveis do início e salte com dash para o telhado à esquerda.',
    'Flame Mammoth — volte depois de Chill Penguin e atravesse a lava congelada por baixo da fábrica.',
    'Spark Mandrill — procure a saliência alta antes da escada descendente. Use Boomerang Cutter ou um salto com dash na parede.',
    'Armored Armadillo — destrua a segunda escavadeira antes que ela remova a parede abaixo do tanque.',
    'Launch Octopus — afunde o navio no trecho das correntes de água, siga o caminho que ele abre e passe pela serpente marinha.',
    'Boomer Kuwanger — volte com Boomerang Cutter e alcance a plataforma externa perto do alto da torre.',
    'Sting Chameleon — depois de vencer Launch Octopus, desça pelo vão antes da caverna e use o salto longo na área inundada.',
  ]],
  15:['Sub-Tanks',[
    'Storm Eagle — quebre o vidro da torre acessível pelas plataformas móveis e vasculhe o interior.',
    'Flame Mammoth — suba pela área dos inimigos com picaretas, salte para a esquerda e quebre os blocos.',
    'Spark Mandrill — no início da fase, procure o tanque atrás da parede e busque-o com Boomerang Cutter.',
    'Armored Armadillo — deixe a primeira escavadeira sair e entre na alcova que estava atrás dela.',
  ]],
};

const mmxChecklistKey = 'retroprofiles-mmx-guide-v1';

function mmxChecklistState() {
  try {
    const saved = JSON.parse(localStorage.getItem(mmxChecklistKey));
    if (saved && typeof saved === 'object' && !Array.isArray(saved)) return saved;
  } catch {}
  return {};
}

function mmxChecklist(i) {
  if (!mmxChecklists[i]) return '';
  const [label,items] = mmxChecklists[i];
  const saved = mmxChecklistState();
  return `<details class="guide-checklist" lang="pt-BR">
    <summary>${esc(label)}</summary>
    ${items.map((item,index) => {
      const key = `${i}-${index}`;
      return `<label class="guide-check"><input type="checkbox" data-mmx-check="${key}" ${saved[key]?'checked':''}> ${esc(item)}</label>`;
    }).join('')}
  </details>`;
}

const mmxGuideSections = [
  ['mmx-overview','Overview'],
  ['mmx-roadmap','Roadmap'],
  ['mmx-strategies','Tips & Strategies'],
];

let mmxHideEarned = false;
let mmxActiveSection = 'mmx-overview';

function mmxTrophyLink(i, earned) {
  const [tier,name] = megaManX.trophies[i];
  return `<a class="${tier}" lang="en" href="#mmx-trophy-${i}" data-mmx-earned="${earned.has(i)}">${cup(tier,true)}${name}</a>`;
}

function mmxStageCards(ids, earned) {
  return `<div class="guide-cards">${ids.map(i => {
    const [tier,name,description] = megaManX.trophies[i];
    return `<div class="guide-card ${earned.has(i)?'earned':''}" data-mmx-earned="${earned.has(i)}">
      ${mmxTrophyBadge(i)}
      <a href="#mmx-trophy-${i}"><span class="${tier}" lang="en">${name}</span><small>${description}</small></a>
    </div>`;
  }).join('')}</div>`;
}

function mmxGuideContent(earned) {
  return `<section id="mmx-overview" tabindex="-1" class="guidebox" lang="pt-BR">
    <h2 class="heading" lang="en">Overview</h2>
    ${guideOverviewMetrics(megaManX)}
    <div class="guide-tags" lang="en">${mmxTrophyGroups.map(([label,ids]) =>
      `<div class="guide-tagrow">${guideTagBadge(label)}<div>${ids.map(i => mmxTrophyLink(i,earned)).join('')}</div></div>`
    ).join('')}</div>
    <div class="guide-intro"><p>Lista personalizada para o Mega Man X original de Super Nintendo. A rota usa uma campanha com revisitas. As 8 horas incluem aprender os chefes e voltar pelos itens.</p></div>
  </section>
  <section id="mmx-roadmap" tabindex="-1" class="guidebox" lang="pt-BR">
    <h2 class="heading" lang="en">Roadmap</h2>
    ${mmxRoadmap.map(([title,description,ids],stage) => `<section class="guide-stage">
      <h2 lang="en">Stage ${stage+1}: ${esc(title)}</h2>
      <p>${description}</p>
      ${mmxStageCards(ids,earned)}
    </section>`).join('')}
  </section>
  <section id="mmx-strategies" tabindex="-1" class="guidebox" lang="pt-BR">
    <h2 class="heading" lang="en">Tips &amp; Strategies</h2>
    <div class="guide-intro"><h3 lang="en">Maverick Weaknesses</h3></div>
    <div class="guide-intro sh4-endings"><table>
      <thead><tr><th scope="col">Maverick</th><th scope="col">Fraqueza</th></tr></thead>
      <tbody>${mmxMavericks.map(([who,,how]) => `<tr><th scope="row">${esc(who)}</th><td>${esc(how)}</td></tr>`).join('')}</tbody>
    </table></div>
    <div class="guide-intro"><p>Depois de concluir uma fase, use a opção de saída no menu de pausa ao voltar para coletar itens. Anote a senha antes da fortaleza. O Hadouken precisa ser recuperado ao retomar com senha.</p>
    <p><a href="https://link-guide.app/en/mega-man-x/?game=x1" target="_blank" rel="noopener">Mapa de itens e fraquezas</a> · <a href="https://psverso.com.br/guias/mega-man-x-ordem-correta-dos-chefes/" target="_blank" rel="noopener">Chefes da fortaleza</a></p></div>
  </section>`;
}

function mmxSidebar(game, earned, completion) {
  const total = game.trophies.length;
  const totalPoints = game.trophies.reduce((sum,[tier]) => sum + tierPoints[tier],0);
  const wide = window.matchMedia?.('(min-width: 821px)').matches;
  return `<aside class="sh4-sidebar guide-side" aria-label="Mega Man X guide sidebar">
    <section class="guidebox sh4-game-card">
      <div class="sh4-sidebar-art mmx-sidebar-art"><img src="${game.coverPath}" alt="${game.name} (SNES)"></div>
      <div class="sh4-game-meta">
        <span class="platform">${game.platform}</span>
        <div>${medals(false,game.trophies)}<br><small>${total} Trophies · ${totalPoints.toLocaleString('en-US')} Points</small></div>
      </div>
    </section>
    <section class="guidebox sh4-progress" aria-labelledby="mmx-progress-title">
      <h2 id="mmx-progress-title" class="heading">Progress</h2>
      <div class="guide-options">
        <b>${earned.size} / ${total} earned · ${completion}%</b>
        <div class="progress" role="progressbar" aria-label="Trophies earned" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${earned.size}"><div class="fill" style="width:${completion}%"></div></div>
        <label><input type="checkbox" id="mmx-hide-earned" ${mmxHideEarned?'checked':''}> Hide earned trophies</label>
        <small>RetroProfiles set · Local progress</small>
      </div>
    </section>
    <details class="guidebox sh4-guide-contents mmx-guide-contents" ${wide?'open':''}>
      <summary class="heading">Guide Contents</summary>
      <div class="guide-index">
        ${mmxGuideSections.map(([id,label]) => `<a href="#${id}">${label}</a>`).join('')}
        ${mmxTrophyOrder.map(i => mmxTrophyLink(i,earned)).join('')}
      </div>
    </details>
  </aside>`;
}

function bindMmxGuide(main) {
  const hide = $('mmx-hide-earned');
  function applyFilters() {
    main.querySelectorAll('[data-mmx-earned="true"]').forEach(item => { item.hidden = mmxHideEarned; });
    main.querySelectorAll('.guide-tagrow,.guide-cards').forEach(group => {
      group.hidden = !group.querySelector('[data-mmx-earned]:not([hidden])');
    });
  }
  function highlight() {
    main.querySelectorAll('.mmx-guide-contents a').forEach(link => {
      const active = link.hash === '#' + mmxActiveSection;
      link.classList.toggle('active',active);
      if (active) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
  }
  hide.onchange = () => { mmxHideEarned = hide.checked; applyFilters(); };
  main.querySelectorAll('[data-mmx-check]').forEach(input => {
    input.onchange = () => {
      const saved = mmxChecklistState();
      const key = input.dataset.mmxCheck;
      if (input.checked) saved[key] = true;
      else delete saved[key];
      localStorage.setItem(mmxChecklistKey,JSON.stringify(saved));
    };
  });
  main.querySelectorAll('a[href^="#mmx-"]').forEach(link => {
    link.onclick = event => {
      const target = $(link.hash.slice(1));
      if (!target || target.hidden) return;
      event.preventDefault();
      mmxActiveSection = target.id;
      highlight();
      target.focus({preventScroll:true});
      target.scrollIntoView({block:'start'});
    };
  });
  applyFilters();
  highlight();
}

function renderMegaManX(main) {
  const guide = page === 'mmx-guide';
  const game = megaManX;
  const earned = mmxProgress();
  const total = game.trophies.length;
  const completion = Math.floor(earned.size / total * 100);
  const stats = [[1,'Game owners (local)'],['—','Recent players'],[Number(earned.has(0)),'Platinum achievers (local)'],[completion+'%','Your completion'],[earned.size,'Trophies earned (local)'],[Number(earned.has(0)),'100% completed (local)']];
  $('stats').innerHTML = stats.map(([value,label]) => `<div class="stat"><b>${value}</b><small>${label}</small></div>`).join('');
  const rows = mmxTrophyOrder.map(i => {
    const [tier,name,description,walkthrough] = game.trophies[i];
    const complete = earned.has(i);
    const header = `<div class="icon sh4-trophy-icon">${mmxTrophyBadge(i)}</div>
      <div class="entrytext">${guide?`<h3 lang="en">${name}</h3>`:`<b>${name}</b>`}<p lang="pt-BR">${description}</p></div>
      ${guide?'':'<div class="rarity">—<small>No rarity data</small></div>'}
      <button class="tierbutton" data-mmx-i="${i}" ${i===0?'disabled':''} aria-label="${i===0?'Automatic platinum':(complete?'Unmark ':'Mark ')+name}">
        ${cup(tier)}<small>${complete?'Earned':i===0?'Auto':'Mark'}</small>
      </button>`;
    if (!guide) return `<div id="mmx-trophy-${i}" class="trophy ${complete?'earned':''}" data-trophy-tier="${tier}">${header}</div>`;
    return `<article id="mmx-trophy-${i}" class="guide-detail sh4-guide-entry" tabindex="-1" data-mmx-earned="${complete}">
      <div class="trophy sh4-guide-trophy ${complete?'earned':''}">${header}</div>
      <p class="sh4-trophy-walkthrough" lang="pt-BR">${walkthrough}</p>
      ${mmxTrophyVideos[i]?guideVideo(mmxTrophyVideos[i]):''}
      ${mmxChecklist(i)}
    </article>`;
  }).join('');
  main.innerHTML = `<div class="gamebar">
    <div class="crumb">${guide?'<a href="#guide-catalog" data-page="guide-catalog">Guides</a>':'<a href="#games" data-page="games">Games</a>'} ❯ ${game.name}${guide?' ❯ Trophy Guide':''}</div>
    <div class="tabs"><button data-page="mega-man-x" class="${guide?'':'active'}">Trophies</button><button ${game.route} class="${guide?'active':''}">Trophy Guide</button></div>
  </div>
  <div class="gamegrid ${guide?'guide-layout sh4-guide-layout':''}">
    <div class="sh4-main">
      ${guide?mmxGuideContent(earned):gameGuideShortcut('mmx')}
      <section class="guidebox">
        <h2 class="heading">${guide?'Trophy Details':game.name+' · Trophies'}</h2>
        ${guide?'':`<div class="tools">
          <input id="mmx-search" type="search" aria-label="Search trophies" placeholder="Search trophies">
          <select id="mmx-filter" aria-label="Filter trophies">${[
            ['all','All trophies'],['earned','Earned'],['locked','Unearned'],['p','Platinum'],['g','Gold'],['s','Silver'],['b','Bronze'],
          ].map(([value,label])=>`<option value="${value}">${label}</option>`).join('')}</select>
        </div>`}
        <div id="${guide?'mmx-guide-list':'mmx-list'}">${rows}</div>
        ${guide?'':'<div id="mmx-trophy-empty" class="empty" role="status" hidden>No trophies found.</div>'}
      </section>
    </div>
    ${guide?mmxSidebar(game,earned,completion):gameSidebar('mmx',earned,game.trophies)}
  </div>`;
  if (guide) bindMmxGuide(main);
}

function toggleMmxTrophy(button) {
  const index = Number(button.dataset.mmxI);
  if (!Number.isInteger(index) || index < 1 || index >= megaManX.trophies.length) return;
  const earned = mmxProgress();
  if (earned.has(index)) earned.delete(index);
  else earned.add(index);
  localStorage.setItem(megaManX.storageKey, JSON.stringify([...earned].filter(i => i > 0)));
  const scroll = window.scrollY;
  render();
  const updated = $('main').querySelector(`[data-mmx-i="${index}"]`);
  if (updated?.closest('[hidden]')) $('mmx-hide-earned')?.focus({preventScroll:true});
  else updated?.focus({preventScroll:true});
  window.scrollTo(0,scroll);
}
