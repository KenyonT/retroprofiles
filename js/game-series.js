function seriesSlug(name) {
  return name.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase()
    .replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
}

function seriesNameFor(guide) {
  if (guide.series) return guide.series;
  const name = guide.name || guide.title;
  const title = seriesSlug(name);
  if (/^(the-legend-of-zelda|zelda)(-|$)/.test(title)) return 'The Legend of Zelda';
  if (/^pokemon(-|$)/.test(title)) return 'Pokémon';
  if (/^dragon-ball(-|$)/.test(title)) return 'Dragon Ball';
  const separator = name.indexOf(':');
  return separator > 0 ? name.slice(0,separator).trim() : '';
}

function catalogGameSeries() {
  const groups = new Map();
  const progress = new Map(gameModules.map(([game,load]) => [game.id,load]));
  for (const guide of guideCatalog) {
    const name = seriesNameFor(guide);
    if (!name) continue;
    const id = name === 'The Legend of Zelda' ? 'zelda' : seriesSlug(name);
    if (!groups.has(id)) groups.set(id,{id,name,games:[]});
    const metadata = gameSidebarInfo[guide.id]?.metadata || [];
    const release = metadata.find(([label]) => label === 'Release')?.[1];
    groups.get(id).games.push({
      ...guide,
      name: guide.name || guide.title.replace(/ Trophy Guide$/,''),
      year: guide.year || Number(release?.match(/\d{4}/)?.[0]) || 0,
      trophyPage: guide.trophyPage || (guide.id === 'oot' ? 'trophies' : `${guide.id}-trophies`),
      loadProgress: progress.get(guide.id) || (() => guide.id === 'oot' ? done : new Set()),
    });
  }
  return [...groups.values()].filter(series => series.games.length > 1).map(series => ({
    ...series,
    games: series.games.sort((a,b) => (a.year || Infinity)-(b.year || Infinity)),
  }));
}

function seriesGameProgress(game) {
  const earned = game.loadProgress().size;
  return {earned,pct:Math.floor(earned/game.trophies.length*100)};
}

function seriesThumbnail(game) {
  return `<div class="rp-series-thumb">${game.coverPath
    ? `<img src="${esc(game.coverPath)}" alt="" loading="lazy">`
    : `<span>${esc(game.name)}</span>`}</div>`;
}

function seriesCard(series,full=false,link=!full) {
  const page = `series=${series.id}`;
  const total = series.games.reduce((sum,game) => sum+game.trophies.length,0);
  const progress = full ? series.games.map(seriesGameProgress) : [];
  const content = `<div class="rp-series-art">${series.games.slice(-3).map(seriesThumbnail).join('')}</div>
    <div class="rp-series-card-body">
      <strong>${esc(series.name)}</strong>
      <span class="rp-series-total" aria-label="${total} trophies">${total} ${cup('s',true)}</span>
      <small>${series.games.length} Games</small>
      ${full ? `<small>${progress.filter(g=>g.earned>0).length} Started · ${progress.filter(g=>g.pct===100).length} Completed</small><small>${progress.reduce((sum,g)=>sum+g.earned,0)} / ${total} Earned</small>` : ''}
    </div>`;
  return link
    ? `<a class="rp-series-card" href="#${page}" data-page="${page}">${content}</a>`
    : `<div class="rp-series-card">${content}</div>`;
}

function gameSeriesBlock(series, className) {
  if (!series.length) return '';
  return `<section class="${className}" aria-label="Game Series">
    <h2 class="heading">Game Series</h2>
    <div class="rp-series-grid">${series.map(group => seriesCard(group)).join('')}</div>
  </section>`;
}

function mountGameSeriesSidebar(main) {
  const series = catalogGameSeries().find(group => group.games.some(game =>
    page === game.trophyPage || game.route === `data-page="${page}"`
  ));
  const side = main.querySelector('.game-sidebar, .sh4-sidebar, .side');
  if (series && side) side.insertAdjacentHTML('beforeend',gameSeriesBlock([series],'rp-series-sidebar'));
}

const seriesOptions = new Map();

function renderGameSeries(main,series) {
  let options = seriesOptions.get(series.id);
  if (!options) {
    options = {auto:false,collapsed:new Set()};
    seriesOptions.set(series.id,options);
  }
  const complete = series.games.filter(game => seriesGameProgress(game).pct === 100);
  const collapseCompleted = () => complete.forEach(game => options.collapsed.add(game.id));
  if (options.auto && main.querySelector('[data-series-layout]')?.dataset.seriesLayout !== series.id) {
    collapseCompleted();
  }
  const allCollapsed = series.games.every(game => options.collapsed.has(game.id));
  const rows = series.games.map((game,i) => {
    const progress = seriesGameProgress(game);
    const expanded = !options.collapsed.has(game.id);
    const contentId = `series-game-${game.id}`;
    const points = game.trophies.reduce((sum,[tier]) => sum+tierPoints[tier],0);
    return `<div class="rp-series-stage ${progress.pct===100?'complete':''}">
      <button type="button" class="rp-stage-label" data-series-game="${esc(game.id)}" aria-controls="${contentId}" aria-expanded="${expanded}">STAGE <b>${i+1}</b></button>
      <div class="rp-stage-game" id="${contentId}" ${expanded?'':'hidden'}>
        ${seriesThumbnail(game)}
        <div class="rp-series-name"><a href="#${esc(game.trophyPage)}" data-page="${esc(game.trophyPage)}">${esc(game.name)}</a>
          <small>${game.year ? `${game.year} · ` : ''}${guideMetricBadges(game,'mini')}</small></div>
        <span class="platform">${esc(game.platform)}</span>
        <div class="rp-series-counts">${medals(false,game.trophies)}<small>${game.trophies.length} Trophies · ${points.toLocaleString('en-US')} Points</small></div>
        <div class="rp-series-progress">${cup('p',true)}<small>${progress.pct}%</small></div>
      </div>
      <button type="button" class="rp-stage-status" data-series-game="${esc(game.id)}" aria-label="${expanded?'Collapse':'Expand'} ${esc(game.name)}" aria-controls="${contentId}" aria-expanded="${expanded}">${progress.pct===100?'✓':'−'}</button>
    </div>`;
  }).join('');
  main.innerHTML = `<h1 class="rp-series-title"><a href="#games" data-page="games">GAME SERIES</a> ❯ ${esc(series.name)}</h1>
    <div class="rp-series-layout" data-series-layout="${series.id}">
      <section aria-label="Games in ${esc(series.name)}">${rows}</section>
      <aside>
        ${seriesCard(series,true)}
        <label class="rp-series-option"><input id="rp-auto-collapse" type="checkbox" ${options.auto?'checked':''}> Autocollapse completed stages</label>
        <button type="button" class="btn rp-series-collapse">${allCollapsed?'Expand all':'Collapse all'}</button>
      </aside>
    </div>`;
  const refresh = () => renderGameSeries(main,series);
  main.querySelectorAll('[data-series-game]').forEach(button => {
    button.onclick = () => {
      const id = button.dataset.seriesGame;
      if (!options.collapsed.delete(id)) options.collapsed.add(id);
      const selector = `.${button.className}[data-series-game="${id}"]`;
      refresh();
      main.querySelector(selector)?.focus();
    };
  });
  $('rp-auto-collapse').onchange = event => {
    options.auto = event.target.checked;
    if (options.auto) collapseCompleted();
    refresh();
    $('rp-auto-collapse')?.focus();
  };
  main.querySelectorAll('.rp-series-collapse').forEach(button => {
    button.onclick = () => {
      options.collapsed = new Set(allCollapsed ? [] : series.games.map(game=>game.id));
      refresh();
      main.querySelector('.rp-series-collapse')?.focus();
    };
  });
}

function renderProfileSeries(main) {
  const started = catalogGameSeries().filter(series => series.games.some(game => seriesGameProgress(game).earned));
  main.innerHTML = `<h2 class="heading">My Series</h2>
    ${started.length
      ? `<div class="rp-series-grid">${started.map(series=>seriesCard(series,true,true)).join('')}</div>`
      : '<div class="rp-profile-note">No series started yet.</div>'}
    <button type="button" class="btn" data-page="profile">Back to profile</button>`;
}
