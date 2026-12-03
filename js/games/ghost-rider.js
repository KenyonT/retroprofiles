// Ghost Rider (PS2, 2007) — custom trophy list and guide.
const grChapters = [
  ['Arrival in Hell','Terrorsmith'],['Hell’s Highway',''],['Meet the Devil',''],['Hell Scraper Duel','Vengeance'],
  ['A New Face in Town',''],['The Valley of Death',''],['The Mine’s Dark Heart','Earth Elemental'],['Back to the Surface',''],
  ['Desert Rain',''],['Lightning Strikes','Lilith'],['Perimeter Breach',''],['Flooded Depths',''],
  ['The Lower Levels','Water Elemental'],['Swimming with Sharks',''],['Back on Top',''],['In Blackout’s Wake','Blackout'],
  ['Bar Fight',''],['City Limits',''],['Civil Disturbance',''],['The Danger Zone',''],
  ['High Rise',''],['Ride Like the Wind',''],['The Church Awaits',''],['Psycho Storm','Scarecrow'],
  ['All the Fun of the Fair',''],['Route 666',''],['Demon Bayou','Muck Monster'],['Carnival Return',''],
  ['The Summit',''],['Hell on Earth','Blackheart'],
];

// IDs follow the original list so saved trophies, dates and overlay links still resolve.
const grTrophyData = [
  ['p','Spirit of Vengeance','Espírito da Vingança','Earn all 29 other trophies.','Obtenha os outros 29 troféus.','flame-skull',[],
    'A platina é automática. Confira se os 29 troféus aparecem como Earned na lista. As caixas dos checklists organizam a rota e são salvas separadamente.'],
  ['b','Forged in Hell','Forjado no Inferno','Defeat the Terrorsmith in Arrival in Hell.','Derrote o Terrorsmith em Arrival in Hell.','boss-terrorsmith',['STORY'],
    'Na primeira fase, espere o Terrorsmith preparar a pisada e salte por cima da onda no chão. Bloqueie ou esquive da sequência curta de golpes, ataque na recuperação e aperte ○ quando o ícone de finalização surgir.'],
  ['b','A Deal with the Devil','Um Pacto com o Diabo','Clear Meet the Devil.','Conclua Meet the Devil.','chapter-devil',['UNMISSABLE'],
    'Na terceira fase, derrube o pilar com ○ para improvisar uma ponte. Na arena final, use os demônios comuns para elevar o medidor de estilo a Brutal antes de atacar os inimigos com escudo. Elimine os Fire Spitters primeiro nas ondas que incluem um Terrorsmith.'],
  ['b','Hell Cycle Showdown','Duelo de Hell Cycle','Defeat Vengeance in the Hell Cycle duel.','Derrote Vengeance no duelo de Hell Cycle.','boss-vengeance',['STORY'],
    'Na fase 4, mantenha R1 pressionado para acelerar e use os Hellshots enquanto ele estiver à frente. Desvie das zonas onde os foguetes vão cair, salte a faixa de fogo e passe entre os dois mísseis quando vierem em par. Quando emparelhar, use a corrente e volte a atirar quando ele se afastar.'],
  ['b','Heart of the Mine','Coração da Mina','Defeat the Earth Elemental in The Mine’s Dark Heart.','Derrote o Elemental da Terra em The Mine’s Dark Heart.','boss-earth',['STORY'],
    'Suba pelo elevador e limpe as ondas até chegar à arena. Bloqueie a sequência de três golpes e salte quando o elemental bater no chão. Alterne ataques entre as aberturas, finalize com ○ e recolha a Earth Soul antes de voltar pelo elevador.'],
  ['b','After the Storm','Depois da Tempestade','Defeat Lilith in Lightning Strikes.','Derrote Lilith em Lightning Strikes.','boss-lilith',['STORY'],
    'Em cima do trem, lute contra os Lilins enquanto Lilith estiver cercada pela barreira elétrica. Role para fora das marcas dos raios. Entre quando a barreira cair, encaixe um ou dois combos e recue assim que ela voltar a levitar. Repita a sequência até vencer.'],
  ['b','Dead in the Water','Águas Mortas','Defeat the Water Elemental in The Lower Levels.','Derrote o Elemental da Água em The Lower Levels.','boss-water',['STORY'],
    'Na instalação, o elemental sai de um tanque. Role lateralmente contra o jato e use combos curtos entre os ataques. Quando aparecer ○, finalize e recolha a Water Soul. Use o console na área seguinte para abrir caminho de volta.'],
  ['b','Outrun the Blackout','Fuga do Apagão','Defeat Blackout in the second Hell Cycle duel.','Derrote Blackout no segundo duelo de Hell Cycle.','boss-blackout',['STORY'],
    'Dê uma chicotada quando começar lado a lado. Depois, mantenha os Hellshots a distância e salte as ondas de água. Na sequência das comportas, pegue a abertura da esquerda, depois a da direita e passe por baixo da barreira seguinte.'],
  ['s','Harvest of Fear','Colheita do Medo','Defeat Scarecrow and rescue Roxanne.','Derrote Scarecrow e resgate Roxanne.','boss-scarecrow',['STORY'],
    'Em Psycho Storm, elimine os Demon Crows para forçar o chefe a descer. Role para fora do círculo quando ele mirar do alto. Veja em qual pilar ele se instalou e acerte o pilar para derrubá-lo. Aproveite o atordoamento para atacar e volte a eliminar os corvos quando reaparecerem.'],
  ['b','Something in the Swamp','Algo no Pântano','Defeat the Muck Monster in Demon Bayou.','Derrote o Muck Monster em Demon Bayou.','boss-muck',['STORY'],
    'Saia do alcance dos quatro braços e salte para trás quando ele golpear o chão. Use a escopeta para abrir uma janela de ataque, finalize com ○ e pegue a Dark Soul. Ainda há encontros no caminho de volta, então use a cura entre as lutas se precisar.'],
  ['g','Hell on Earth','Inferno na Terra','Defeat Blackheart and finish the story.','Derrote Blackheart e termine a história.','boss-blackheart',['STORY'],
    'Espere Blackheart bater com a mão no chão e ataque a joia no dorso. A corrente derruba a cabeça quando a joia quebra. Aproveite para encaixar combos na cabeça e repita. Salte a onda do golpe com as duas mãos e fique atento quando a arena encolher. Salve depois do resultado final.'],
  ['b','Breaking the Surface','De Volta à Superfície','Clear Back to the Surface.','Conclua Back to the Surface.','chapter-surface',['UNMISSABLE'],
    'A Earth Soul dá à moto o salto duplo. No primeiro vão largo, faça o segundo salto depois de deixar a borda. Continue alternando entre saltar as aberturas e deslizar sob as barreiras baixas.'],
  ['b','Last Call','Última Rodada','Clear Bar Fight.','Conclua Bar Fight.','chapter-bar',['UNMISSABLE'],
    'Quando um Demon Biker levantar a guarda, espere o contra-ataque e bloqueie antes de devolver o golpe. Na área seguinte, priorize os Fire Spitters e use Link Charge se ficar cercado pelo Earth Elemental e pelos inimigos menores.'],
  ['b','Carnival of Souls','Parque das Almas','Clear All the Fun of the Fair.','Conclua All the Fun of the Fair.','chapter-fair',['UNMISSABLE'],
    'O parque começa após a luta contra Scarecrow. Atravesse as atrações e avance após limpar as arenas que fecharem com Soul Barriers. Se a câmera esconder o caminho, pause e abra Map para localizar a saída.'],
  ['b','Highway 666','Rodovia 666','Clear Route 666.','Conclua Route 666.','chapter-route',['UNMISSABLE'],
    'Use tiros para limpar a frente da moto e reserve a corrente para quem emparelhar. Nas sequências de obstáculos, alinhe a moto para a próxima abertura logo depois de cada salto ou deslize. O vídeo começa na entrada da fase.'],
  ['b','The Last Ascent','A Última Subida','Clear The Summit.','Conclua The Summit.','chapter-summit',['UNMISSABLE'],
    'É a última fase a pé antes de Blackheart. Alterne golpes para manter o medidor alto nas arenas e guarde Link Charge para quando vierem vários inimigos de uma vez. Confirme suas compras e salve no resultado antes de avançar para Hell on Earth.'],
  ['b','Baptism by Fire','Batismo pelo Fogo','Clear the first Hell Cycle stage, Hell’s Highway.','Conclua Hell’s Highway, a primeira fase de Hell Cycle.','bike',['UNMISSABLE'],
    'Use R1 para acelerar e ✕ para saltar. Use ○ para disparar Hellshot e □ ou △ para a corrente à esquerda ou à direita. Observe a pista à frente antes de acelerar em direção às rampas.'],
  ['b','Through the Underpass','Pelo Túnel','Clear Ride Like the Wind.','Conclua Ride Like the Wind.','bike-fast',['UNMISSABLE'],
    'No trecho pelo túnel, guarde o salto para os vãos e use Power Down para deslizar sob obstáculos baixos. Contra alvos à distância, continue atirando enquanto prepara a linha para o próximo obstáculo.'],
  ['b','Tools of Vengeance','Ferramentas da Vingança','Buy a new combat move with Demon Souls.','Compre um novo golpe de combate com Demon Souls.','soul',['SIDE QUEST'],
    'Abra Upgrades pelo menu de pausa em uma fase a pé. Compre um movimento de combate como Plasma Shotgun assim que aparecer. Uma melhoria de barra de vida tem seu próprio troféu.'],
  ['b','From the Longbox','Direto dos Quadrinhos','Purchase any comic in Upgrades.','Compre qualquer quadrinho em Upgrades.','comic',['COLLECTABLE'],
    'Reserve Demon Souls para pelo menos um quadrinho. A compra é feita em Upgrades. Você pode conferir o quadrinho em Extras no menu principal depois de salvar.'],
  ['s','Beyond the Credits','Além dos Créditos','Purchase an artwork gallery or a movie in Upgrades.','Compre uma galeria de arte ou um vídeo em Upgrades.','film',['COLLECTABLE'],
    'Compre um item de Artwork ou de Movies. Um único item basta. Salve para conservar a compra e confira o conteúdo pelo menu Extras.'],
  ['s','Daywalker','Caminhante Diurno','Play a level as Blade.','Jogue uma fase como Blade.','skin-blade',['SIDE QUEST'],
    'Blade fica disponível após o primeiro final no Easy ou Normal. Selecione-o entre os personagens liberados e entre na primeira fase a pé para testar os ataques de espada. Você pode voltar ao menu depois.'],
  ['b','Rider of Tomorrow','Motoqueiro do Amanhã','Play a level as Ghost Rider 2099.','Jogue uma fase como Ghost Rider 2099.','skin-2099',['SIDE QUEST'],
    'Salve a campanha concluída e escolha Ghost Rider 2099 ao iniciar uma nova partida. Use um slot separado caso queira manter o save anterior para as compras.'],
  ['b','Ultimate Inferno','Inferno Supremo','Play a level with Ultimate Ghost Rider active.','Jogue uma fase com Ultimate Ghost Rider ativo.','skin-ultimate',['SIDE QUEST'],
    'Após o primeiro final, procure Ultimate Ghost Rider nas opções de Cheats em Extras. Ative-o e entre em uma fase. Desative a opção ao terminar o teste se quiser jogar a campanha no Extreme com as configurações normais.'],
  ['b','Ride for Revenge','Pilotando por Vingança','Play a level as Vengeance.','Jogue uma fase como Vengeance.','skin-vengeance',['SIDE QUEST'],
    'O rival da fase 4 fica jogável depois do primeiro final no PS2. Inicie uma partida com ele e registre o teste no checklist de personagens.'],
  ['s','Old School','Velha Guarda','Play a level as Classic Ghost Rider.','Jogue uma fase como Classic Ghost Rider.','skin-classic',['DIFFICULTY SPECIFIC'],
    'Termine Extreme e salve o resultado. Volte ao menu, selecione Classic Ghost Rider entre os personagens disponíveis e entre na primeira fase. Esse teste pode ser feito em uma dificuldade mais baixa.'],
  ['g','Extreme Judgment','Julgamento Extremo','Finish the story on Extreme.','Termine a história na dificuldade Extreme.','extreme',['DIFFICULTY SPECIFIC'],
    'Depois de fechar Easy ou Normal, inicie Extreme em um slot separado. Use bloqueio nos golpes comuns e esquiva ou salto nas ondas de choque. Compre vida e bons golpes de área conforme o novo save permitir. Nas arenas com escudos, preserve inimigos comuns suficientes para elevar o medidor de estilo.'],
  ['b','A Longer Fuse','Fôlego Infernal','Buy a Health upgrade.','Compre uma melhoria de Health.','health',['SIDE QUEST'],
    'Em Upgrades, procure Health e compre um nível. Essa compra aumenta a capacidade da barra. Use-a cedo para ter margem nas lutas contra Terrorsmith e nas arenas com várias ondas.'],
  ['s','Fully Charged','Carga Completa','Max out Health and Spirit upgrades.','Compre todos os níveis de Health e Spirit.','spirit',['GRIND'],
    'Concentre as compras de Health e Spirit em um único save. Confira as duas linhas em Upgrades e marque o troféu somente quando ambas estiverem no máximo. Use os bônus de fim de fase para cobrir o que faltar.'],
  ['g','Master of Hellfire','Mestre do Fogo Infernal','Buy all combat moves and offensive upgrades in a single save.','Compre todos os golpes e melhorias ofensivas num mesmo save.','chain',['GRIND'],
    'Compre os combos a pé e os aprimoramentos ofensivos de Shotgun, Link Charge e Bike Hellshot que aparecerem em Upgrades. Confira o menu antes de Blackheart. Vida, Spirit e itens da galeria têm troféus próprios.'],
];

const grTrophyRecords = grTrophyData.map(([tier,title,portuguese,english,description,art,tags,walkthrough])=>({tier,title,portuguese,english,description,art,tags,walkthrough}));

const grTrophyOrder = [
  0,1,18,16,27,2,3,4,11,5,6,7,12,17,8,13,14,9,15,10,
  19,20,28,29,21,22,24,23,26,25,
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
  return `<span class="sh4-trophy-art gr-trophy-art" data-art="${art}"><img src="assets/gr-trophy-art/${art}.webp" alt="" loading="lazy"></span>`;
}

const grTrophyListText = {
  en: grTrophyRecords.map(({english}) => english),
  pt: grTrophyRecords.map(({portuguese}) => portuguese),
  secrets: [8,10,23,25],
};

const grLongplay = '5KQhDJmTvSk';
const grChapterTimes = [
  192,798,1013,1505,1746,2406,2668,3189,3450,3910,4319,4927,5134,5660,5787,
  6221,6436,6658,6757,7507,7614,7997,8104,8649,8900,9838,10099,10678,10899,11149,
];
const grChapterVideo = chapter => `https://www.youtube.com/watch?v=${grLongplay}&amp;t=${grChapterTimes[chapter-1]}s`;
const grTrophyVideos = Object.fromEntries([
  [1,1],[3,4],[4,7],[5,10],[6,13],[7,16],[8,24],[9,27],[10,30],[14,26],[16,2],[17,22],
].map(([id,chapter]) => [id,{
  id:grLongplay,start:grChapterTimes[chapter-1],title:grChapters[chapter-1][0],credit:'Riptide Longplays (PS2)',
}]));
grTrophyVideos[21] = {id:grLongplay,start:13446,title:'Blade em ação',credit:'Riptide Longplays (PS2)'};
grTrophyVideos[25] = {id:'NWYEM_sNuTs',title:'Personagens desbloqueáveis do PS2',credit:'AcidGlow'};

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

const grTrophyGroups = ['STORY','UNMISSABLE','SIDE QUEST','COLLECTABLE','GRIND','DIFFICULTY SPECIFIC']
  .map(label => [label,grTrophyOrder.filter(i => grTrophyRecords[i].tags.includes(label))]);

const grRoadmap = [
  ['First Playthrough: From Hell to the Desert',
    'Comece no Easy para liberar Extreme. Nas fases 1–10, compre Health e um golpe de área cedo. Teste salto, Hellshot e corrente assim que pegar a moto. Aprenda a subir o medidor alternando ataques antes dos primeiros escudos. Salve ao fim de Lightning Strikes.',
    [1,18,16,27,2,3,4,11,5]],
  ['First Playthrough: The Facility, the City and the Carnival',
    'Nas fases 11–30, aperfeiçoe a esquiva e use a escopeta nos inimigos que podem ser atordoados. Faça todas as compras pretendidas na mesma campanha. Confira Upgrades antes de Hell on Earth e salve o resultado para liberar os extras.',
    [6,7,12,17,8,13,14,9,15,19,20,28,29,10]],
  ['Character Unlocks',
    'Depois do primeiro final, teste Blade, Ghost Rider 2099 e Vengeance numa fase a pé. Ultimate Ghost Rider fica no menu de Cheats. Preserve o save da primeira campanha para consultar as compras.',
    [21,22,24,23]],
  ['Second Playthrough: Extreme',
    'Comece Extreme em outro slot. Na primeira metade, compre vida e combos de área. Nas fases finais, prepare a barra de estilo antes de atacar inimigos protegidos e reserve Spirit para a escopeta ou Retribution. Salve o final e entre numa fase com Classic Ghost Rider para fechar a lista.',
    [26,25,0]],
];

const grChecklists = {
  10: ['As 30 fases', grChapters.map(([name,boss],i) => `${i+1}. ${name}${boss?` (chefe: ${boss})`:''}`)],
  25: ['Personagens e extras testados', ['Blade','Ghost Rider 2099','Ultimate Ghost Rider','Vengeance','Classic Ghost Rider']],
  28: ['Melhorias de atributos', ['Health no máximo','Spirit no máximo']],
  29: ['Compras de combate', ['Combos a pé','Shotgun','Link Charge','Bike Hellshot']],
  combat: ['Prática de combate', ['Finalize um inimigo com Penance Stare durante Retribution','Use Link Charge com a barra cheia','Quebre um escudo com o estilo em Brutal ou acima','Receba VENGEANCE! como RANK no resultado de uma fase']],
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
    <div class="guide-intro"><p>Lista de troféus criada para Ghost Rider de PlayStation 2 (2007). Comece no Easy ou Normal, salve após Blackheart e separe um slot para Extreme. A estimativa inclui duas campanhas, os testes dos personagens e as compras. Confirme os gastos antes do final de uma campanha para não depender de selecionar fases já concluídas.</p></div>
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
    <div class="guide-intro">
      <h3 lang="en">Combat &amp; Hell Cycle</h3>
      <p><strong>Estilo e escudos.</strong> Varie ataques de corrente (□), golpes fortes (△) e ataques aéreos. Bloqueie com R1. Nas arenas com escudo, monte o combo nos inimigos comuns antes de atacar o protegido. Alguns encontros pedem Brutal e outros pedem Vengeance. Use Select para provocar quando tiver espaço. Para praticar o Rank Vengeance, tente o duelo contra Vengeance da fase 4, que é curto e dá margem para manter o ritmo dos disparos.</p>
      <p><strong>Spirit e Link Charge.</strong> A escopeta (R2) e Retribution (L1) usam Spirit. Durante Retribution, aproxime-se e aperte ○ para executar Penance Stare e gastar o restante da barra. Link Charge (L2) tem uma barra própria, preenchida com a energia que os inimigos deixam.</p>
      <p><strong>Moto.</strong> Acelere com R1, salte com ✕ e use Power Down para passar por baixo de obstáculos. A Earth Soul libera o salto duplo. Depois da Water Soul, siga as rotas demarcadas sobre a água.</p>
      ${grChecklist('combat')}
    </div>
    <div class="guide-intro"><h3 lang="en">Level &amp; Boss Video Index</h3></div>
    <div class="guide-intro sh4-endings"><table lang="en">
      <thead><tr><th scope="col">#</th><th scope="col">Level</th><th scope="col">Boss</th><th scope="col">Video</th></tr></thead>
      <tbody>${grChapters.map(([name,boss],i) => `<tr><th scope="row">${i+1}</th><td>${esc(name)}</td><td>${esc(boss||'—')}</td><td><a href="${grChapterVideo(i+1)}" target="_blank" rel="noopener" aria-label="Watch ${esc(name)}">Watch</a></td></tr>`).join('')}</tbody>
    </table></div>
    <div class="guide-intro">
      <p><a href="https://www.videogamemanual.com/PS2/Ghost%20Rider%20%28USA%29.pdf" target="_blank" rel="noopener">Manual do PS2</a> · <a href="https://gamefaqs.gamespot.com/ps2/929131-ghost-rider/faqs/47403" target="_blank" rel="noopener">Guia de Violet_Shadow</a> · <a href="https://www.cheatcc.com/articles/ghost-rider-cheats-codes-cheat-codes-walkthrough-guide-faq-unlockables-for-playstation-2-ps2-psx2/" target="_blank" rel="noopener">Desbloqueios da versão PS2</a></p>
    </div>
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
    <div class="crumb">${guide?'<a href="#guide-catalog" data-page="guide-catalog">Guides</a>':'<a href="#games" data-page="games">Games</a>'} ❯ ${game.name}${guide?' ❯ Trophy Guide':''}</div>
    <div class="tabs"><button ${grTrophyRoute} class="${guide?'':'active'}">Trophies</button><button ${game.route} class="${guide?'active':''}">Trophy Guide</button></div>
  </div>
  <div class="gamegrid ${guide?'guide-layout sh4-guide-layout':''}">
    <div class="sh4-main">
      ${guide?grGuideContent(earned):gameGuideShortcut('gr')}
      <section class="guidebox">
        <h2 class="heading">${guide?'Trophy Details':game.name+' · Trophies'}</h2>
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
