// Pokémon FireRed (GBA, 2004) — custom trophy list and guide.
const pfrGyms = [
  ['Brock','Pewter City','Rock','Boulder Badge'],
  ['Misty','Cerulean City','Water','Cascade Badge'],
  ['Lt. Surge','Vermilion City','Electric','Thunder Badge'],
  ['Erika','Celadon City','Grass','Rainbow Badge'],
  ['Koga','Fuchsia City','Poison','Soul Badge'],
  ['Sabrina','Saffron City','Psychic','Marsh Badge'],
  ['Blaine','Cinnabar Island','Fire','Volcano Badge'],
  ['Giovanni','Viridian City','Ground','Earth Badge'],
];

const pfrGymTip = (n, extra = '') => {
  const [leader,city,type,badge] = pfrGyms[n];
  return `${leader} é o líder de ginásio de ${city} e usa Pokémon do tipo ${type}. Vencê-lo dá a ${badge}. Leve Pokémon com vantagem de tipo, cure o time antes de entrar e enfrente os treinadores do ginásio para ganhar experiência.${extra ? ' ' + extra : ''}`;
};

const pfrTrophyData = [
  ['p','Pokémon Master','Mestre Pokémon','Earn every other trophy.','Obtenha todos os outros troféus.','pokeball-gold',[],
    'Marque os outros troféus conforme cumprir cada objetivo. A platina é liberada automaticamente pelo RetroProfiles.'],
  ['b','A New Journey','Uma Nova Jornada','Choose your first Pokémon in Professor Oak’s lab.','Escolha seu primeiro Pokémon no laboratório do Professor Oak.','starter',['STORY'],
    'Em Pallet Town, escolha Bulbasaur, Charmander ou Squirtle. Bulbasaur e Squirtle facilitam os dois primeiros ginásios; Charmander é o mais difícil no começo.'],
  ['b','Boulder Badge','Insígnia da Rocha','Defeat Brock.','Derrote Brock.','badge-1',['STORY'],pfrGymTip(0,'Ataques de Água e Planta são super efetivos. Com Charmander, capture um Mankey ou um Nidoran antes.')],
  ['b','Cascade Badge','Insígnia da Cascata','Defeat Misty.','Derrote Misty.','badge-2',['STORY'],pfrGymTip(1,'O Starmie dela é forte: leve Pokémon Elétricos ou de Planta.')],
  ['b','Thunder Badge','Insígnia do Trovão','Defeat Lt. Surge.','Derrote Lt. Surge.','badge-3',['STORY'],pfrGymTip(2,'Para chegar a ele, resolva o enigma das latas de lixo com interruptores. Pokémon do tipo Terra são imunes aos golpes Elétricos.')],
  ['b','Rainbow Badge','Insígnia do Arco-Íris','Defeat Erika.','Derrote Erika.','badge-4',['STORY'],pfrGymTip(3)],
  ['b','Soul Badge','Insígnia da Alma','Defeat Koga.','Derrote Koga.','badge-5',['STORY'],pfrGymTip(4,'O ginásio tem paredes invisíveis. Pokémon Psíquicos e de Terra se dão bem aqui.')],
  ['b','Marsh Badge','Insígnia do Pântano','Defeat Sabrina.','Derrote Sabrina.','badge-6',['STORY'],pfrGymTip(5,'O ginásio é um labirinto de teletransportes. Ataques de Inseto e Fantasma ajudam contra os Psíquicos.')],
  ['b','Volcano Badge','Insígnia do Vulcão','Defeat Blaine.','Derrote Blaine.','badge-7',['STORY'],pfrGymTip(6,'Para abrir o ginásio, pegue a Secret Key na Pokémon Mansion. As perguntas do quiz abrem portas e evitam lutas.')],
  ['s','Earth Badge','Insígnia da Terra','Defeat Giovanni in the Viridian Gym.','Derrote Giovanni no ginásio de Viridian.','badge-8',['STORY'],pfrGymTip(7,'Ataques de Água e Planta são a melhor escolha.')],
  ['g','Hall of Fame','Hall da Fama','Defeat the Elite Four and the Champion.','Derrote a Elite Four e o Campeão.','hall-of-fame',['STORY'],
    'Depois das oito insígnias, atravesse a Victory Road e enfrente Lorelei (Gelo), Bruno (Lutador), Agatha (Fantasma) e Lance (Dragão) em sequência, sem voltar ao Centro Pokémon. O Campeão é o seu rival. Leve muitas Full Restores e um time por volta do nível 55 a 60.'],
  ['b','Fossil Hunter','Caçador de Fósseis','Take a fossil from Mt. Moon.','Pegue um fóssil em Mt. Moon.','fossil',['STORY'],
    'No fim de Mt. Moon, vença o Super Nerd e escolha o Dome Fossil (Kabuto) ou o Helix Fossil (Omanyte). O outro fica com ele.'],
  ['b','All Aboard','Todos a Bordo','Get HM01 Cut on the S.S. Anne.','Pegue o HM01 Cut no S.S. Anne.','ship',['STORY'],
    'Com o ingresso que Bill dá, entre no S.S. Anne em Vermilion. Vença o rival no navio e ajude o capitão enjoado para receber o Cut. O navio parte depois disso, então explore tudo antes de sair.'],
  ['b','Game Over, Rocket','Fim de Jogo, Rocket','Defeat Giovanni in the Rocket Hideout.','Derrote Giovanni no esconderijo da Equipe Rocket.','rocket',['STORY'],
    'O esconderijo fica debaixo do Game Corner de Celadon: o interruptor está atrás de um pôster. Os pisos giratórios exigem paciência. A Lift Key está com um Rocket nos andares de baixo. Vencer Giovanni dá o Silph Scope.'],
  ['b','Rest in Peace','Descanse em Paz','Rescue Mr. Fuji from the Pokémon Tower.','Resgate o Sr. Fuji da Pokémon Tower.','ghost',['STORY'],
    'Com o Silph Scope, suba a Pokémon Tower em Lavender Town, acalme o espírito da Marowak e resgate o Sr. Fuji no topo. Ele dá a Poké Flute.'],
  ['b','Wake Up!','Acorda!','Wake up a Snorlax with the Poké Flute.','Acorde um Snorlax com a Poké Flute.','snorlax',['STORY'],
    'Há dois Snorlax bloqueando o caminho, nas Rotas 12 e 16. Toque a Poké Flute perto deles. Salve antes: são únicos e vale a pena capturá-los.'],
  ['s','Silph Showdown','Duelo na Silph','Defeat Giovanni in Silph Co. and get the Master Ball.','Derrote Giovanni na Silph Co. e pegue a Master Ball.','master-ball',['STORY'],
    'A Card Key fica no 5º andar. Os teletransportes ligam os andares. Depois de Giovanni, o presidente da Silph dá a Master Ball. Guarde-a para Mewtwo.'],
  ['b','Gift of Lapras','Presente de Lapras','Receive Lapras in Silph Co.','Receba o Lapras na Silph Co.','lapras',['MISSABLE'],
    'No 7º andar da Silph Co., um funcionário dá um Lapras depois que você vence o rival. É um ótimo Pokémon para surfar e contra a Elite Four.'],
  ['b','Evolution Gift','Presente Evolutivo','Receive Eevee in Celadon Mansion.','Receba o Eevee na Celadon Mansion.','eevee',['COLLECTABLE'],
    'Entre pelos fundos da Celadon Mansion e suba as escadas até o último andar. A Poké Ball do Eevee fica num cômodo ali. As pedras de evolução estão à venda na Celadon Department Store.'],
  ['b','Dojo Master','Mestre do Dojô','Get Hitmonlee or Hitmonchan from the Fighting Dojo.','Pegue Hitmonlee ou Hitmonchan no Dojô de Saffron.','dojo',['MISSABLE'],
    'O Dojô fica ao lado do ginásio de Sabrina. Vença todos os lutadores e o Mestre Karatê para escolher Hitmonlee ou Hitmonchan. Só dá para levar um.'],
  ['b','Back to Life','De Volta à Vida','Revive a fossil at the Cinnabar Lab.','Reviva um fóssil no laboratório de Cinnabar.','lab',['COLLECTABLE'],
    'Leve o fóssil de Mt. Moon ou o Old Amber (do museu de Pewter) ao laboratório de Cinnabar. Saia, ande um pouco e volte para buscar o Pokémon.'],
  ['s','Hidden Machines','Máquinas Ocultas','Obtain all seven HMs.','Obtenha os sete HMs.','hm',['COLLECTABLE'],
    'Cut vem do capitão do S.S. Anne; Flash, do assistente do Oak na Rota 2 (com 10 espécies registradas); Fly, de uma casa na Rota 16; Surf e Strength, da Safari Zone; Rock Smash, do Ember Spa em One Island; Waterfall, de Lorelei na Icefall Cave de Four Island, no pós-jogo.'],
  ['s','Frozen Wings','Asas Congeladas','Catch Articuno.','Capture Articuno.','articuno',['COLLECTABLE'],
    'Articuno fica nas Seafoam Islands, entre Fuchsia e Cinnabar. Empurre as pedras com Strength para conter a correnteza. Ele está no nível 50: salve antes, reduza a vida e use Ultra Balls.'],
  ['s','Thunder Wings','Asas do Trovão','Catch Zapdos.','Capture Zapdos.','zapdos',['COLLECTABLE'],
    'Zapdos fica no fundo da Power Plant, que se alcança surfando a partir da Rota 10. Cuidado com os Electrode disfarçados de itens. Salve antes da luta.'],
  ['s','Fire Wings','Asas de Fogo','Catch Moltres.','Capture Moltres.','moltres',['COLLECTABLE'],
    'Moltres fica no topo do Mt. Ember em One Island, no pós-jogo. Precisa de Strength e Rock Smash para chegar lá. Salve antes da luta.'],
  ['g','The Strongest Pokémon','O Pokémon Mais Forte','Catch Mewtwo.','Capture Mewtwo.','mewtwo',['COLLECTABLE'],
    'A Cerulean Cave só abre depois que Celio recebe o Ruby e o Sapphire. Mewtwo está no fundo da caverna, no nível 70. Use a Master Ball ou leve muitas Ultra Balls e um Pokémon que adormeça ou paralise.'],
  ['b','National Pokédex','Pokédex Nacional','Get the National Pokédex from Professor Oak.','Receba a Pokédex Nacional do Professor Oak.','pokedex',['STORY'],
    'Depois do Hall da Fama e da primeira visita a One Island com Bill, registre pelo menos 60 espécies e fale com o Oak em Pallet Town. Isso libera o resto das Sevii Islands.'],
  ['b','Lost and Found','Achados e Perdidos','Rescue Lostelle in the Berry Forest.','Resgate a Lostelle na Berry Forest.','berry',['SIDE QUEST'],
    'A filha do dono da casa em Two Island se perde na Berry Forest de Three Island. Siga pela floresta até encontrá-la e vença o Hypno que a ameaça.'],
  ['b','Warehouse Raid','Invasão ao Depósito','Clear the Rocket Warehouse on Five Island.','Derrote a Equipe Rocket no depósito de Five Island.','warehouse',['STORY'],
    'Os Rockets restantes guardam o Sapphire roubado num depósito em Five Island. A senha da porta é revelada por Rockets espalhados por Five Island. Vença o cientista Gideon para recuperar a pedra.'],
  ['s','Network Online','Rede Ativada','Give the Ruby and the Sapphire to Celio.','Entregue o Ruby e o Sapphire ao Celio.','gems',['STORY'],
    'O Ruby fica no Mt. Ember (One Island) e o Sapphire, na Dotted Hole de Six Island, antes de ser roubado. Com as duas pedras, a máquina de rede de Celio passa a funcionar com Ruby, Sapphire e Emerald, e a Cerulean Cave abre.'],
  ['s','Rematch','Revanche','Defeat the Elite Four again after the Network Machine is online.','Derrote a Elite Four de novo com a máquina de rede ativada.','elite-rematch',['DIFFICULTY SPECIFIC'],
    'Depois do quest das pedras, a Elite Four volta com times mais fortes. Treine o time até perto do nível 70 a 75 e use o Vs. Seeker para treinar em revanches pelo mapa.'],
  ['b','Tower Climber','Escalador da Torre','Clear any Trainer Tower challenge on Seven Island.','Complete qualquer desafio da Trainer Tower em Seven Island.','tower',['MINIGAME'],
    'A Trainer Tower fica em Seven Island. Escolha um modo (simples, duplas, knockout ou mista) e suba os andares vencendo cada treinador até o topo.'],
  ['b','Safari Hunter','Caçador do Safari','Catch a Pokémon in the Safari Zone.','Capture um Pokémon na Safari Zone.','safari',['COLLECTABLE'],
    'A Safari Zone fica em Fuchsia City. Use iscas e pedras para controlar a fuga e jogue Safari Balls. Chansey, Kangaskhan, Tauros e Scyther são os mais procurados.'],
  ['s','Kanto Diploma','Diploma de Kanto','Complete the Kanto Pokédex and get the Diploma.','Complete a Pokédex de Kanto e receba o Diploma.','diploma',['COLLECTABLE','GRIND'],
    'Registre as 150 espécies de Kanto (Mew não conta) e fale com o game designer no último andar da Celadon Mansion. As exclusivas do LeafGreen, como Vulpix, Bellsprout e Slowpoke, só chegam por troca.'],
  ['g','Pokémon Professor','Professor Pokémon','Own 200 species in the National Pokédex.','Registre 200 espécies capturadas na Pokédex Nacional.','pokedex-gold',['COLLECTABLE','GRIND'],
    'Depois da Pokédex Nacional, as Sevii Islands têm várias espécies de Johto. Para chegar a 200, combine as capturas com trocas com LeafGreen, Ruby, Sapphire ou Emerald.'],
  ['s','Level 100','Nível 100','Raise a Pokémon to level 100.','Leve um Pokémon ao nível 100.','level-100',['GRIND'],
    'Use o Vs. Seeker para revanches com treinadores, enfrente a Elite Four repetidamente e use Rare Candies. A revanche da Elite Four dá muita experiência.'],
];

const pfrTrophyRecords = pfrTrophyData.map(([tier,title,portuguese,english,description,art,tags,walkthrough])=>({tier,title,portuguese,english,description,art,tags,walkthrough}));

const pfrTrophyOrder = [
  0,
  1,2,11,3,12,4,13,14,15,5,18,6,16,17,7,19,8,20,9,21,22,23,32,10,
  26,27,28,29,24,25,30,31,
  33,34,35,
];

const pokemonFireRed = {
  id: 'pfr',
  name: 'Pokémon FireRed',
  title: 'Pokémon FireRed Trophy Guide',
  platform: 'GBA',
  platformName: 'Game Boy Advance',
  route: 'data-page="pfr-guide"',
  hash: 'pokemon-firered-guide',
  coverPath: 'assets/covers/pokemon-firered-cover.webp',
  cover: () => `<div class="cover pfr-cover"><img src="${pokemonFireRed.coverPath}" alt=""></div>`,
  difficulty: '3/10',
  playthroughs: 1,
  hours: 60,
  storageKey: 'retroprofiles-pfr-v1',
  trophies: pfrTrophyRecords.map(({tier,title,description,walkthrough}) => [tier,title,description,walkthrough]),
};

const pfrTrophyRoute = 'data-page="pfr-trophies"';

function pfrTrophyBadge(i) {
  const {art} = pfrTrophyRecords[i];
  return `<span class="sh4-trophy-art pfr-trophy-art" data-art="${art}"><img src="assets/pfr-trophy-art/${art}.svg" alt="" loading="lazy"></span>`;
}

const pfrTrophyListText = {
  en: pfrTrophyRecords.map(({english}) => english),
  pt: pfrTrophyRecords.map(({portuguese}) => portuguese),
  secrets: [25,29],
};

const pfrTrophyVideos = {
  10: {id:'M9qoXyQ2tZ4',title:'Elite Four e Campeão',credit:'Mixeli'},
  30: {id:'cUhjF3m5ie8',title:'Revanche da Elite Four e do Campeão',credit:'Mixeli'},
  16: {id:'CiMavWOOOFM',title:'Todas as batalhas contra Giovanni',credit:'Mixeli'},
  14: {id:'WyQrCLw1ppo',title:'Pokémon Tower e Poké Flute',credit:'Tuto Tutorial'},
  15: {id:'4e-gpyur760',title:'Acordando o Snorlax',credit:'Dr. L'},
  21: {id:'vo-F16KPUnI',title:'Todos os HMs',credit:'NoobToPro'},
  22: {id:'ZqrxbrbIbF4',title:'Articuno, Zapdos e Moltres',credit:'LunarGaming'},
  25: {id:'qkPPsXVLSNk',title:'Capturando Mewtwo',credit:'Techno Trainer'},
  26: {id:'OdAEHdL6x48',title:'Como pegar a Pokédex Nacional',credit:'TigerOfWind'},
  27: {id:'H3YcGAAF9DU',title:'Resgatando Lostelle na Berry Forest',credit:'Pro Shashank'},
  29: {id:'8WmYb2ITwJg',title:'Ruby e Sapphire para o Celio',credit:'LunarGaming'},
  31: {id:'2wB5lehF37I',title:'Trainer Tower',credit:'Junior'},
};

function pfrProgress() {
  let saved = [];
  try {
    saved = JSON.parse(localStorage.getItem(pokemonFireRed.storageKey) || '[]');
  } catch {}
  const total = pokemonFireRed.trophies.length;
  const done = new Set(Array.isArray(saved) ? saved.filter(i => Number.isInteger(i) && i > 0 && i < total) : []);
  if (done.size === total - 1) done.add(0);
  return done;
}

function pfrListEntry() {
  const game = pokemonFireRed;
  return `<div class="entry">${game.cover()}<div class="entrytext"><a ${pfrTrophyRoute}>${game.name}</a><br><span class="platform">${game.platform}</span></div>${guideTrophySummary(game.trophies)}</div>`;
}

const pfrTrophyGroups = ['STORY','MISSABLE','SIDE QUEST','COLLECTABLE','MINIGAME','DIFFICULTY SPECIFIC','GRIND']
  .map(label => [label,pfrTrophyOrder.filter(i => pfrTrophyRecords[i].tags.includes(label))]);

const pfrRoadmap = [
  ['Kanto Adventure: Eight Badges',
    'Siga a história pelas oito insígnias, derrotando a Equipe Rocket em Mt. Moon, no esconderijo de Celadon, na Pokémon Tower e na Silph Co. Pegue os presentes pelo caminho (Lapras, Eevee e o Pokémon do Dojô) e capture Articuno e Zapdos quando tiver Surf e Strength. Registre o máximo de espécies que puder.',
    [1,2,11,3,12,4,13,14,15,5,18,6,16,17,7,19,8,20,32,22,23,9]],
  ['Elite Four & Champion',
    'Atravesse a Victory Road e vença a Elite Four e o Campeão para entrar no Hall da Fama.',
    [10]],
  ['Sevii Islands Postgame',
    'Acompanhe Bill até One Island, pegue a Pokédex Nacional com o Oak e explore as Sevii Islands. Resgate Lostelle, pegue Rock Smash e Waterfall, capture Moltres e recupere o Ruby e o Sapphire para ativar a máquina de rede do Celio.',
    [26,27,21,24,28,29,31]],
  ['Mewtwo, Rematches & Collection',
    'Com a Cerulean Cave aberta, capture Mewtwo. Enfrente a Elite Four mais forte, complete a Pokédex de Kanto (com trocas), chegue a 200 espécies e leve um Pokémon ao nível 100.',
    [25,30,33,34,35,0]],
];

const pfrChecklists = {
  9: ['As oito insígnias', pfrGyms.map(([leader,city,type,badge]) => `${badge} — ${leader} (${city})`)],
  10: ['Elite Four e Campeão', ['Lorelei (Gelo)','Bruno (Lutador)','Agatha (Fantasma)','Lance (Dragão)','Campeão: o rival']],
  21: ['HMs', ['HM01 Cut','HM02 Fly','HM03 Surf','HM04 Strength','HM05 Flash','HM06 Rock Smash','HM07 Waterfall']],
};

const pfrChecklistKey = 'retroprofiles-pfr-guide-v1';

function pfrChecklistState() {
  try {
    const saved = JSON.parse(localStorage.getItem(pfrChecklistKey));
    if (saved && typeof saved === 'object' && !Array.isArray(saved)) return saved;
  } catch {}
  return {};
}

function pfrChecklist(i) {
  if (!pfrChecklists[i]) return '';
  const [label,items] = pfrChecklists[i];
  const saved = pfrChecklistState();
  return `<details class="guide-checklist" lang="pt-BR">
    <summary>${esc(label)}</summary>
    ${items.map((item,index) => {
      const key = `${i}-${index}`;
      return `<label class="guide-check"><input type="checkbox" data-pfr-check="${key}" ${saved[key]?'checked':''}> ${esc(item)}</label>`;
    }).join('')}
  </details>`;
}

const pfrGuideSections = [
  ['pfr-overview','Overview'],
  ['pfr-roadmap','Roadmap'],
  ['pfr-strategies','Tips & Strategies'],
];

let pfrHideEarned = false;
let pfrActiveSection = 'pfr-overview';

function pfrTrophyLink(i, earned) {
  const [tier,name] = pokemonFireRed.trophies[i];
  return `<a class="${tier}" lang="en" href="#pfr-trophy-${i}" data-pfr-earned="${earned.has(i)}">${cup(tier,true)}${name}</a>`;
}

function pfrStageCards(ids, earned) {
  return `<div class="guide-cards">${ids.map(i => {
    const [tier,name,description] = pokemonFireRed.trophies[i];
    return `<div class="guide-card ${earned.has(i)?'earned':''}" data-pfr-earned="${earned.has(i)}">
      ${pfrTrophyBadge(i)}
      <a href="#pfr-trophy-${i}"><span class="${tier}" lang="en">${name}</span><small>${description}</small></a>
    </div>`;
  }).join('')}</div>`;
}

function pfrGuideContent(earned) {
  return `<section id="pfr-overview" tabindex="-1" class="guidebox" lang="pt-BR">
    <h2 class="heading" lang="en">Overview</h2>
    ${guideOverviewMetrics(pokemonFireRed)}
    <div class="guide-tags" lang="en">${pfrTrophyGroups.map(([label,ids]) =>
      `<div class="guide-tagrow">${guideTagBadge(label)}<div>${ids.map(i => pfrTrophyLink(i,earned)).join('')}</div></div>`
    ).join('')}</div>
    <div class="guide-intro"><p>Platina personalizada para a versão de Game Boy Advance. Uma única partida basta: a história leva umas 25 horas e o resto vem do pós-jogo nas Sevii Islands e da coleção. Os presentes de Lapras e do Dojô são únicos por partida. Completar a Pokédex de Kanto e chegar a 200 espécies exige trocas com outros jogos da geração.</p></div>
  </section>
  <section id="pfr-roadmap" tabindex="-1" class="guidebox" lang="pt-BR">
    <h2 class="heading" lang="en">Roadmap</h2>
    ${pfrRoadmap.map(([title,description,ids],stage) => `<section class="guide-stage">
      <h2 lang="en">Stage ${stage+1}: ${esc(title)}</h2>
      <p>${description}</p>
      ${pfrStageCards(ids,earned)}
    </section>`).join('')}
  </section>
  <section id="pfr-strategies" tabindex="-1" class="guidebox" lang="pt-BR">
    <h2 class="heading" lang="en">Tips &amp; Strategies</h2>
    <div class="guide-intro"><h3 lang="en">Gym Leaders</h3></div>
    <div class="guide-intro sh4-endings"><table lang="en">
      <thead><tr><th scope="col">#</th><th scope="col">Leader</th><th scope="col">City</th><th scope="col">Type</th><th scope="col">Badge</th></tr></thead>
      <tbody>${pfrGyms.map(([leader,city,type,badge],i) => `<tr><th scope="row">${i+1}</th><td>${esc(leader)}</td><td>${esc(city)}</td><td>${esc(type)}</td><td>${esc(badge)}</td></tr>`).join('')}</tbody>
    </table></div>
    <div class="guide-intro"><p>Monte um time variado de seis Pokémon para cobrir os tipos dos líderes. O Vs. Seeker, que você recebe em Vermilion, permite revanches com treinadores e é a melhor forma de treinar. Guarde a Master Ball para Mewtwo.</p></div>
  </section>`;
}

function pfrSidebar(game, earned, completion) {
  const total = game.trophies.length;
  const totalPoints = game.trophies.reduce((sum,[tier]) => sum + tierPoints[tier],0);
  const wide = window.matchMedia?.('(min-width: 821px)').matches;
  return `<aside class="sh4-sidebar guide-side" aria-label="Pokémon FireRed guide sidebar">
    <section class="guidebox sh4-game-card">
      <div class="sh4-sidebar-art pfr-sidebar-art"><img src="${game.coverPath}" alt="${game.name} (GBA)"></div>
      <div class="sh4-game-meta">
        <span class="platform">${game.platform}</span>
        <div>${medals(false,game.trophies)}<br><small>${total} Trophies · ${totalPoints.toLocaleString('en-US')} Points</small></div>
      </div>
    </section>
    <section class="guidebox sh4-progress" aria-labelledby="pfr-progress-title">
      <h2 id="pfr-progress-title" class="heading">Progress</h2>
      <div class="guide-options">
        <b>${earned.size} / ${total} earned · ${completion}%</b>
        <div class="progress" role="progressbar" aria-label="Trophies earned" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${earned.size}"><div class="fill" style="width:${completion}%"></div></div>
        <label><input type="checkbox" id="pfr-hide-earned" ${pfrHideEarned?'checked':''}> Hide earned trophies</label>
        <small>Custom trophies · Local progress</small>
      </div>
    </section>
    <details class="guidebox sh4-guide-contents pfr-guide-contents" ${wide?'open':''}>
      <summary class="heading">Guide Contents</summary>
      <div class="guide-index">
        ${pfrGuideSections.map(([id,label]) => `<a href="#${id}">${label}</a>`).join('')}
        ${pfrTrophyOrder.map(i => pfrTrophyLink(i,earned)).join('')}
      </div>
    </details>
  </aside>`;
}

function bindPfrGuide(main) {
  const hide = $('pfr-hide-earned');
  function applyFilters() {
    main.querySelectorAll('[data-pfr-earned="true"]').forEach(item => { item.hidden = pfrHideEarned; });
    main.querySelectorAll('.guide-tagrow,.guide-cards').forEach(group => {
      group.hidden = !group.querySelector('[data-pfr-earned]:not([hidden])');
    });
  }
  function highlight() {
    main.querySelectorAll('.pfr-guide-contents a').forEach(link => {
      const active = link.hash === '#' + pfrActiveSection;
      link.classList.toggle('active',active);
      if (active) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
  }
  hide.onchange = () => { pfrHideEarned = hide.checked; applyFilters(); };
  main.querySelectorAll('[data-pfr-check]').forEach(input => {
    input.onchange = () => {
      const saved = pfrChecklistState();
      const key = input.dataset.pfrCheck;
      if (input.checked) saved[key] = true;
      else delete saved[key];
      localStorage.setItem(pfrChecklistKey,JSON.stringify(saved));
    };
  });
  main.querySelectorAll('a[href^="#pfr-"]').forEach(link => {
    link.onclick = event => {
      const target = $(link.hash.slice(1));
      if (!target || target.hidden) return;
      event.preventDefault();
      pfrActiveSection = target.id;
      highlight();
      target.focus({preventScroll:true});
      target.scrollIntoView({block:'start'});
    };
  });
  applyFilters();
  highlight();
}

function renderPokemonFireRed(main) {
  const guide = page === 'pfr-guide';
  const game = pokemonFireRed;
  const earned = pfrProgress();
  const total = game.trophies.length;
  const completion = Math.floor(earned.size / total * 100);
  const stats = [[1,'Game owners (local)'],['—','Recent players'],[Number(earned.has(0)),'Platinum achievers (local)'],[completion+'%','Your completion'],[earned.size,'Trophies earned (local)'],[Number(earned.has(0)),'100% completed (local)']];
  $('stats').innerHTML = stats.map(([value,label]) => `<div class="stat"><b>${value}</b><small>${label}</small></div>`).join('');
  const rows = pfrTrophyOrder.map(i => {
    const [tier,name,description,walkthrough] = game.trophies[i];
    const complete = earned.has(i);
    const header = `<div class="icon sh4-trophy-icon">${pfrTrophyBadge(i)}</div>
      <div class="entrytext">${guide?`<h3 lang="en">${name}</h3>`:`<b>${name}</b>`}<p lang="pt-BR">${description}</p></div>
      ${guide?'':'<div class="rarity">—<small>No rarity data</small></div>'}
      <button class="tierbutton" data-pfr-i="${i}" ${i===0?'disabled':''} aria-label="${i===0?'Automatic platinum':(complete?'Unmark ':'Mark ')+name}">
        ${cup(tier)}<small>${complete?'Earned':i===0?'Auto':'Mark'}</small>
      </button>`;
    if (!guide) return `<div id="pfr-trophy-${i}" class="trophy ${complete?'earned':''}" data-trophy-tier="${tier}">${header}</div>`;
    return `<article id="pfr-trophy-${i}" class="guide-detail sh4-guide-entry" tabindex="-1" data-pfr-earned="${complete}">
      <div class="trophy sh4-guide-trophy ${complete?'earned':''}">${header}</div>
      <p class="sh4-trophy-walkthrough" lang="pt-BR">${walkthrough}</p>
      ${pfrTrophyVideos[i]?guideVideo(pfrTrophyVideos[i]):''}
      ${pfrChecklist(i)}
    </article>`;
  }).join('');
  main.innerHTML = `<div class="gamebar">
    <div class="crumb"><a href="#guides" data-page="guide-catalog">Guides</a> ❯ ${game.name}${guide?' ❯ Trophy Guide':''}</div>
    <div class="tabs"><button ${pfrTrophyRoute} class="${guide?'':'active'}">Trophies</button><button ${game.route} class="${guide?'active':''}">Trophy Guide</button></div>
  </div>
  <div class="gamegrid ${guide?'guide-layout sh4-guide-layout':''}">
    <div class="sh4-main">
      ${guide?pfrGuideContent(earned):gameGuideShortcut('pfr')}
      <section class="guidebox">
        <h2 class="heading">${guide?'Trophy Guide':game.name+' · Trophies'}</h2>
        ${guide?'':`<div class="tools">
          <input id="pfr-search" type="search" aria-label="Search trophies" placeholder="Search trophies">
          <select id="pfr-filter" aria-label="Filter trophies">${[
            ['all','All trophies'],['earned','Earned'],['locked','Unearned'],['p','Platinum'],['g','Gold'],['s','Silver'],['b','Bronze'],
          ].map(([value,label])=>`<option value="${value}">${label}</option>`).join('')}</select>
        </div>`}
        <div id="${guide?'pfr-guide-list':'pfr-list'}">${rows}</div>
        ${guide?'':'<div id="pfr-trophy-empty" class="empty" role="status" hidden>No trophies found.</div>'}
      </section>
    </div>
    ${guide?pfrSidebar(game,earned,completion):gameSidebar('pfr',earned,game.trophies)}
  </div>`;
  if (guide) bindPfrGuide(main);
}

function togglePfrTrophy(button) {
  const index = Number(button.dataset.pfrI);
  if (!Number.isInteger(index) || index < 1 || index >= pokemonFireRed.trophies.length) return;
  const earned = pfrProgress();
  if (earned.has(index)) earned.delete(index);
  else earned.add(index);
  localStorage.setItem(pokemonFireRed.storageKey, JSON.stringify([...earned].filter(i => i > 0)));
  const scroll = window.scrollY;
  render();
  const updated = $('main').querySelector(`[data-pfr-i="${index}"]`);
  if (updated?.closest('[hidden]')) $('pfr-hide-earned')?.focus({preventScroll:true});
  else updated?.focus({preventScroll:true});
  window.scrollTo(0,scroll);
}
