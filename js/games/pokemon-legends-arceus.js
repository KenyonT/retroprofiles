// Pokémon Legends: Arceus (Switch, 2022) — RetroProfiles trophy list (no RetroAchievements set exists
// for Switch) with a lean guide. Darkrai and Shaymin are left out: they need save data from other games.
const plaNobles = [
  ['Kleavor','Obsidian Fieldlands'],
  ['Lilligant','Crimson Mirelands'],
  ['Arcanine','Cobalt Coastlands'],
  ['Electrode','Coronet Highlands'],
  ['Avalugg','Alabaster Icelands'],
];

const plaTrophyData = [
  ['p','Hisui’s Legend','Lenda de Hisui','Earn every other trophy.','Obtenha todos os outros troféus.','platinum',[],
    'Liberada automaticamente ao marcar os outros 32.'],
  // Story (1–10)
  ['b','Welcome to Hisui','Bem-vindo a Hisui','Join the Survey Corps and choose your first Pokémon.','Entre no Survey Corps e escolha seu primeiro Pokémon.','story-start',['STORY'],
    'Acontece no começo da história. Rowlet, Cyndaquil ou Oshawott: a escolha não afeta nenhum troféu.'],
  ...plaNobles.map(([noble,area]) => ['b',`Calm ${noble}`,`Acalme ${noble}`,`Quell the frenzied Noble ${noble} in the ${area}.`,`Acalme o Nobre ${noble} em ${area}.`,
    'noble-' + noble.toLowerCase(),['STORY'],
    `Batalha de Nobre obrigatória da história em ${area}. Desvie dos ataques com a esquiva e jogue Balms quando a barra estiver vulnerável; atordoe o Nobre com uma batalha Pokémon para abrir espaço.`]),
  ['g','Master of Mount Coronet','Senhor do Monte Coronet','Finish the main story.','Termine a história principal.','story-end',['STORY'],
    'É a batalha final no topo do Monte Coronet. Os créditos sobem logo depois e o pós-jogo começa.'],
  ['g','Face Volo','Enfrente Volo','Defeat Volo after the credits.','Derrote Volo depois dos créditos.','volo',['STORY'],
    'Batalha do pós-jogo, a mais difícil do jogo. Leve um time em nível alto e itens de cura; o time dele inclui Giratina.'],
  ['g','The Renegade','O Renegado','Catch Giratina.','Capture Giratina.','giratina',['STORY'],
    'Logo depois de vencer Volo. Salve antes da luta.'],
  ['g','The Original One','O Original','Meet and catch Arceus.','Encontre e capture Arceus.','arceus',['STORY','GRIND'],
    'O último objetivo do jogo: depois de Giratina, capture todos os Pokémon da Pokédex de Hisui e volte ao Templo de Sinnoh. Faça por último.'],
  // Survey Corps (11–16)
  ['b','Rising Star','Estrela em Ascensão','Reach star rank 5★ in the Survey Corps.','Chegue ao rank 5★ no Survey Corps.','rank-5',['GRIND'],
    'Os pontos de pesquisa sobem o rank. Sai naturalmente durante a história.'],
  ['s','Galaxy Star','Estrela da Galáxia','Reach star rank 10★ in the Survey Corps.','Chegue ao rank 10★ no Survey Corps.','rank-10',['GRIND'],
    'Rank máximo. Complete tarefas de pesquisa da Pokédex até passar dos pontos exigidos.'],
  ['b','Field Notes','Anotações de Campo','Register 50 Pokémon in the Pokédex.','Registre 50 Pokémon na Pokédex.','dex-50',['GRIND'],
    'Sai durante a história.'],
  ['s','Hisui Pokédex','Pokédex de Hisui','Register 150 Pokémon in the Pokédex.','Registre 150 Pokémon na Pokédex.','dex-150',['GRIND'],
    'Use as evoluções: cada estágio conta como uma entrada.'],
  ['g','Shining Research','Pesquisa Brilhante','Reach research level 10 on every Pokédex entry.','Chegue ao nível de pesquisa 10 em todas as entradas da Pokédex.','dex-level10',['GRIND'],
    'O Professor Laventon dá o Shiny Charm como recompensa. Faça antes do troféu de shiny: o charm aumenta bastante as chances.'],
  ['g','Perfect Pokédex','Pokédex Perfeita','Complete every research task of every Pokédex entry.','Complete todas as tarefas de pesquisa de todas as entradas.','dex-perfect',['GRIND'],
    'O troféu mais longo. Tarefas raras (ver golpes específicos, derrotar com certo tipo) ficam fáceis com um time variado. Faça junto do farm para Arceus.'],
  // Legendaries & collectables (17–25)
  ['s','The Wisps of Hisui','Os Espíritos de Hisui','Find all 107 wisps and catch Spiritomb.','Encontre os 107 wisps e capture Spiritomb.','wisps',['COLLECTABLE','SIDE QUEST'],
    'Os wisps ficam espalhados pelas cinco áreas e por Jubilife. Siga um mapa de localizações; eles brilham à noite e aparecem no mapa do jogo depois de coletados.'],
  ['s','Unown Report','Relatório Unown','Catch all 28 forms of Unown.','Capture as 28 formas de Unown.','unown',['COLLECTABLE','SIDE QUEST'],
    'De A a Z, mais ! e ?. Ficam escondidos em ruínas, cavernas e cantos de todas as áreas.'],
  ['s','Lake Guardians','Guardiões dos Lagos','Catch Uxie, Mesprit and Azelf.','Capture Uxie, Mesprit e Azelf.','lake-trio',['COLLECTABLE','SIDE QUEST'],
    'Pós-jogo, nas cavernas dos Lagos Verity, Valor e Acuity. Siga os pedidos que aparecem depois dos créditos.'],
  ['s','Heatran','Heatran','Catch Heatran.','Capture Heatran.','heatran',['COLLECTABLE','SIDE QUEST'],
    'Pós-jogo, na Firespit Island (Cobalt Coastlands).'],
  ['s','Lunar Wing','Asa Lunar','Catch Cresselia.','Capture Cresselia.','cresselia',['COLLECTABLE','SIDE QUEST'],
    'Liberado por um pedido do pós-jogo.'],
  ['s','Prince of the Sea','Príncipe do Mar','Catch Manaphy.','Capture Manaphy.','manaphy',['COLLECTABLE','SIDE QUEST'],
    'Liberado por um pedido do pós-jogo.'],
  ['s','Forces of Nature','Forças da Natureza','Catch Tornadus, Thundurus, Landorus and Enamorus.','Capture Tornadus, Thundurus, Landorus e Enamorus.','forces',['COLLECTABLE','SIDE QUEST'],
    'Pós-jogo. Siga os pedidos ligados aos três primeiros; Enamorus vem depois deles.'],
  ['s','The Colossal','O Colossal','Catch Regirock, Regice, Registeel and Regigigas.','Capture Regirock, Regice, Registeel e Regigigas.','regis',['COLLECTABLE','SIDE QUEST'],
    'Pós-jogo. Os três Regis vêm primeiro; Regigigas só aparece depois deles.'],
  ['g','Requested','Pedidos Atendidos','Complete every request.','Complete todos os pedidos (requests).','requests',['SIDE QUEST','GRIND'],
    'Os pedidos aparecem no mapa com um “!”. Muitos só liberam depois da história ou do rank no Survey Corps. Confira a lista no menu e faça junto dos lendários. Pedidos que dependem de save de outros jogos (Darkrai, Shaymin) não contam.'],
  // Misc (26–32)
  ['b','Alpha Hunter','Caçador de Alfa','Catch an Alpha Pokémon.','Capture um Pokémon Alfa.','alpha',['UNMISSABLE'],
    'Alfas têm olhos vermelhos e são maiores. Chegue por trás, agachado, e use Heavy Balls ou batalhe antes de jogar.'],
  ['b','Rift Runner','Atravessador de Fendas','Catch a Pokémon inside a space-time distortion.','Capture um Pokémon dentro de uma distorção espaço-temporal.','distortion',['UNMISSABLE'],
    'As distorções surgem de vez em quando nas áreas. Entre, capture qualquer Pokémon e saia antes de ela sumir.'],
  ['b','Outbreak!','Surto!','Catch a Pokémon from a mass outbreak.','Capture um Pokémon de um surto em massa.','outbreak',['UNMISSABLE'],
    'Surtos aparecem no mapa. É o melhor jeito de caçar shiny também.'],
  ['b','Hisuian Form','Forma de Hisui','Evolve a Pokémon into a Hisuian form.','Evolua um Pokémon para uma forma de Hisui.','hisuian-form',['UNMISSABLE'],
    'Os iniciais já resolvem: as evoluções finais de Rowlet, Cyndaquil e Oshawott são formas de Hisui.'],
  ['b','Move Master','Mestre dos Golpes','Master a move with a Seed of Mastery or by levelling up.','Domine um golpe com uma Seed of Mastery ou subindo de nível.','mastery',['UNMISSABLE'],
    'Golpes dominados liberam os estilos Agile e Strong. Sai naturalmente com qualquer Pokémon.'],
  ['b','Craftsman','Artesão','Craft an item with the crafting kit.','Fabrique um item no kit de crafting.','craft',['UNMISSABLE'],
    'Sai no tutorial do começo do jogo.'],
  ['b','Shiny Hunter','Caçador de Shiny','Catch a shiny Pokémon.','Capture um Pokémon shiny.','shiny',['GRIND'],
    'Pegue o Shiny Charm antes (nível 10 em todas as entradas) e procure em surtos em massa: as chances sobem bastante.'],
];

const plaTrophyRecords = plaTrophyData.map(([tier,title,portuguese,english,description,art,tags,walkthrough])=>({tier,title,portuguese,english,description,art,tags,walkthrough}));

const plaTrophyOrder = [
  1,31,2,26,30,29,3,4,13,11,5,6,7,
  8,9,27,28,19,20,21,22,23,24,17,18,25,
  14,12,15,32,16,10,0,
];

const pokemonLegendsArceus = {
  id: 'pla',
  name: 'Pokémon Legends: Arceus',
  title: 'Pokémon Legends: Arceus Trophy Guide',
  platform: 'Switch',
  platformName: 'Nintendo Switch',
  route: 'data-page="pla-guide"',
  hash: 'pokemon-legends-arceus-guide',
  coverPath: 'assets/covers/pokemon-legends-arceus-cover.svg',
  cover: () => `<div class="cover pla-cover"><img src="${pokemonLegendsArceus.coverPath}" alt=""></div>`,
  difficulty: '3/10',
  playthroughs: 1,
  hours: 90,
  storageKey: 'retroprofiles-pla-v1',
  trophies: plaTrophyRecords.map(({tier,title,description,walkthrough}) => [tier,title,description,walkthrough]),
};

const plaTrophyRoute = 'data-page="pla-trophies"';

function plaTrophyBadge(i) {
  const {art} = plaTrophyRecords[i];
  return `<span class="sh4-trophy-art pla-trophy-art" data-art="${art}"><img src="assets/pla-trophy-art/${art}.svg" alt="" loading="lazy"></span>`;
}

const plaTrophyListText = {
  en: plaTrophyRecords.map(({english}) => english),
  pt: plaTrophyRecords.map(({portuguese}) => portuguese),
  secrets: [8,9,10],
};

const plaTrophyVideos = {};

function plaProgress() {
  let saved = [];
  try {
    saved = JSON.parse(localStorage.getItem(pokemonLegendsArceus.storageKey) || '[]');
  } catch {}
  const total = pokemonLegendsArceus.trophies.length;
  const done = new Set(Array.isArray(saved) ? saved.filter(i => Number.isInteger(i) && i > 0 && i < total) : []);
  if (done.size === total - 1) done.add(0);
  return done;
}

function plaListEntry() {
  const game = pokemonLegendsArceus;
  return `<div class="entry">${game.cover()}<div class="entrytext"><a ${plaTrophyRoute}>${game.name}</a><br><span class="platform">${game.platform}</span></div>${guideTrophySummary(game.trophies)}</div>`;
}

const plaTrophyGroups = ['STORY','SIDE QUEST','UNMISSABLE','GRIND']
  .map(label => [label,plaTrophyOrder.filter(i => plaTrophyRecords[i].tags.includes(label))]);

const plaRoadmap = [
  ['Main Story','Jogue a história até os créditos. Os troféus de tutorial (crafting, Alfa, golpes, distorções, surtos) saem no caminho, assim como os primeiros ranks e registros da Pokédex.',
    [1,31,2,26,30,29,3,4,13,11,5,6,7]],
  ['Post-Game & Legendaries','Vença Volo e capture Giratina. Depois siga os pedidos do pós-jogo: lendários, wisps e Unown.',
    [8,9,27,28,19,20,21,22,23,24,17,18,25]],
  ['Pokédex & Arceus','Complete a Pokédex: nível 10 em tudo dá o Shiny Charm, que facilita o shiny. Arceus fica por último.',
    [14,12,15,32,16,10,0]],
];

const plaChecklists = {
  18: ['Unown', [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ','!','?']],
  23: ['Forces of Nature', ['Tornadus','Thundurus','Landorus','Enamorus']],
  24: ['Regis', ['Regirock','Regice','Registeel','Regigigas']],
};

const plaChecklistKey = 'retroprofiles-pla-guide-v1';

function plaChecklistState() {
  try {
    const saved = JSON.parse(localStorage.getItem(plaChecklistKey));
    if (saved && typeof saved === 'object' && !Array.isArray(saved)) return saved;
  } catch {}
  return {};
}

function plaChecklist(i) {
  if (!plaChecklists[i]) return '';
  const [label,items] = plaChecklists[i];
  const saved = plaChecklistState();
  return `<details class="guide-checklist" lang="pt-BR">
    <summary>${esc(label)}</summary>
    ${items.map((item,index) => {
      const key = `${i}-${index}`;
      return `<label class="guide-check"><input type="checkbox" data-pla-check="${key}" ${saved[key]?'checked':''}> ${esc(item)}</label>`;
    }).join('')}
  </details>`;
}

const plaGuideSections = [
  ['pla-overview','Overview'],
  ['pla-roadmap','Roadmap'],
  ['pla-strategies','Tips & Strategies'],
];

let plaHideEarned = false;
let plaActiveSection = 'pla-overview';

function plaTrophyLink(i, earned) {
  const [tier,name] = pokemonLegendsArceus.trophies[i];
  return `<a class="${tier}" lang="en" href="#pla-trophy-${i}" data-pla-earned="${earned.has(i)}">${cup(tier,true)}${name}</a>`;
}

function plaStageCards(ids, earned) {
  return `<div class="guide-cards">${ids.map(i => {
    const [tier,name,description] = pokemonLegendsArceus.trophies[i];
    return `<div class="guide-card ${earned.has(i)?'earned':''}" data-pla-earned="${earned.has(i)}">
      ${plaTrophyBadge(i)}
      <a href="#pla-trophy-${i}"><span class="${tier}" lang="en">${name}</span><small>${description}</small></a>
    </div>`;
  }).join('')}</div>`;
}

const plaUnlocks = plaNobles;

function plaGuideContent(earned) {
  return `<section id="pla-overview" tabindex="-1" class="guidebox" lang="pt-BR">
    <h2 class="heading" lang="en">Overview</h2>
    ${guideOverviewMetrics(pokemonLegendsArceus)}
    <div class="guide-tags" lang="en">${plaTrophyGroups.map(([label,ids]) =>
      `<div class="guide-tagrow">${guideTagBadge(label)}<div>${ids.map(i => plaTrophyLink(i,earned)).join('')}</div></div>`
    ).join('')}</div>
    <div class="guide-intro"><p>Lista própria do RetroProfiles: o jogo de Switch não tem set no RetroAchievements. Nada é perdível. A maior parte do tempo vai na Pokédex, que também é requisito para Arceus.</p></div>
  </section>
  <section id="pla-roadmap" tabindex="-1" class="guidebox" lang="pt-BR">
    <h2 class="heading" lang="en">Roadmap</h2>
    ${plaRoadmap.map(([title,description,ids],stage) => `<section class="guide-stage">
      <h2 lang="en">Stage ${stage+1}: ${esc(title)}</h2>
      <p>${description}</p>
      ${plaStageCards(ids,earned)}
    </section>`).join('')}
  </section>
  <section id="pla-strategies" tabindex="-1" class="guidebox" lang="pt-BR">
    <h2 class="heading" lang="en">Tips &amp; Strategies</h2>
    <div class="guide-intro"><h3 lang="en">Nobles</h3></div>
    <div class="guide-intro sh4-endings"><table>
      <thead><tr><th scope="col">Nobre</th><th scope="col">Área</th></tr></thead>
      <tbody>${plaUnlocks.map(([who,how]) => `<tr><th scope="row">${esc(who)}</th><td>${esc(how)}</td></tr>`).join('')}</tbody>
    </table></div>
    <div class="guide-intro"><p>Darkrai e Shaymin ficaram de fora porque exigem save de Brilliant Diamond/Shining Pearl e de Sword/Shield. Antes do shiny, pegue o Shiny Charm.</p></div>
  </section>`;
}

function plaSidebar(game, earned, completion) {
  const total = game.trophies.length;
  const totalPoints = game.trophies.reduce((sum,[tier]) => sum + tierPoints[tier],0);
  const wide = window.matchMedia?.('(min-width: 821px)').matches;
  return `<aside class="sh4-sidebar guide-side" aria-label="Pokémon Legends: Arceus guide sidebar">
    <section class="guidebox sh4-game-card">
      <div class="sh4-sidebar-art pla-sidebar-art"><img src="${game.coverPath}" alt="${game.name} (Switch)"></div>
      <div class="sh4-game-meta">
        <span class="platform">${game.platform}</span>
        <div>${medals(false,game.trophies)}<br><small>${total} Trophies · ${totalPoints.toLocaleString('en-US')} Points</small></div>
      </div>
    </section>
    <section class="guidebox sh4-progress" aria-labelledby="pla-progress-title">
      <h2 id="pla-progress-title" class="heading">Progress</h2>
      <div class="guide-options">
        <b>${earned.size} / ${total} earned · ${completion}%</b>
        <div class="progress" role="progressbar" aria-label="Trophies earned" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${earned.size}"><div class="fill" style="width:${completion}%"></div></div>
        <label><input type="checkbox" id="pla-hide-earned" ${plaHideEarned?'checked':''}> Hide earned trophies</label>
        <small>RetroProfiles set · Local progress</small>
      </div>
    </section>
    <details class="guidebox sh4-guide-contents pla-guide-contents" ${wide?'open':''}>
      <summary class="heading">Guide Contents</summary>
      <div class="guide-index">
        ${plaGuideSections.map(([id,label]) => `<a href="#${id}">${label}</a>`).join('')}
        ${plaTrophyOrder.map(i => plaTrophyLink(i,earned)).join('')}
      </div>
    </details>
  </aside>`;
}

function bindPlaGuide(main) {
  const hide = $('pla-hide-earned');
  function applyFilters() {
    main.querySelectorAll('[data-pla-earned="true"]').forEach(item => { item.hidden = plaHideEarned; });
    main.querySelectorAll('.guide-tagrow,.guide-cards').forEach(group => {
      group.hidden = !group.querySelector('[data-pla-earned]:not([hidden])');
    });
  }
  function highlight() {
    main.querySelectorAll('.pla-guide-contents a').forEach(link => {
      const active = link.hash === '#' + plaActiveSection;
      link.classList.toggle('active',active);
      if (active) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
  }
  hide.onchange = () => { plaHideEarned = hide.checked; applyFilters(); };
  main.querySelectorAll('[data-pla-check]').forEach(input => {
    input.onchange = () => {
      const saved = plaChecklistState();
      const key = input.dataset.plaCheck;
      if (input.checked) saved[key] = true;
      else delete saved[key];
      localStorage.setItem(plaChecklistKey,JSON.stringify(saved));
    };
  });
  main.querySelectorAll('a[href^="#pla-"]').forEach(link => {
    link.onclick = event => {
      const target = $(link.hash.slice(1));
      if (!target || target.hidden) return;
      event.preventDefault();
      plaActiveSection = target.id;
      highlight();
      target.focus({preventScroll:true});
      target.scrollIntoView({block:'start'});
    };
  });
  applyFilters();
  highlight();
}

function renderPokemonLegendsArceus(main) {
  const guide = page === 'pla-guide';
  const game = pokemonLegendsArceus;
  const earned = plaProgress();
  const total = game.trophies.length;
  const completion = Math.floor(earned.size / total * 100);
  const stats = [[1,'Game owners (local)'],['—','Recent players'],[Number(earned.has(0)),'Platinum achievers (local)'],[completion+'%','Your completion'],[earned.size,'Trophies earned (local)'],[Number(earned.has(0)),'100% completed (local)']];
  $('stats').innerHTML = stats.map(([value,label]) => `<div class="stat"><b>${value}</b><small>${label}</small></div>`).join('');
  const rows = plaTrophyOrder.map(i => {
    const [tier,name,description,walkthrough] = game.trophies[i];
    const complete = earned.has(i);
    const header = `<div class="icon sh4-trophy-icon">${plaTrophyBadge(i)}</div>
      <div class="entrytext">${guide?`<h3 lang="en">${name}</h3>`:`<b>${name}</b>`}<p lang="pt-BR">${description}</p></div>
      ${guide?'':'<div class="rarity">—<small>No rarity data</small></div>'}
      <button class="tierbutton" data-pla-i="${i}" ${i===0?'disabled':''} aria-label="${i===0?'Automatic platinum':(complete?'Unmark ':'Mark ')+name}">
        ${cup(tier)}<small>${complete?'Earned':i===0?'Auto':'Mark'}</small>
      </button>`;
    if (!guide) return `<div id="pla-trophy-${i}" class="trophy ${complete?'earned':''}" data-trophy-tier="${tier}">${header}</div>`;
    return `<article id="pla-trophy-${i}" class="guide-detail sh4-guide-entry" tabindex="-1" data-pla-earned="${complete}">
      <div class="trophy sh4-guide-trophy ${complete?'earned':''}">${header}</div>
      <p class="sh4-trophy-walkthrough" lang="pt-BR">${walkthrough}</p>
      ${plaTrophyVideos[i]?guideVideo(plaTrophyVideos[i]):''}
      ${plaChecklist(i)}
    </article>`;
  }).join('');
  main.innerHTML = `<div class="gamebar">
    <div class="crumb"><a href="#guides" data-page="guide-catalog">Guides</a> ❯ ${game.name}${guide?' ❯ Trophy Guide':''}</div>
    <div class="tabs"><button ${plaTrophyRoute} class="${guide?'':'active'}">Trophies</button><button ${game.route} class="${guide?'active':''}">Trophy Guide</button></div>
  </div>
  <div class="gamegrid ${guide?'guide-layout sh4-guide-layout':''}">
    <div class="sh4-main">
      ${guide?plaGuideContent(earned):gameGuideShortcut('pla')}
      <section class="guidebox">
        <h2 class="heading">${guide?'Trophy Guide':game.name+' · Trophies'}</h2>
        ${guide?'':`<div class="tools">
          <input id="pla-search" type="search" aria-label="Search trophies" placeholder="Search trophies">
          <select id="pla-filter" aria-label="Filter trophies">${[
            ['all','All trophies'],['earned','Earned'],['locked','Unearned'],['p','Platinum'],['g','Gold'],['s','Silver'],['b','Bronze'],
          ].map(([value,label])=>`<option value="${value}">${label}</option>`).join('')}</select>
        </div>`}
        <div id="${guide?'pla-guide-list':'pla-list'}">${rows}</div>
        ${guide?'':'<div id="pla-trophy-empty" class="empty" role="status" hidden>No trophies found.</div>'}
      </section>
    </div>
    ${guide?plaSidebar(game,earned,completion):gameSidebar('pla',earned,game.trophies)}
  </div>`;
  if (guide) bindPlaGuide(main);
}

function togglePlaTrophy(button) {
  const index = Number(button.dataset.plaI);
  if (!Number.isInteger(index) || index < 1 || index >= pokemonLegendsArceus.trophies.length) return;
  const earned = plaProgress();
  if (earned.has(index)) earned.delete(index);
  else earned.add(index);
  localStorage.setItem(pokemonLegendsArceus.storageKey, JSON.stringify([...earned].filter(i => i > 0)));
  const scroll = window.scrollY;
  render();
  const updated = $('main').querySelector(`[data-pla-i="${index}"]`);
  if (updated?.closest('[hidden]')) $('pla-hide-earned')?.focus({preventScroll:true});
  else updated?.focus({preventScroll:true});
  window.scrollTo(0,scroll);
}
