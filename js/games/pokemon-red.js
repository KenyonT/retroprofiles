// Pokémon Red (Game Boy, 1998). Trophy IDs are positions in this list.
const predGyms = [
  ['Boulder Badge','Insígnia da Rocha','Brock','Pewter','Bulbasaur e Squirtle têm vantagem contra Geodude e Onix. Com Charmander, use Ember contra a baixa Special deles.',2351],
  ['Cascade Badge','Insígnia da Cascata','Misty','Cerulean','Leve ataques de Planta ou Elétricos. O Starmie de Misty é nível 21. Se precisar, enfrente primeiro os treinadores da Route 24.',9573],
  ['Thunder Badge','Insígnia do Trovão','Lt. Surge','Vermilion','Corte a árvore com Cut. Após achar o primeiro interruptor, tente uma lata vizinha para o segundo. Diglett tem imunidade aos ataques Elétricos.',10147],
  ['Rainbow Badge','Insígnia do Arco-Íris','Erika','Celadon','Use Cut para alcançar a entrada. Fogo, Voador e Psíquico ajudam contra o time de Planta e Veneno.'],
  ['Soul Badge','Insígnia da Alma','Koga','Fuchsia','Passe pelo labirinto de paredes invisíveis. Use golpes de Terra ou Psíquico contra o time de Veneno e leve Antidote.'],
  ['Marsh Badge','Insígnia do Pântano','Sabrina','Saffron','Resolva Silph Co. para liberar o ginásio. Use atacantes físicos contra a Defesa baixa de Alakazam. A interação de Fantasma contra Psychic da primeira geração é bugada.'],
  ['Volcano Badge','Insígnia do Vulcão','Blaine','Cinnabar','Pegue a Secret Key no subsolo da Pokémon Mansion. Leve Surf e use as perguntas do ginásio para poupar recursos se quiser.'],
  ['Earth Badge','Insígnia da Terra','Giovanni','Viridian','Volte a Viridian com as outras sete insígnias. Surf ou um bom golpe de Planta ajuda contra a maior parte da equipe de Giovanni.'],
];

const predTrophyData = [
  ['p','Kanto Master','Mestre de Kanto','Earn all other trophies.','Obtenha todos os demais troféus.','pokeball-gold',[],
    'Marque os outros 23 troféus do set. A platina é registrada automaticamente pelo RetroProfiles.'],
  ['b','The First Partner','O Primeiro Parceiro','Choose your first Pokémon in Professor Oak’s lab.','Escolha seu primeiro Pokémon no laboratório do Professor Oak.','starter',['UNMISSABLE'],
    'Tente sair de Pallet Town pelo norte e Oak o levará ao laboratório. Escolha Bulbasaur, Charmander ou Squirtle. Qualquer um serve para este set.'],
  ...predGyms.map(([title,pt,leader,city,tip],i)=>[
    i===7?'s':'b',title,pt,`Defeat ${leader} in ${city} Gym.`,`Derrote ${leader} no ginásio de ${city}.`,`badge-${i+1}`,['STORY'],tip,
  ]),
  ['b','All Aboard','Todos a Bordo','Receive HM01 Cut from the S.S. Anne captain.','Receba o HM01 Cut do capitão do S.S. Anne.','ship',['UNMISSABLE'],
    'Ajude Bill na Route 25 para ganhar o S.S. Ticket. No navio em Vermilion, vença o rival e fale com o capitão após subir a escada. Recolha os itens que quiser antes de sair, pois o navio parte depois de Cut.'],
  ['b','Under the Game Corner','Sob o Game Corner','Defeat Giovanni in the Rocket Hideout and take the Silph Scope.','Derrote Giovanni no esconderijo Rocket e pegue o Silph Scope.','rocket',['STORY'],
    'Em Celadon, vença o Rocket diante do pôster e mexa nele para abrir a escada secreta. Recolha a Lift Key deixada por um Rocket no B4F e use o elevador para chegar ao lado de Giovanni.'],
  ['b','Lay the Ghost to Rest','Descanse em Paz','Rescue Mr. Fuji in Pokémon Tower.','Resgate o Sr. Fuji na Pokémon Tower.','ghost',['STORY'],
    'Com Silph Scope, suba a torre de Lavender. Derrote o fantasma de Marowak e os Rockets no último andar. Fale com Fuji e receba a Poké Flute na casa dele.'],
  ['b','Wake Up!','Acorda!','Wake a Snorlax with the Poké Flute.','Acorde um Snorlax com a Poké Flute.','snorlax',['UNMISSABLE'],
    'Use a Poké Flute junto a um dos Snorlax nas Routes 12 e 16. Salve antes se quiser capturá-lo. Acordá-lo já cumpre o troféu e abre caminho para Fuchsia.'],
  ['s','Silph Showdown','Duelo na Silph','Defeat Giovanni in Silph Co. and receive the Master Ball.','Derrote Giovanni na Silph Co. e receba a Master Ball.','master-ball',['STORY'],
    'Compre uma bebida na cobertura da loja de Celadon para entrar em Saffron passando pelo guarda. Na Silph Co., pegue a Card Key no 5F e use o portal do 3F que leva ao 7F. Vença o rival, pegue Lapras e vá ao 11F. Após vencer Giovanni, fale com o presidente.'],
  ['g','Indigo Champion','Campeão de Indigo','Defeat the Elite Four and the Champion.','Derrote a Elite Four e o Campeão.','hall-of-fame',['STORY'],
    'Leve Strength a Victory Road e abasteça-se de cura em Indigo Plateau. Use Elétrico contra boa parte do time de Lorelei, Psíquico contra Agatha e Gelo contra os dragões de Lance. O Campeão é seu rival.'],
  ['s','Hidden Machines','Máquinas Ocultas','Obtain all five HMs.','Obtenha os cinco HMs.','hm',['COLLECTABLE'],
    'O Game Boy tem cinco HMs. Use o checklist para reunir Cut, Fly, Surf, Strength e Flash. Pegue Surf e os Gold Teeth na mesma visita à Safari Zone para poupar passos e taxas.'],
  ['b','Jurassic Revival','Fóssil Revivido','Revive a fossil or Old Amber at Cinnabar Lab.','Reviva um fóssil ou o Old Amber no laboratório de Cinnabar.','lab',['SIDE QUEST'],
    'Leve o fóssil escolhido em Mt. Moon ou o Old Amber do museu de Pewter ao cientista no laboratório de Cinnabar. Saia do prédio e entre de novo para receber o Pokémon.'],
  ['s','Frozen Wings','Asas Congeladas','Catch Articuno.','Capture Articuno.','articuno',['COLLECTABLE','MISSABLE'],
    'Nas Seafoam Islands, use Strength para empurrar os blocos pelos buracos e interromper a correnteza no fundo. Use Surf até Articuno, nível 50. Salve antes do encontro.'],
  ['s','Thunder Wings','Asas do Trovão','Catch Zapdos.','Capture Zapdos.','zapdos',['COLLECTABLE','MISSABLE'],
    'Use Surf no rio da Route 10, ao norte da entrada de Rock Tunnel, até a Power Plant. Zapdos, nível 50, fica perto da saída. Salve antes do encontro.'],
  ['s','Fire Wings','Asas de Fogo','Catch Moltres.','Capture Moltres.','moltres',['COLLECTABLE','MISSABLE'],
    'Procure Moltres no 2F de Victory Road. Leve Strength para os blocos. O pássaro está no nível 50. Salve antes da batalha.'],
  ['g','The Unknown Dungeon','A Caverna Desconhecida','Catch Mewtwo.','Capture Mewtwo.','mewtwo',['COLLECTABLE','MISSABLE'],
    'Depois da Liga, suba a ponte de Cerulean até a Route 24 e surfe para o sul pelo rio. Mewtwo está no B1F, nível 70. A Master Ball da Silph é a opção mais simples.'],
  ['b','Gift of Lapras','Presente de Lapras','Receive Lapras at Silph Co.','Receba Lapras na Silph Co.','lapras',['SIDE QUEST'],
    'Após vencer o rival no 7F da Silph, fale com o funcionário no mesmo cômodo. Se a equipe estiver cheia, abra espaço para receber Lapras.'],
  ['b','Evolution Gift','Presente Evolutivo','Obtain Eevee in Celadon Mansion.','Obtenha Eevee na Celadon Mansion.','eevee',['SIDE QUEST'],
    'Acesse a mansão de Celadon pela entrada dos fundos, suba as escadas e pegue a Poké Ball de Eevee na sala do terraço.'],
];

const predTrophyRoute = 'data-page="pred-trophies"';
const pokemonRed = {
  id:'pred',name:'Pokémon Red',title:'Pokémon Red Trophy Guide',
  platform:'GB',platformName:'Game Boy',year:1998,
  route:'data-page="pred-guide"',hash:'pred-guide',coverPath:'assets/covers/pokemon-red-cover.webp',
  cover:()=>`<div class="cover pfr-cover"><img src="${pokemonRed.coverPath}" alt=""></div>`,
  difficulty:'3/10',playthroughs:1,hours:25,
  storageKey:'retroprofiles-pred-v1',
  trophies:predTrophyData.map(([tier,title,,,description,,,tip])=>[tier,title,description,tip]),
};

const predTrophyListText = {
  en:predTrophyData.map(([, , ,english])=>english),
  pt:predTrophyData.map(([, ,title])=>title),
  secrets:[21],
};
function predTrophyBadge(i) {
  return pokemonTrophyArt(predTrophyData[i][5]);
}

function predProgress() {
  let saved;
  try { saved=JSON.parse(localStorage.getItem(pokemonRed.storageKey)); } catch {}
  const done=new Set(Array.isArray(saved)?saved.filter(i=>Number.isInteger(i)&&i>0&&i<pokemonRed.trophies.length):[]);
  if(done.size===pokemonRed.trophies.length-1)done.add(0);
  return done;
}

function predListEntry() {
  return `<div class="entry">${pokemonRed.cover()}<div class="entrytext"><a href="#pred-trophies" ${predTrophyRoute}>${pokemonRed.name}</a><br><span class="platform">GB</span></div>${guideTrophySummary(pokemonRed.trophies)}</div>`;
}

const predRoadmap = [
  ['Pallet, Pewter & Vermilion','Escolha um inicial, chegue a Cerulean por Mt. Moon, ajude Bill e pegue Cut no S.S. Anne.',[1,2,3,10,4]],
  ['Celadon, Lavender & Fuchsia','Pegue Eevee e Silph Scope em Celadon. Resgate Fuji, acorde Snorlax, pegue Surf e os Gold Teeth no Safari e vença Koga.',[23,5,11,12,13,6]],
  ['Saffron to Indigo Plateau','Leve uma bebida ao guarda, resolva Silph Co. e pegue Lapras. Capture os pássaros pelo caminho e siga de Cinnabar para Viridian e a Liga.',[14,22,7,19,18,17,8,9,16,20,15]],
  ['Cerulean Cave','Volte a Cerulean após a Liga e use Surf para entrar na caverna de Mewtwo.',[21,0]],
];
const predOrder=[0,...predRoadmap.flatMap(([, ,ids])=>ids).filter(i=>i>0)];
const predTags=['STORY','UNMISSABLE','MISSABLE','COLLECTABLE','SIDE QUEST'];
const predHms=[
  'HM01 Cut · Capitão do S.S. Anne.',
  'HM02 Fly · Casa na Route 16, atrás da árvore cortável perto de Celadon.',
  'HM03 Surf · Secret House, em Area 3 da Safari Zone.',
  'HM04 Strength · Entregue os Gold Teeth da Safari Zone ao Warden em Fuchsia.',
  'HM05 Flash · Assistente de Oak no portão da Route 2, com 10 espécies capturadas.',
];
const predVideoStarts = {
  ...Object.fromEntries(predGyms.slice(0,3).map((gym,i)=>[i+2,gym[5]])),
  10:7782,12:17235,18:26315,19:25752,21:32786,
};

function predLink(i) {
  const [tier,name]=pokemonRed.trophies[i];
  return `<a class="${tier}" href="#pred-trophy-${i}">${cup(tier,true)}${esc(name)}</a>`;
}

function predGuide(earned) {
  return `<section class="guidebox" id="pred-overview">
    <h2 class="heading">Overview</h2>${guideOverviewMetrics(pokemonRed)}
    <div class="guide-tags">${predTags.map(tag=>`<div class="guide-tagrow">${guideTagBadge(tag)}<div>${predOrder.filter(i=>predTrophyData[i][6].includes(tag)).map(predLink).join('')}</div></div>`).join('')}</div>
    <div class="guide-intro" lang="pt-BR"><p>Set personalizado para Pokémon Red de Game Boy, com tempo estimado. Uma campanha solo cobre os 24 troféus. Salve antes dos lendários e guarde a Master Ball para Mewtwo.</p></div>
  </section>
  <section class="guidebox" id="pred-roadmap">
    <h2 class="heading">Roadmap</h2>${predRoadmap.map(([title,tip,ids],stage)=>`<section class="guide-stage">
    <h2>Stage ${stage+1}: ${esc(title)}</h2><p lang="pt-BR">${esc(tip)}</p>
    <div class="guide-cards">${ids.map(i=>`<div class="guide-card ${earned.has(i)?'earned':''}">${predTrophyBadge(i)}<a href="#pred-trophy-${i}">${esc(pokemonRed.trophies[i][1])}<small>${esc(pokemonRed.trophies[i][2])}</small></a></div>`).join('')}</div></section>`).join('')}
    <p class="guide-intro"><a href="https://bulbapedia.bulbagarden.net/wiki/Walkthrough:Pokémon_Red_and_Blue" target="_blank" rel="noopener">Detonado da versão de Game Boy</a></p>
  </section>`;
}

function predHmChecklist() {
  const key='retroprofiles-pred-guide-v1';
  let saved=[];
  try { saved=JSON.parse(localStorage.getItem(key)||'[]'); } catch {}
  return `<details class="guide-checklist"><summary>Onde pegar os cinco HMs</summary>${predHms.map((hint,i)=>`<label class="guide-check"><input type="checkbox" data-pred-hm="${i}" ${Array.isArray(saved)&&saved.includes(i)?'checked':''}> ${esc(hint)}</label>`).join('')}</details>`;
}

function renderPokemonRed(main) {
  const guide=page==='pred-guide';
  const earned=predProgress();
  const total=pokemonRed.trophies.length;
  const pct=Math.floor(100*earned.size/total);
  $('stats').innerHTML=[[1,'Game owners (local)'],['—','Recent players'],[Number(earned.has(0)),'Platinum achievers (local)'],[pct+'%','Your completion'],[earned.size,'Trophies earned (local)'],[Number(earned.has(0)),'100% completed (local)']]
    .map(([value,label])=>`<div class="stat"><b>${value}</b><small>${label}</small></div>`).join('');
  const rows=predOrder.map(i=>{
    const [tier,title,description,tip]=pokemonRed.trophies[i];
    const header=`<div class="icon sh4-trophy-icon">${predTrophyBadge(i)}</div><div class="entrytext">${guide?`<h3>${esc(title)}</h3>`:`<b>${esc(title)}</b>`}<p>${esc(description)}</p></div>
      ${guide?'':'<div class="rarity">—<small>No rarity data</small></div>'}
      <button type="button" class="tierbutton" data-pred-i="${i}" ${i===0?'disabled':''}>${cup(tier)}<small>${earned.has(i)?'Earned':i===0?'Auto':'Mark'}</small></button>`;
    const row=`<div ${guide?'':`id="pred-trophy-${i}"`} class="trophy ${guide?'sh4-guide-trophy':''} ${earned.has(i)?'earned':''}" data-trophy-tier="${tier}">${header}</div>`;
    if(!guide)return row;
    const start=predVideoStarts[i];
    return `<article id="pred-trophy-${i}" class="guide-detail sh4-guide-entry" tabindex="-1">${row}
      <p class="sh4-trophy-walkthrough" lang="pt-BR">${esc(tip)}</p>
      ${i===16?predHmChecklist():''}
      ${start?guideVideo({id:'V6yBLNGIeBQ',title,start,credit:'LongplayArchive'}):''}</article>`;
  }).join('');
  main.innerHTML=`<div class="gamebar"><div class="crumb">${guide?'<a href="#guide-catalog" data-page="guide-catalog">Guides</a>':'<a href="#games" data-page="games">Games</a>'} ❯ Pokémon Red</div>
    <div class="tabs"><button ${predTrophyRoute} class="${guide?'':'active'}">Trophies</button><button ${pokemonRed.route} class="${guide?'active':''}">Trophy Guide</button></div>
    </div><div class="gamegrid ${guide?'guide-layout sh4-guide-layout':''}"><div class="sh4-main">
    ${guide?predGuide(earned):gameGuideShortcut('pred')}
    <section class="guidebox"><h2 class="heading">${guide?'Trophy Details':'Pokémon Red · Trophies'}</h2>
      ${guide?'':`<div class="tools"><input id="pred-search" type="search" aria-label="Search trophies" placeholder="Search trophies">
       <select id="pred-filter" aria-label="Filter trophies"><option value="all">All trophies</option><option value="earned">Earned</option><option value="locked">Unearned</option><option value="p">Platinum</option><option value="g">Gold</option><option value="s">Silver</option><option value="b">Bronze</option></select></div>`}
      <div id="${guide?'pred-guide-list':'pred-list'}">${rows}</div>
      ${guide?'':'<div id="pred-trophy-empty" class="empty" role="status" hidden>No trophies found.</div>'}
    </section></div>${gameSidebar('pred',earned,pokemonRed.trophies)}</div>`;
  if(!guide)return;
  main.querySelectorAll('a[href^="#pred-trophy-"]').forEach(link=>{
    link.onclick=event=>{
      const target=$(link.hash.slice(1));
      if(!target)return;
      event.preventDefault();
      target.focus({preventScroll:true});
      target.scrollIntoView({block:'start'});
    };
  });
  const hms=Array.from(main.querySelectorAll('[data-pred-hm]'));
  hms.forEach(input=>{input.onchange=()=>localStorage.setItem('retroprofiles-pred-guide-v1',JSON.stringify(hms.filter(box=>box.checked).map(box=>Number(box.dataset.predHm))));});
}

function togglePredTrophy(button) {
  const i=Number(button.dataset.predI);
  if(!Number.isInteger(i)||i<=0||i>=pokemonRed.trophies.length)return;
  const earned=predProgress();
  if(!earned.delete(i))earned.add(i);
  localStorage.setItem(pokemonRed.storageKey,JSON.stringify([...earned].filter(id=>id>0)));
  render();
  $('main').querySelector(`[data-pred-i="${i}"]`)?.focus({preventScroll:true});
}
