const silentHill4 = {
  id: 'sh4',
  name: 'Silent Hill 4: The Room',
  title: 'Silent Hill 4: The Room Trophy Guide',
  platform: 'PS2',
  platformName: 'PlayStation 2',
  route: 'data-page="sh4-guide"',
  hash: 'silent-hill-4-guide',
  coverPath: 'silent-hill-4-cover.webp',
  cover: () => `<div class="cover sh4-cover"><img src="${silentHill4.coverPath}" alt=""></div>`,
  difficulty: '8/10',
  playthroughs: 4,
  hours: 25,
  storageKey: 'retroprofiles-sh4-v1',
  trophies: [
    ['p', 'The 21st Sacrament', 'Conquiste todos os outros troféus.', "Marque os outros 14 troféus conforme cumprir cada objetivo. O RetroProfiles confirma a platina automaticamente ao marcar o último. Você pode conferir o total na seção Progress."],
    ['b', 'A Hole in the Wall', 'Encontre a passagem no banheiro do apartamento 302.', "No apartamento 302, investigue o barulho que vem do banheiro depois da sequência de abertura. Retire o Steel Pipe que está preso na passagem e atravesse o buraco em direção à luz. Marque ao chegar ao Subway World."],
    ['b', 'Room 303', 'Encontre Eileen no Hospital World e comece a escoltá-la.', "No segundo andar do hospital, procure a chave na boca da estátua de cobra. Use a própria Hospital Room Key na gaiola que cai sobre Henry, depois localize a porta trancada no mesmo andar e abra-a. Examine Eileen para iniciar a escolta. Antes de descer, chame o elevador para o segundo andar para liberar o acesso ao poço no térreo."],
    ['b', 'The Last Ritual', 'Derrote Walter Sullivan e conclua o jogo pela primeira vez.', "Na última passagem pelo prédio, pegue o Umbilical Cord no apartamento 105. Deixe quatro espaços livres antes de descer à arena. Use o cordão na criatura presa e finque as oito Spear of the Holy Mother nela, quatro de cada lado. Walter fica vulnerável depois disso. Use golpes carregados, recue após cada acerto e finalize a luta. Salve o arquivo de conclusão quando o jogo oferecer a opção."],
    ['s', 'Escape', 'Salve Eileen e elimine pelo menos 80% das assombrações do apartamento.', "Na segunda metade, volte ao 302 e ponha Holy Candles junto às manifestações até cessarem. Procure limpar todas para passar do limite de 80% com margem. Proteja Eileen na escolta, chegue à arena com espaço para carregar quatro lanças de cada vez e derrote Walter antes que ela entre na piscina de sangue."],
    ['s', 'Mother', 'Salve Eileen e elimine menos de 80% das assombrações do apartamento.', "Durante a segunda metade, deixe ativas as manifestações do 302 para ficar abaixo de 80%. Nas revisitas, passe pelas portas com Eileen e volte se ela ficar para trás. Na luta final, priorize as lanças e elimine Walter enquanto ela ainda estiver viva."],
    ['s', 'Eileen’s Death', 'Elimine pelo menos 80% das assombrações e termine a luta depois que Eileen morrer.', "Siga a rota de exorcismos de Escape, limpando pelo menos 80% das manifestações. Na arena final, espere Eileen morrer antes de desferir o golpe que derrota Walter. Confira a identificação do final na tela de resultados."],
    ['s', '21 Sacraments', 'Elimine menos de 80% das assombrações e termine a luta depois que Eileen morrer.', "Deixe as assombrações do 302 sem tratamento durante a campanha e deixe Eileen morrer na arena antes de finalizar Walter. Se estiver reunindo os quatro finais para o traje de Cynthia, registre o resultado no mesmo ciclo de A Brand-new Fear."],
    ['g', 'The Red Diary', 'Colete os 52 memorandos em uma única campanha.', "Use a referência All 52 Memo Locations em Tips & Strategies desde o primeiro retorno ao 302. Confira o Scrapbook antes de avançar de mundo e revise as cartas na porta e os Red Diaries que aparecem no apartamento ao longo da campanha. Verifique 52/52 na tela de resultados; textos ambientais que não entram no Scrapbook não contam."],
    ['b', 'Back to the Forest', 'Pegue a Chainsaw no Forest World em A Brand-new Fear após zerar o jogo.', "Carregue o arquivo de conclusão e comece A Brand-new Fear no modo padrão. Na primeira visita ao Forest World, explore o caminho nordeste até o carro ligado de Jasper. Procure a motosserra fincada junto ao toco e recolha-a. Em One Weapon Mode, a motosserra aparece como uma das escolhas no Subway."],
    ['s', 'Nurse Eileen', 'Salve Eileen numa campanha. Na seguinte, pegue o uniforme no apartamento 303 e salve-a outra vez com o uniforme no inventário.', "Depois de terminar uma campanha com Eileen viva, carregue A Brand-new Fear. No trecho final Outside Room 302, entre no apartamento 303 e pegue o Nurse’s Uniform na cadeira da sala. Mantenha o item com Henry e salve Eileen outra vez. Na próxima campanha, confira se Nurse aparece no seletor de traje."],
    ['g', 'Four Ways Out', 'Registre os quatro finais no mesmo arquivo de conclusão e desbloqueie o traje de Cynthia com o de Eileen.', "Carregue sempre os dados de conclusão da campanha anterior e registre Escape, Mother, Eileen’s Death e 21 Sacraments no mesmo arquivo. Com o uniforme de enfermeira já desbloqueado, selecione Nurse na próxima campanha e confira Cynthia na primeira visita ao Subway World."],
    ['g', 'Ten Stars', 'Consiga 10 estrelas na tela de resultados e desbloqueie One Weapon Mode.', "Em Hard, use uma rota que inclua os 52 memorandos e grupos fáceis de inimigos, como cogumelos e Tremers, para chegar a 120 abates. Mire em menos de duas horas, nenhum continue e nenhum save; a referência de ranking explica a margem de pontuação. Pule as cenas para economizar tempo. Confirme as dez estrelas nos resultados e salve os dados de conclusão."],
    ['g', 'All Weapons', 'Consiga 10 estrelas em One Weapon Mode para desbloquear All Weapons Mode.', "Depois de obter dez estrelas, carregue A Brand-new Fear e pressione para a direita na seleção de dificuldade para ativar One Weapon Mode. Escolha sua arma no Subway; a Rusty Axe funciona bem em golpes carregados. Obtenha dez estrelas novamente, salve os dados de conclusão e confira a opção All Weapons Mode no seletor da próxima campanha."],
    ['s', 'Eileen’s Arsenal', 'Após um ranking de pelo menos nove estrelas, pegue a Submachine Gun no balcão do apartamento 102 em A Brand-new Fear ou All Weapons Mode.', "Conclua uma campanha com nove estrelas ou mais e carregue os dados em A Brand-new Fear padrão ou em All Weapons Mode. Na primeira visita ao Apartment World, entre no apartamento 102 com Apartment Keys e recolha a Submachine Gun no balcão da cozinha. A arma é exclusiva de Eileen."],
  ],
};

const sh4TrophyArtwork = [
  'keys-of-liberation',
  'steel-pipe',
  'hospital-room-key',
  'holy-mother-spear',
  'holy-candle',
  'mother-drawing',
  'eileens-bag',
  'crimson-tome',
  'red-diary',
  'chainsaw',
  'nurses-uniform',
  'cynthias-ticket',
  'ten-star-result',
  'all-weapons-mode',
  'submachine-gun',
];

function sh4TrophyBadge(i) {
  const art = sh4TrophyArtwork[i];
  return `<span class="sh4-trophy-art" data-art="${art}"><img src="sh4-trophy-art/${art}.jpg" alt="" loading="lazy"></span>`;
}

const sh4TrophyListText = {
  en: [
    'Earn all other trophies.',
    'Find the passage in the bathroom of Room 302.',
    'Find Eileen in the Hospital World and start escorting her.',
    'Defeat Walter Sullivan and complete the game for the first time.',
    'Save Eileen and clear at least 80% of the hauntings in Room 302.',
    'Save Eileen and clear less than 80% of the hauntings in Room 302.',
    'Clear at least 80% of the hauntings and finish the fight after Eileen dies.',
    'Clear less than 80% of the hauntings and finish the fight after Eileen dies.',
    'Collect all 52 memos in a single playthrough.',
    'Pick up the Chainsaw in the Forest World in A Brand-new Fear.',
    'Save Eileen once. On the next run, pick up the uniform in Room 303 and save her again with it in your inventory.',
    'Record all four endings in the same clear data and unlock Cynthia’s costume with Eileen’s.',
    'Get a 10-star rank to unlock One Weapon Mode.',
    'Get a 10-star rank in One Weapon Mode to unlock All Weapons Mode.',
    'After getting at least nine stars, pick up the Submachine Gun in Room 102 in A Brand-new Fear or All Weapons Mode.',
  ],
  pt: [
    'O 21º Sacramento', 'Um Buraco na Parede', 'Apartamento 303', 'O Último Ritual',
    'Fuga', 'Mãe', 'A Morte de Eileen', '21 Sacramentos', 'O Diário Vermelho',
    'De Volta à Floresta', 'Enfermeira Eileen', 'Quatro Saídas', 'Dez Estrelas',
    'Todas as Armas', 'O Arsenal de Eileen',
  ],
  secrets: [3,4,5,6,7,11],
};

const sh4TrophyVideos = {
  2: {
    id:'6dD03FaQ70Q',start:13151,
    title:'Hospital World — encontre Eileen no PS2',
    credit:'LongplayArchive · Spazbo4',
  },
  3: {
    id:'4FFOLDrOOTk',
    title:'Walter Sullivan — cordão umbilical e as oito lanças',
    credit:'Baldy Pain',
  },
  8: {
    id:'hQXupiLYLVI',
    title:'Os 52 memorandos na rota de 10 estrelas',
    credit:'RuminInLove',
  },
};

const sh4EndingVideo = {
  id:'RcUz_700bi4',
  title:'Os quatro finais (spoilers)',
  credit:'Tasty Leech',
};

const sh4TrophyRoute = 'data-page="sh4-trophies"';

function sh4Progress() {
  let saved = [];
  try {
    saved = JSON.parse(localStorage.getItem(silentHill4.storageKey) || '[]');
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
  ['STORY', [1,2,3]],
  ['MISSABLE', [4,5,6,7,8,10,14]],
  ['ENDINGS', [4,5,6,7]],
  ['COLLECTABLE', [8]],
  ['DIFFICULTY SPECIFIC', [12,13]],
  ['TIME LIMITED', [12,13]],
  ['SIDE QUEST', [9,10,11,14]],
];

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
    <div class="guide-intro"><p>Platina personalizada para a versão original de PS2, com spoilers. O tempo é uma estimativa. As quatro campanhas completas registram os finais e os modos extras. Comece uma quinta partida para buscar a arma de Eileen se ainda faltar.</p></div>
  </section>
  <section id="sh4-roadmap" tabindex="-1" class="guidebox" lang="pt-BR">
    <h2 class="heading" lang="en">Roadmap</h2>
    <section class="guide-stage">
      <h2 lang="en">Stage 1: Escape</h2>
      <p>Faça a primeira campanha em Easy ou Normal. Aproveite a cura do apartamento na primeira metade e confira os memorandos antes de deixar cada mundo. Durante a escolta, limpe as salas perigosas e confira se Eileen passou pela porta com você. Na segunda metade, use Holy Candles junto aos focos de assombração do 302. Derrote Walter antes que Eileen alcance o sangue para obter Escape. Salve o resultado dos créditos e carregue esse arquivo para começar A Brand-new Fear.</p>
      ${sh4StageCards([1,2,3,4,8],earned)}
    </section>
    <section class="guide-stage">
      <h2 lang="en">Stage 2: Mother &amp; Nurse Eileen</h2>
      <p>Na primeira visita ao Forest World dessa campanha, pegue a Chainsaw no caminho nordeste perto do carro de Jasper. Na última passagem pelo prédio, pegue o Nurse’s Uniform no 303 e mantenha-o no inventário até os créditos. Deixe a maior parte das assombrações ativa e salve Eileen para obter Mother. Salve o resultado no mesmo ciclo de A Brand-new Fear.</p>
      ${sh4StageCards([5,9,10],earned)}
    </section>
    <section class="guide-stage">
      <h2 lang="en">Stage 3: Eileen’s Death &amp; 10 Stars</h2>
      <p>Treine a rota no Normal antes de passar para Hard. Mire em menos de duas horas, 52 memorandos, pelo menos 120 inimigos derrotados, zero continues e, se possível, zero saves. Use o guia de ranking para planejar a margem de erro. O final não altera o ranking. Exorcize pelo menos 80% das assombrações e deixe Eileen morrer antes de encerrar a luta. Uma tentativa de 10 estrelas pode ser feita em qualquer um dos finais, caso prefira trocar a ordem com a próxima campanha.</p>
      ${sh4StageCards([6,12],earned)}
    </section>
    <section class="guide-stage">
      <h2 lang="en">Stage 4: 21 Sacraments &amp; All Weapons Mode</h2>
      <p>Carregue o arquivo com 10 estrelas e escolha One Weapon Mode no seletor de dificuldade. A Rusty Axe é uma opção para a campanha. Ignore as assombrações e deixe Eileen morrer para fechar o quarto final. Conclua o modo com 10 estrelas para desbloquear All Weapons Mode. No próximo ciclo, selecione Nurse para ativar também o traje de Cynthia e pegue a Submachine Gun no 102.</p>
      ${sh4StageCards([7,11,13,14,0],earned)}
    </section>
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
        ${game.trophies.map((_,i) => sh4TrophyLink(i,earned)).join('')}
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
  const rows = game.trophies.map(([tier,name,description,walkthrough],i) => {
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
