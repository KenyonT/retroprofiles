const silentHill4 = {
  id: 'sh4',
  name: 'Silent Hill 4: The Room',
  title: 'Silent Hill 4: The Room Trophy Guide',
  platform: 'PS2',
  platformName: 'PlayStation 2',
  route: 'data-page="sh4-guide"',
  hash: 'silent-hill-4-guide',
  coverPath: 'silent-hill-4-cover.jpg',
  cover: () => '<div class="cover sh4-cover"><img src="silent-hill-4-cover.jpg" alt=""></div>',
  difficulty: '8/10',
  playthroughs: 4,
  hours: 25,
  storageKey: 'retroprofiles-sh4-v1',
  trophies: [
    ['p', 'The 21st Sacrament', 'Conquiste todos os outros troféus.'],
    ['b', 'A Hole in the Wall', 'Encontre a passagem no banheiro do apartamento 302.'],
    ['b', 'Room 303', 'Encontre Eileen no Hospital World e comece a escoltá-la.'],
    ['b', 'The Last Ritual', 'Derrote Walter Sullivan e conclua o jogo pela primeira vez.'],
    ['s', 'Escape', 'Salve Eileen e elimine pelo menos 80% das assombrações do apartamento.'],
    ['s', 'Mother', 'Salve Eileen e elimine menos de 80% das assombrações do apartamento.'],
    ['s', 'Eileen’s Death', 'Elimine pelo menos 80% das assombrações e termine a luta depois que Eileen morrer.'],
    ['s', '21 Sacraments', 'Elimine menos de 80% das assombrações e termine a luta depois que Eileen morrer.'],
    ['g', 'The Red Diary', 'Colete os 52 memorandos em uma única campanha.'],
    ['b', 'Back to the Forest', 'Pegue a Chainsaw no Forest World em A Brand-new Fear após zerar o jogo.'],
    ['s', 'Nurse Eileen', 'Salve Eileen numa campanha. Na seguinte, pegue o uniforme no apartamento 303 e salve-a outra vez com o uniforme no inventário.'],
    ['g', 'Four Ways Out', 'Registre os quatro finais no mesmo arquivo de conclusão e desbloqueie o traje de Cynthia com o de Eileen.'],
    ['g', 'Ten Stars', 'Consiga 10 estrelas na tela de resultados e desbloqueie One Weapon Mode.'],
    ['g', 'All Weapons', 'Consiga 10 estrelas em One Weapon Mode para desbloquear All Weapons Mode.'],
    ['s', 'Eileen’s Arsenal', 'Após um ranking de pelo menos nove estrelas, pegue a Submachine Gun no balcão do apartamento 102 em A Brand-new Fear ou All Weapons Mode.'],
  ],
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
  ['ENDINGS', [4,5,6,7]],
  ['COLLECTABLE', [8]],
  ['SIDE QUEST', [9,10,11,12,13,14]],
];

function sh4TrophyLink(i, showBadge = true) {
  const [tier,name] = silentHill4.trophies[i];
  return `<a class="${tier}" href="#sh4-trophy-${i}">${showBadge?cup(tier,true):''}${name}</a>`;
}

function sh4StageCards(ids, earned) {
  return `<div class="guide-cards">${ids.map(i => `<div class="guide-card ${earned.has(i)?'earned':''}">
    ${cup(silentHill4.trophies[i][0])}${sh4TrophyLink(i,false)}
  </div>`).join('')}</div>`;
}

function sh4GuideContent(earned) {
  return `<section class="guidebox" lang="pt-BR">
    <div class="heading" lang="en">Overview</div>
    <div class="guide-metrics">
      <div><b>${silentHill4.difficulty}</b><small lang="en">DIFFICULTY</small></div>
      <div><b>${silentHill4.playthroughs}</b><small lang="en">PLAYTHROUGHS</small></div>
      <div><b>${silentHill4.hours}</b><small lang="en">HOURS</small></div>
    </div>
    <div class="guide-tags" lang="en">${sh4TrophyGroups.map(([label,ids]) =>
      `<div class="guide-tagrow"><strong>${label}</strong><div>${ids.map(i => sh4TrophyLink(i)).join('')}</div></div>`
    ).join('')}</div>
    <div class="guide-intro"><p>Platina personalizada para a versão original de PS2, com spoilers. O tempo é uma estimativa. As quatro campanhas completas registram os finais e os modos extras. Comece uma quinta partida para buscar a arma de Eileen se ainda faltar.</p></div>
    <div class="heading" lang="en">Roadmap</div>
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
    <div class="heading" lang="en">Endings</div>
    <div class="guide-intro sh4-endings"><table lang="en">
      <thead><tr><th scope="col">Eileen</th><th scope="col">80% or more</th><th scope="col">Less than 80%</th></tr></thead>
      <tbody><tr><th scope="row">Survives</th><td>Escape</td><td>Mother</td></tr><tr><th scope="row">Dies</th><td>Eileen’s Death</td><td>21 Sacraments</td></tr></tbody>
    </table><p>As porcentagens se referem às assombrações que ocorreram no 302. Exorcize todas na rota limpa para ter margem.</p></div>
    <div class="heading" lang="en">Walkthrough &amp; References</div>
    <ul class="guide-intro sh4-references">
      <li><a href="https://www.silenthillmemories.net/sh4/walkthrough_01_room_302_en.htm" lang="en">Chapter Walkthrough</a></li>
      <li><a href="https://www.silenthillmemories.net/sh4/memos_en.htm" lang="en">All 52 Memo Locations</a></li>
      <li><a href="https://www.silenthillmemories.net/sh4/ranking_en.htm" lang="en">10-Star Ranking Requirements</a></li>
      <li><a href="https://www.silenthillmemories.net/sh4/endings_en.htm" lang="en">Ending Requirements</a></li>
      <li><a href="https://www.silenthillmemories.net/sh4/unlockables_secrets_en.htm" lang="en">Weapons, Costumes &amp; Extra Modes</a></li>
    </ul>
  </section>`;
}

function renderSilentHill4(main) {
  const guide = page === 'sh4-guide';
  const game = silentHill4;
  const earned = sh4Progress();
  const total = game.trophies.length;
  const completion = Math.floor(earned.size / total * 100);
  const stats = [[1,'Game owners (local)'],['—','Recent players'],[Number(earned.has(0)),'Platinum achievers (local)'],[completion+'%','Your completion'],[earned.size,'Trophies earned (local)'],[Number(earned.has(0)),'100% completed (local)']];
  $('stats').innerHTML = stats.map(([value,label]) => `<div class="stat"><b>${value}</b><small>${label}</small></div>`).join('');
  const rows = game.trophies.map(([tier,name,description],i) => `<div id="sh4-trophy-${i}" class="trophy ${earned.has(i)?'earned':''}">
    <div class="icon sh4-trophy-icon">${cup(tier)}</div>
    <div class="entrytext"><b>${name}</b><p lang="pt-BR">${description}</p></div>
    <button class="tierbutton" data-sh4-i="${i}" ${i===0?'disabled':''} aria-label="${i===0?'Automatic platinum':(earned.has(i)?'Unmark ':'Mark ')+name}">
      ${cup(tier)}<small>${earned.has(i)?'Earned':i===0?'Auto':'Mark'}</small>
    </button>
  </div>`).join('');
  main.innerHTML = `<div class="gamebar">
    <div class="crumb"><a href="#guides" data-page="guide-catalog">Guides</a> ❯ ${game.name}</div>
    <div class="tabs"><button ${sh4TrophyRoute} class="${guide?'':'active'}">Trophies</button><button ${game.route} class="${guide?'active':''}">Trophy Guide</button></div>
  </div>
  <div class="gamegrid">
    <section>
      ${guide?sh4GuideContent(earned):''}
      <div class="heading">${game.name} · Trophies</div>
      <div id="sh4-list">${rows}</div>
    </section>
    <section class="guidebox sh4-progress" aria-label="Silent Hill 4 progress">
      <img src="${game.coverPath}" alt="${game.name} (PS2)">
      <div class="guide-options">
        <span class="platform">PS2</span>
        ${guideTrophySummary(game.trophies)}
        <b>${earned.size} / ${total} earned · ${completion}%</b>
        <div class="progress"><div class="fill" style="width:${completion}%"></div></div>
        <small>Custom trophies · Local progress</small>
      </div>
    </section>
  </div>`;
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
  $('main').querySelector(`[data-sh4-i="${index}"]`)?.focus({preventScroll:true});
  window.scrollTo(0,scroll);
}
