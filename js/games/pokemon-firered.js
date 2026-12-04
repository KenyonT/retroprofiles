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
    'Marque os outros 35 troféus do jogo base conforme cumprir cada objetivo. A platina é liberada automaticamente pelo RetroProfiles.'],
  ['b','A New Journey','Uma Nova Jornada','Choose your first Pokémon in Professor Oak’s lab.','Escolha seu primeiro Pokémon no laboratório do Professor Oak.','starter',['UNMISSABLE'],
    'No laboratório de Oak, escolha Bulbasaur, Charmander ou Squirtle. Bulbasaur facilita Brock e Misty. A escolha também define o lendário errante do pós-jogo: Entei com Bulbasaur, Suicune com Charmander ou Raikou com Squirtle.'],
  ['b','Boulder Badge','Insígnia da Rocha','Defeat Brock.','Derrote Brock.','badge-1',['STORY'],pfrGymTip(0,'Ataques de Água e Planta são super efetivos. Com Charmander, use Metal Claw após o nível 13 ou capture Mankey na Rota 22 para usar Low Kick.')],
  ['b','Cascade Badge','Insígnia da Cascata','Defeat Misty.','Derrote Misty.','badge-2',['STORY'],pfrGymTip(1,'O Starmie dela é forte: leve Pokémon Elétricos ou de Planta.')],
  ['b','Thunder Badge','Insígnia do Trovão','Defeat Lt. Surge.','Derrote Lt. Surge.','badge-3',['STORY'],pfrGymTip(2,'Use Cut na árvore da entrada. Ao achar o primeiro interruptor, procure o segundo numa lata vizinha. Se errar, os dois reiniciam. Diglett é fácil de obter na caverna a leste e ignora os golpes Elétricos.')],
  ['b','Rainbow Badge','Insígnia do Arco-Íris','Defeat Erika.','Derrote Erika.','badge-4',['STORY'],pfrGymTip(3,'Use Cut para chegar à entrada. Fogo, Voador e Psíquico ajudam contra as plantas da equipe, que também têm o tipo Veneno.')],
  ['b','Soul Badge','Insígnia da Alma','Defeat Koga.','Derrote Koga.','badge-5',['STORY'],pfrGymTip(4,'O ginásio tem paredes invisíveis. Pokémon Psíquicos e de Terra se dão bem aqui.')],
  ['b','Marsh Badge','Insígnia do Pântano','Defeat Sabrina.','Derrote Sabrina.','badge-6',['STORY'],pfrGymTip(5,'Leve Tea, que você recebe no térreo da Celadon Mansion, para o guarda de Saffron. Libere Silph Co. para acessar o ginásio. Snorlax com Shadow Ball pode explorar a Defesa mais baixa de Alakazam na terceira geração.')],
  ['b','Volcano Badge','Insígnia do Vulcão','Defeat Blaine.','Derrote Blaine.','badge-7',['STORY'],pfrGymTip(6,'Para abrir o ginásio, pegue a Secret Key na Pokémon Mansion. As perguntas do quiz abrem portas e evitam lutas.')],
  ['s','Earth Badge','Insígnia da Terra','Defeat Giovanni in the Viridian Gym.','Derrote Giovanni no ginásio de Viridian.','badge-8',['STORY'],pfrGymTip(7,'Ataques de Água e Planta são a melhor escolha.')],
  ['g','Hall of Fame','Hall da Fama','Defeat the Elite Four and the Champion.','Derrote a Elite Four e o Campeão.','hall-of-fame',['STORY'],
    'Depois das oito insígnias, atravesse a Victory Road e enfrente Lorelei (Gelo), Bruno (Lutador), Agatha (Fantasma) e Lance (Dragão) em sequência, sem voltar ao Centro Pokémon. O Campeão é o seu rival. Leve muitas Full Restores e um time por volta do nível 55 a 60.'],
  ['b','Fossil Hunter','Caçador de Fósseis','Take a fossil from Mt. Moon.','Pegue um fóssil em Mt. Moon.','fossil',['UNMISSABLE'],
    'No fim de Mt. Moon, vença o Super Nerd e escolha o Dome Fossil (Kabuto) ou o Helix Fossil (Omanyte). O outro fica com ele.'],
  ['b','All Aboard','Todos a Bordo','Get HM01 Cut on the S.S. Anne.','Pegue o HM01 Cut no S.S. Anne.','ship',['UNMISSABLE'],
    'Com o ingresso que Bill dá, entre no S.S. Anne em Vermilion. Vença o rival no navio e ajude o capitão enjoado para receber o Cut. Visite as cabines e recolha os itens antes de desembarcar após receber Cut.'],
  ['b','Game Over, Rocket','Fim de Jogo, Rocket','Defeat Giovanni in the Rocket Hideout.','Derrote Giovanni no esconderijo da Equipe Rocket.','rocket',['STORY'],
    'O esconderijo fica debaixo do Game Corner de Celadon: o interruptor está atrás de um pôster. Desça até B4F pelos pisos giratórios e vença o Rocket para ele deixar cair a Lift Key. Use o elevador para voltar ao B4F do outro lado. Vença Giovanni para obter Silph Scope.'],
  ['b','Rest in Peace','Descanse em Paz','Rescue Mr. Fuji from the Pokémon Tower.','Resgate o Sr. Fuji da Pokémon Tower.','ghost',['STORY'],
    'Leve o Silph Scope à torre de Lavender para identificar e derrotar o espírito de Marowak, que bloqueia a última escada. Enfrente os Rockets no topo e fale com Fuji. Na casa dele você ganha a Poké Flute.'],
  ['b','Wake Up!','Acorda!','Wake up a Snorlax with the Poké Flute.','Acorde um Snorlax com a Poké Flute.','snorlax',['UNMISSABLE'],
    'Há dois Snorlax bloqueando o caminho, nas Rotas 12 e 16. Toque a Poké Flute perto deles. Salve antes: são únicos e vale a pena capturá-los.'],
  ['s','Silph Showdown','Duelo na Silph','Defeat Giovanni in Silph Co. and get the Master Ball.','Derrote Giovanni na Silph Co. e pegue a Master Ball.','master-ball',['STORY'],
    'Pegue a Card Key no corredor do 5F. No 3F, abra a porta que leva ao teletransportador para o 7F. Vença o rival, fale com o funcionário para Lapras e use o painel seguinte rumo ao 11F. Depois de Giovanni, fale com o presidente para receber a Master Ball.'],
  ['b','Gift of Lapras','Presente de Lapras','Receive Lapras in Silph Co.','Receba o Lapras na Silph Co.','lapras',['SIDE QUEST','COLLECTABLE'],
    'No 7º andar da Silph Co., um funcionário dá um Lapras depois que você vence o rival. É um ótimo Pokémon para surfar e contra a Elite Four.'],
  ['b','Evolution Gift','Presente Evolutivo','Receive Eevee in Celadon Mansion.','Receba o Eevee na Celadon Mansion.','eevee',['SIDE QUEST','COLLECTABLE'],
    'Entre pelos fundos da Celadon Mansion e suba as escadas até o último andar. A Poké Ball do Eevee fica num cômodo ali. As pedras de evolução estão à venda na Celadon Department Store.'],
  ['b','Dojo Master','Mestre do Dojô','Get Hitmonlee or Hitmonchan from the Fighting Dojo.','Pegue Hitmonlee ou Hitmonchan no Dojô de Saffron.','dojo',['SIDE QUEST','COLLECTABLE'],
    'O Dojô fica ao lado do ginásio de Sabrina. Vença todos os lutadores e o Mestre Karatê para escolher Hitmonlee ou Hitmonchan. Só dá para levar um.'],
  ['b','Back to Life','De Volta à Vida','Revive a fossil at the Cinnabar Lab.','Reviva um fóssil no laboratório de Cinnabar.','lab',['SIDE QUEST','COLLECTABLE'],
    'Leve o fóssil de Mt. Moon ou o Old Amber (do museu de Pewter) ao laboratório de Cinnabar. Saia, ande um pouco e volte para buscar o Pokémon.'],
  ['s','Hidden Machines','Máquinas Ocultas','Obtain all seven HMs.','Obtenha os sete HMs.','hm',['COLLECTABLE'],
    'Use o checklist e o vídeo para pegar todos os HMs. Na Safari Zone, pegue Surf na Secret House e leve os Gold Teeth ao guarda em Fuchsia para receber Strength. Em Four Island, atravesse o quebra-cabeça de gelo para recolher Waterfall e depois use-o para chegar até Lorelei.'],
  ['s','Frozen Wings','Asas Congeladas','Catch Articuno.','Capture Articuno.','articuno',['COLLECTABLE','MISSABLE'],
    'Articuno fica nas Seafoam Islands, entre Fuchsia e Cinnabar. Empurre as pedras com Strength para conter a correnteza. Ele está no nível 50: salve antes, reduza a vida e use Ultra Balls.'],
  ['s','Thunder Wings','Asas do Trovão','Catch Zapdos.','Capture Zapdos.','zapdos',['COLLECTABLE','MISSABLE'],
    'Zapdos fica no fundo da Power Plant, que se alcança surfando a partir da Rota 10. Cuidado com os Electrode disfarçados de itens. Salve antes da luta.'],
  ['s','Fire Wings','Asas de Fogo','Catch Moltres.','Capture Moltres.','moltres',['COLLECTABLE','MISSABLE'],
    'Você já pode subir o Mt. Ember na primeira viagem com Bill após vencer Blaine. Pegue Rock Smash no Ember Spa e leve Surf e Strength. Salve antes de enfrentar Moltres no nível 50 e leve Ultra Balls e golpes de sono ou paralisia.'],
  ['g','The Strongest Pokémon','O Pokémon Mais Forte','Catch Mewtwo.','Capture Mewtwo.','mewtwo',['COLLECTABLE','MISSABLE'],
    'A Cerulean Cave só abre depois que Celio recebe o Ruby e o Sapphire. Mewtwo está no fundo da caverna, no nível 70. Com a Master Ball reservada ao errante, leve Ultra Balls, cura e um Pokémon que adormeça Mewtwo e possa reduzir seu HP. Salve antes de iniciar o encontro.'],
  ['b','National Pokédex','Pokédex Nacional','Get the National Pokédex from Professor Oak.','Receba a Pokédex Nacional do Professor Oak.','pokedex',['UNMISSABLE','COLLECTABLE'],
    'Após visitar One Island e entrar no Hall da Fama, fale com Oak em Pallet Town com pelo menos 60 espécies registradas como capturadas. Resolva Lostelle na primeira viagem para voltar a Kanto com Bill. Leve a Pokédex Nacional a One Island e ajude Celio com o Ruby para receber o Rainbow Pass.'],
  ['b','Lost and Found','Achados e Perdidos','Rescue Lostelle in the Berry Forest.','Resgate a Lostelle na Berry Forest.','berry',['SIDE QUEST'],
    'Depois de chegar com Bill a One Island, fale com o pai de Lostelle no Game Corner de Two Island. Em Three Island, derrote os motoqueiros e atravesse Bond Bridge até Berry Forest. Encontre Lostelle no extremo da floresta e enfrente o Hypno. Depois do resgate, volte a Bill e Celio.'],
  ['b','Warehouse Raid','Invasão ao Depósito','Clear the Rocket Warehouse on Five Island.','Derrote a Equipe Rocket no depósito de Five Island.','warehouse',['STORY'],
    'Os Rockets restantes guardam o Sapphire roubado num depósito em Five Island. Ouça a primeira senha dos Rockets no Mt. Ember. Gideon revela a segunda quando rouba o Sapphire na Dotted Hole. Entre no depósito em Five Isle Meadow, atravesse os pisos direcionais e vença Gideon para recuperar a pedra.'],
  ['s','Network Online','Rede Ativada','Give the Ruby and the Sapphire to Celio.','Entregue o Ruby e o Sapphire ao Celio.','gems',['STORY'],
    'Na caverna aberta pelos Rockets no Mt. Ember, pegue o Ruby e entregue-o a Celio para receber o Rainbow Pass. Ajude Lorelei em Icefall Cave e vá à Dotted Hole, em Six Island. Use Cut na porta e caia nos buracos na ordem cima, esquerda, direita, baixo. Recupere o Sapphire de Gideon no Rocket Warehouse e volte a Celio para abrir Cerulean Cave e habilitar as trocas com Hoenn.'],
  ['s','Rematch','Revanche','Defeat the Elite Four again after the Network Machine is online.','Derrote a Elite Four de novo com a máquina de rede ativada.','elite-rematch',['SIDE QUEST'],
    'Depois do quest das pedras, a Elite Four volta com times mais fortes. Treine o time até perto do nível 70 a 75 e use o Vs. Seeker para treinar em revanches pelo mapa.'],
  ['b','Tower Climber','Escalador da Torre','Clear any Trainer Tower challenge on Seven Island.','Complete qualquer desafio da Trainer Tower em Seven Island.','tower',['SIDE QUEST','MINIGAME'],
    'A Trainer Tower fica em Seven Island. Escolha um modo (simples, duplas, knockout ou mista) e suba os andares vencendo cada treinador até o topo.'],
  ['b','Safari Hunter','Caçador do Safari','Catch a Pokémon in the Safari Zone.','Capture um Pokémon na Safari Zone.','safari',['COLLECTABLE'],
    'Entre na Safari Zone em Fuchsia e jogue Safari Balls até capturar qualquer Pokémon. Comece com espécies comuns, como Nidoran ou Doduo. Na mesma visita, procure a Secret House e os Gold Teeth na Area 3 para adiantar Surf e Strength.'],
  ['s','Kanto Diploma','Diploma de Kanto','Complete the Kanto Pokédex and get the Diploma.','Complete a Pokédex de Kanto e receba o Diploma.','diploma',['COLLECTABLE','GRIND'],
    'Registre as 150 espécies de Kanto, de Bulbasaur a Mewtwo, e mostre a Pokédex ao diretor da Game Freak na Celadon Mansion. Você vai precisar de trocas para as exclusivas do LeafGreen, as linhas de iniciais que faltam, o fóssil que deixou para trás e as evoluções por troca. Use o checklist para planejar as famílias. Mew é opcional.'],
  ['s','Ancient Alphabet','Alfabeto Ancestral','Solve the Tanoby Key puzzle and catch an Unown.','Resolva o quebra-cabeça de Tanoby Key e capture um Unown.','tanoby-unown',['SIDE QUEST','COLLECTABLE'],
    'Na entrada da Sevault Canyon, em Seven Island, entre na caverna Tanoby Key e use Strength para pôr as sete pedras nas marcas do chão. Ao ouvir o som que confirma a solução, siga para o sul e use Surf até uma das câmaras das Tanoby Ruins. Encontre um Unown e capture qualquer forma.'],
  ['g','Kanto Wanderer','Errante de Kanto','Catch the legendary Pokémon roaming Kanto.','Capture o lendário que vaga por Kanto.','roaming-legend',['COLLECTABLE','MISSABLE','BUGGY','RNG'],
    'Depois de entregar o Ruby e o Sapphire a Celio, um lendário de nível 50 passa a vagar por Kanto. Bulbasaur libera Entei, Charmander libera Suicune e Squirtle libera Raikou. Na Rota 2, use Repel com um Pokémon de nível 49 ou 50 à frente e alterne entre Viridian e a rota. Ter visto o lendário permite consultar a área atual na Pokédex. Guarde a Master Ball para essa captura, especialmente contra Entei ou Raikou: se um deles usar Roar no GBA, pode sumir permanentemente.'],
];

const pfrNationalDexIndex = pfrTrophyData.length;
const pfrNationalDexArt = 'assets/pfr-trophy-art/v2/national-dex-diploma.webp';
const pfrNationalDexCover = 'assets/pfr-trophy-art/v2/national-dex-pack.webp';
const pfrNationalDexTrophy = [
  'g','National Pokédex Diploma','Diploma da Pokédex Nacional',
  'Register all 380 required species as caught and receive the National Pokédex Diploma.',
  'Registre as 380 espécies exigidas como capturadas e receba o Diploma da Pokédex Nacional.',
  'pokedex-gold',['COLLECTABLE','GRIND'],
  'Ative a rede de Celio com o Ruby e o Sapphire. Complete os registros de Kanto, Johto e Hoenn com capturas, evoluções e trocas com jogos compatíveis da terceira geração. Mew, Lugia, Ho-Oh, Celebi, Jirachi e Deoxys ficam fora da exigência. Depois, fale com o diretor da Game Freak na Celadon Mansion para receber o diploma nacional.',
];
const pfrTrophyRecords = [...pfrTrophyData,pfrNationalDexTrophy].map(([tier,title,portuguese,english,description,art,tags,walkthrough])=>({tier,title,portuguese,english,description,art,tags,walkthrough}));

// Keep original IDs in saved progress and dates. IDs 34 and 35 belonged to retired trophies.
const pfrTrophyIds = pfrTrophyRecords.map((_,i) => i < 34 ? i : i + 2);
const pfrTrophyIndex = id => pfrTrophyIds.indexOf(id);

const pokemonFireRed = {
  id: 'pfr',
  name: 'Pokémon FireRed',
  seriesStage: 'Pokémon Red',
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

const pfrTrophyPortraits = {
  'pokeball-gold':['#687e9c',['poke-ball']],
  starter:['#3f6255',['bulbasaur','squirtle','charmander']],
  ghost:['#4d3d77',['marowak']],
  snorlax:['#3d644e',['snorlax']],
  'master-ball':['#583268',['master-ball']],
  lapras:['#247381',['lapras']],
  eevee:['#815238',['eevee']],
  dojo:['#87452d',['hitmonlee','hitmonchan']],
  lab:['#575777',['aerodactyl']],
  articuno:['#2c6589',['articuno']],
  zapdos:['#806020',['zapdos']],
  moltres:['#902e27',['moltres']],
  mewtwo:['#67438d',['mewtwo']],
  berry:['#4d6135',['hypno']],
  'elite-rematch':['#324f83',['dragonite']],
  safari:['#6b7032',['tauros']],
  'tanoby-unown':['#79613d',['unown']],
  'roaming-legend':['#3e506f',['raikou','suicune','entei']],
};

const pfrPortraitLayouts = {
  1: [[86,0,0]],
  2: [[64,-25,-8],[64,25,8]],
  3: [[55,-38,-16],[55,38,-16],[64,0,18]],
};

function pfrTrophyBadge(i) {
  if (i === pfrNationalDexIndex) {
    return `<span class="sh4-trophy-art pfr-trophy-art" data-art="national-dex-diploma"><img src="${pfrNationalDexArt}" alt="" loading="lazy"></span>`;
  }
  return pokemonTrophyArt(pfrTrophyRecords[i].art);
}

function pokemonTrophyArt(art) {
  const portrait = pfrTrophyPortraits[art];
  const badge = `class="sh4-trophy-art pfr-trophy-art" data-art="${art}"`;
  if (!portrait) return `<span ${badge}><img src="assets/pfr-trophy-art/v2/${art}.webp" alt="" loading="lazy"></span>`;

  const [color,subjects] = portrait;
  const illustrations = subjects.map((subject,index) => {
    const [size,x,y] = pfrPortraitLayouts[subjects.length][index];
    const pixel = subject.endsWith('-ball') ? 'image-rendering:pixelated;' : '';
    return `<img src="assets/pfr-trophy-art/portraits/${subject}.webp" alt="" loading="lazy" style="position:absolute;inset:0;margin:auto;width:${size}%;height:${size}%;object-fit:contain;transform:translate(${x}%,${y}%);filter:drop-shadow(0 1px 2px #101019);${pixel}">`;
  }).join('');
  return `<span ${badge} style="position:relative;background:radial-gradient(ellipse at 50% 44%,${color},#111827 79%)">${illustrations}</span>`;
}

const pfrTrophyListText = {
  en: pfrTrophyRecords.map(({english}) => english),
  pt: pfrTrophyRecords.map(({portuguese}) => portuguese),
  secrets: [25,29,35],
};

const pfrLongplay = {id:'oPx6kmDdiPU',credit:'Nintendo Utopia'};
const pfrGymVideoStarts = [1451,4914,5976,10397,13362,15528,19775,22227];

function pfrChapterVideo(start,title) {
  return {...pfrLongplay,start,title};
}

const pfrTrophyVideos = {
  10: {id:'M9qoXyQ2tZ4',title:'Elite Four e Campeão',credit:'Mixeli'},
  30: {id:'cUhjF3m5ie8',title:'Revanche da Elite Four e do Campeão',credit:'Mixeli'},
  16: {id:'CiMavWOOOFM',title:'Todas as batalhas contra Giovanni',credit:'Mixeli'},
  14: {id:'WyQrCLw1ppo',title:'Pokémon Tower e Poké Flute',credit:'Tuto Tutorial'},
  15: {id:'4e-gpyur760',title:'Acordando o Snorlax',credit:'Dr. L'},
  21: {id:'vo-F16KPUnI',title:'Todos os HMs',credit:'NoobToPro'},
  22: pfrChapterVideo(19425,'Articuno nas Seafoam Islands'),
  23: pfrChapterVideo(16685,'Zapdos na Power Plant'),
  24: pfrChapterVideo(20742,'Moltres no Mt. Ember'),
  25: pfrChapterVideo(28670,'Mewtwo em Cerulean Cave'),
  26: {id:'OdAEHdL6x48',title:'Como pegar a Pokédex Nacional',credit:'TigerOfWind'},
  27: {id:'H3YcGAAF9DU',title:'Resgatando Lostelle na Berry Forest',credit:'Pro Shashank'},
  29: {id:'8WmYb2ITwJg',title:'Ruby e Sapphire para o Celio',credit:'LunarGaming'},
  31: {id:'2wB5lehF37I',title:'Trainer Tower',credit:'Junior'},
  28: {id:'8WmYb2ITwJg',title:'Caminho até o Rocket Warehouse e o Sapphire',credit:'LunarGaming'},
  34: {id:'QwIacCcY2A0',title:'Tanoby Key e a captura de Unown',credit:'Techno Trainer'},
  35: {id:'ICE2WNCnKeo',title:'Busca do lendário errante com Repel na Rota 2',credit:'iCollectGamez'},
};

function pfrSavedTrophies() {
  let saved = [];
  try {
    saved = JSON.parse(localStorage.getItem(pokemonFireRed.storageKey) || '[]');
  } catch {}
  return new Set(Array.isArray(saved) ? saved.filter(id => Number.isInteger(id) && id > 0 && id <= pfrTrophyIds.at(-1)) : []);
}

function pfrProgress() {
  const done = new Set([...pfrSavedTrophies()].map(pfrTrophyIndex).filter(i => i > 0));
  if (pfrTrophyIds.slice(1,pfrNationalDexIndex).every(id => done.has(pfrTrophyIndex(id)))) done.add(0);
  return done;
}

function pfrListEntry() {
  const game = pokemonFireRed;
  return `<div class="entry">${game.cover()}<div class="entrytext"><a ${pfrTrophyRoute}>${game.name}</a><br><span class="platform">${game.platform}</span></div>${guideTrophySummary(game.trophies)}</div>`;
}

const pfrRoadmap = [
  ['Pallet Town to Vermilion City',
    'Escolha o inicial, vença Brock e atravesse Mt. Moon. Em Cerulean, ajude Bill para ganhar o bilhete. No S.S. Anne, pegue Cut antes de desembarcar. Capture espécies diferentes desde o começo para chegar a 60 antes do pós-jogo.',
    [1,2,11,3,12,4]],
  ['Celadon, Lavender and Saffron',
    'Pegue Tea e Eevee em Celadon, vença Erika e encontre o Silph Scope no esconderijo Rocket. Salve Fuji, acorde um Snorlax e passe pela Safari Zone para pegar Surf e os Gold Teeth. Koga libera Surf fora das lutas. Em Saffron, pegue Lapras e a Master Ball, desafie o Dojô e vença Sabrina.',
    [18,5,13,14,15,32,6,16,17,19,7]],
  ['Cinnabar, the Sevii Detour and the League',
    'Use Surf para alcançar Power Plant e Seafoam Islands. Faça as capturas com um save antes de cada encontro. Em Cinnabar, reviva um fóssil, encontre a Secret Key e vença Blaine. A viagem de Bill abre One a Three Island. Resgate Lostelle e capture Moltres antes da Liga se quiser. Volte a Kanto para a última insígnia e o Hall da Fama.',
    [23,22,20,8,24,27,9,10]],
  ['The National Pokédex and Celio’s Network',
    'Com 60 espécies capturadas, fale com Oak. Ajuste a máquina de Celio com o Ruby e desbloqueie as ilhas restantes. Passe por Icefall Cave, Dotted Hole e Rocket Warehouse para levar o Sapphire de volta. Em Seven Island, complete a Trainer Tower e resolva Tanoby Key.',
    [26,28,29,21,31,34]],
  ['Legendary Pokémon, Rematch and Kanto Diploma',
    'Capture Mewtwo em Cerulean Cave e o lendário errante de Kanto. Guarde a Master Ball para o errante, sobretudo se escolheu Bulbasaur ou Squirtle. Vença a revanche da Liga e complete a Pokédex de Kanto com as trocas necessárias. Depois, busque o diploma em Celadon.',
    [25,30,35,33,0]],
];

const pfrBaseOrder = [0,...pfrRoadmap.flatMap(([, ,ids]) => ids).filter(i => i > 0)];
const pfrTrophyOrder = [...pfrBaseOrder,pfrNationalDexIndex];

// Dependencies represent access to an objective, using stable trophy art keys.
const pfrAdvisorDependencies = {
  'badge-1':['starter'], fossil:['badge-1'], 'badge-2':['fossil'],
  ship:['badge-2'], 'badge-3':['ship'], eevee:['ship'], 'badge-4':['ship'],
  rocket:['ship'], ghost:['rocket'], snorlax:['ghost'], safari:['snorlax'],
  'badge-5':['snorlax'], lapras:['ship'], 'master-ball':['ship'], dojo:['ship'],
  'badge-6':['master-ball'], zapdos:['badge-5'], articuno:['badge-5'], lab:['badge-5'],
  'badge-7':['badge-5'], moltres:['badge-7'], berry:['badge-7'],
  'badge-8':['badge-7','badge-6','badge-4','badge-3'],
  'hall-of-fame':['badge-8'], pokedex:['hall-of-fame','berry'],
  warehouse:['pokedex'], gems:['warehouse'], hm:['pokedex'], tower:['pokedex'],
  'tanoby-unown':['pokedex'], mewtwo:['gems'], 'elite-rematch':['gems'],
  'roaming-legend':['gems'], diploma:['mewtwo'],
};

function pfrAdvisorSuggestions(earned) {
  const reached = new Set();
  function recordAccess(art) {
    if (reached.has(art)) return;
    reached.add(art);
    (pfrAdvisorDependencies[art] ?? []).forEach(recordAccess);
  }
  earned.forEach(i => recordAccess(pfrTrophyRecords[i].art));

  const roadmap = pfrRoadmap.flatMap(([title,,indices], stage) =>
    indices.filter(i => i !== 0).map(i => ({i,stage,title}))
  );
  const next = roadmap.findLastIndex(({i}) => earned.has(i)) + 1;
  const ready = [...roadmap.slice(next), ...roadmap.slice(0,next)].filter(({i}) =>
    !earned.has(i) && (pfrAdvisorDependencies[pfrTrophyRecords[i].art] ?? []).every(art => reached.has(art))
  );
  if (ready.length || !earned.has(0)) return ready.slice(0,3);
  return earned.has(pfrNationalDexIndex) ? [] : [{i:pfrNationalDexIndex}];
}

function pfrAdvisorGuideTarget(hash) {
  return /^pfr-guide\/(pfr-trophy-\d+)$/.exec(hash)?.[1];
}

function renderPfrAdvisor(earned = pfrProgress()) {
  const pt = localStorage.getItem('rp-trophy-language') === 'pt';
  const label = (en,br) => pt ? br : en;
  const requirements = {
    pokedex:label('Requires 60 caught species.','Exige 60 espécies capturadas.'),
    warehouse:label('Bring Celio the Ruby to get the Rainbow Pass.','Entregue o Ruby ao Celio para obter o Rainbow Pass.'),
    hm:label('Get the Rainbow Pass to reach Four Island and find Waterfall.','Pegue o Rainbow Pass para ir a Four Island buscar Waterfall.'),
    tower:label('Get the Rainbow Pass to reach Seven Island.','Pegue o Rainbow Pass para chegar a Seven Island.'),
    'tanoby-unown':label('Get the Rainbow Pass and bring Surf and Strength.','Pegue o Rainbow Pass e leve Surf e Strength.'),
    diploma:label('Plan trades with compatible Gen III games.','Planeje trocas com jogos compatíveis da terceira geração.'),
    'pokedex-gold':label('Requires trades with compatible Gen III games.','Exige trocas com jogos compatíveis da terceira geração.'),
  };
  const suggestions = pfrAdvisorSuggestions(earned);
  return `<section class="guidebox pfr-advisor">
    <h2 class="heading">${label('Pokémon FireRed · Next trophies','Pokémon FireRed · Próximos troféus')}</h2>
    ${suggestions.length ? `<ol>${suggestions.map(({i,stage,title}) => {
      const trophy = pfrTrophyRecords[i];
      const moment = title ? `${label('Stage','Etapa')} ${stage + 1} · ${title}` : label('Bonus pack · National Pokédex','Pacote bônus · Pokédex Nacional');
      return `<li>
        <div aria-hidden="true">${pfrTrophyBadge(i)}</div>
        <div><small>${esc(moment)}</small><strong>${esc(pt ? trophy.portuguese : trophy.title)}</strong>
          <p>${esc(pt ? trophy.description : trophy.english)}</p>
          ${requirements[trophy.art] ? `<small>${esc(requirements[trophy.art])}</small>` : ''}
        </div>
        <a href="#pfr-guide/pfr-trophy-${pfrTrophyIds[i]}" aria-label="${esc(label('Open guide for ','Abrir guia de ') + (pt ? trophy.portuguese : trophy.title))}">${label('Open guide','Abrir guia')}</a>
      </li>`;
    }).join('')}</ol>` : `<p>${label('All FireRed trophies completed.','Todos os troféus do FireRed foram conquistados.')}</p>`}
  </section>`;
}


const pfrTrophyGroups = ['STORY','UNMISSABLE','MISSABLE','COLLECTABLE','SIDE QUEST','MINIGAME','GRIND','RNG','BUGGY']
  .map(label => [label,pfrTrophyOrder.filter(i => pfrTrophyRecords[i].tags.includes(label))]);

const pfrChecklists = {
  9: ['As oito insígnias', pfrGyms.map(([leader,city,,badge]) => `${badge} · ${leader} (${city})`)],
  10: ['Elite Four e Campeão', ['Lorelei · elétricos contra o time de Água e Gelo','Bruno · ataques de Água para os Onix e Psíquico para os lutadores','Agatha · Psíquico funciona contra os Pokémon de Veneno','Lance · Gelo para Dragonair e Dragonite, Elétrico para Gyarados','Campeão · prepare-se para o inicial que o rival escolheu']],
  21: ['Onde pegar os sete HMs', [
    'HM01 Cut · Capitão do S.S. Anne, em Vermilion.',
    'HM02 Fly · Casa no trecho da Rota 16 a oeste de Celadon, atrás da árvore de Cut.',
    'HM03 Surf · Secret House, Area 3 da Safari Zone.',
    'HM04 Strength · Entregue os Gold Teeth da Area 3 ao guarda da Safari Zone em Fuchsia.',
    'HM05 Flash · Assistente de Oak no portão da Rota 2, após registrar 10 espécies capturadas.',
    'HM06 Rock Smash · Homem no Ember Spa, em One Island.',
    'HM07 Waterfall · Poké Ball depois do quebra-cabeça do gelo em Icefall Cave, Four Island.',
  ]],
  29: ['A máquina de rede de Celio', [
    'Ruby · Caverna dos Rockets no Mt. Ember.',
    'Rainbow Pass · Entregue o Ruby para Celio.',
    'Four Island · Pegue Waterfall e ajude Lorelei.',
    'Dotted Hole · Abra a entrada com Cut e siga cima, esquerda, direita, baixo.',
    'Sapphire · Recupere a gema de Gideon no Rocket Warehouse.',
    'Rede ativa · Entregue o Sapphire para Celio.',
  ]],
  33: ['O que completar com trocas', [
    'Iniciais · Importe as outras duas famílias e registre suas evoluções.',
    'Fósseis · Troque para obter a família que faltou entre Kabuto e Omanyte.',
    'Dojô · Consiga o outro Hitmon por troca ou evolua um Tyrogue recebido.',
    'Eevee · Garanta exemplares para Vaporeon, Jolteon e Flareon, por troca ou ovos em Four Island.',
    'Evoluções por troca · Alakazam, Machamp, Golem e Gengar.',
    'Exclusivos de LeafGreen · Sandshrew, Vulpix, Bellsprout, Slowpoke, Staryu, Pinsir e Magmar e suas evoluções de Kanto.',
    'Diploma · Com 150 espécies capturadas, fale com o diretor em Celadon.',
  ]],
  36: ['Tanoby Ruins', ['Ache a entrada de Tanoby Key em Sevault Canyon.', 'Preencha as sete marcas com Strength.', 'Use Surf até uma câmara e capture um Unown.']],
  38: ['Rota do diploma nacional', [
    'Registre as 150 espécies de Kanto que contam para o Diploma de Kanto.',
    'Ative a máquina de rede do Celio.',
    'Registre as 97 espécies exigidas de Johto e as 133 de Hoenn com capturas, evoluções e trocas.',
    'Confirme o Diploma da Pokédex Nacional com o diretor da Game Freak em Celadon.',
  ]],
  37: ['Captura do lendário errante', ['Ative a máquina de rede de Celio.', 'Identifique o lendário associado ao seu inicial.', 'Prepare Repels, um líder de nível 49 ou 50 e uma Master Ball, se disponível.', 'Capture o lendário e confira o registro na Pokédex.']],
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
  return `<a class="${tier}" lang="en" href="#pfr-trophy-${pfrTrophyIds[i]}" data-pfr-earned="${earned.has(i)}">${cup(tier,true)}${name}</a>`;
}

function pfrStageCards(ids, earned) {
  return `<div class="guide-cards">${ids.map(i => {
    const [tier,name,description] = pokemonFireRed.trophies[i];
    return `<div class="guide-card ${earned.has(i)?'earned':''}" data-pfr-earned="${earned.has(i)}">
      ${pfrTrophyBadge(i)}
      <a href="#pfr-trophy-${pfrTrophyIds[i]}"><span class="${tier}" lang="en">${name}</span><small>${description}</small></a>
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
    <div class="guide-intro"><p>Platina personalizada para Pokémon FireRed de Game Boy Advance. A rota cobre uma campanha principal, o pós-jogo das Sevii Islands e o diploma da Pokédex de Kanto. Para o diploma, prepare uma fonte de trocas com jogos compatíveis da terceira geração. Salve antes das capturas únicas e reserve a Master Ball para o lendário errante. O <a href="#pfr-trophy-38">Diploma da Pokédex Nacional</a> é um objetivo extra para os 100%.</p></div>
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
      <thead><tr><th scope="col">#</th><th scope="col">Leader</th><th scope="col">City</th><th scope="col">Type</th><th scope="col">Badge</th><th scope="col">Video</th></tr></thead>
      <tbody>${pfrGyms.map(([leader,city,type,badge],i) => `<tr><th scope="row">${i+1}</th><td>${esc(leader)}</td><td>${esc(city)}</td><td>${esc(type)}</td><td>${esc(badge)}</td><td><a href="https://www.youtube.com/watch?v=${pfrLongplay.id}&amp;t=${pfrGymVideoStarts[i]}" target="_blank" rel="noopener" aria-label="Vídeo de ${esc(leader)}">Watch</a></td></tr>`).join('')}</tbody>
    </table></div>
    <div class="guide-intro"><p>Pegue o Vs. Seeker no Centro Pokémon de Vermilion para treinar em revanches nas rotas. Carregue Master Ball, Ultra Balls, Repels e cura antes do pós-jogo. Consulte os vídeos com os tempos de cada trecho.</p></div>
    <div class="guide-intro sh4-endings">
      <h3 lang="en">Sevii Islands</h3>
      <table>
        <thead lang="en"><tr><th scope="col">Island</th><th scope="col">What to do</th></tr></thead>
        <tbody>
          <tr><th scope="row">One</th><td>Receba Rock Smash, capture Moltres e volte para buscar o Ruby depois da Pokédex Nacional.</td></tr>
          <tr><th scope="row">Two</th><td>Fale com o pai de Lostelle e descubra onde procurá-la.</td></tr>
          <tr><th scope="row">Three</th><td>Enfrente os motoqueiros e resgate Lostelle em Berry Forest.</td></tr>
          <tr><th scope="row">Four</th><td>Pegue Waterfall em Icefall Cave e ajude Lorelei.</td></tr>
          <tr><th scope="row">Five</th><td>Entre no Rocket Warehouse com as duas senhas e recupere o Sapphire.</td></tr>
          <tr><th scope="row">Six</th><td>Use Cut na Dotted Hole e encontre o Sapphire antes de Gideon.</td></tr>
          <tr><th scope="row">Seven</th><td>Suba a Trainer Tower e abra as câmaras de Unown em Tanoby Key.</td></tr>
        </tbody>
      </table>
    </div>
    <ul class="sh4-references">
      <li><a href="https://bulbapedia.bulbagarden.net/wiki/Pok%C3%A9mon_FireRed_and_LeafGreen_Versions" target="_blank" rel="noopener">Versões de GBA, pós-jogo e exclusivos</a></li>
      <li><a href="https://bulbapedia.bulbagarden.net/wiki/Tanoby_Key" target="_blank" rel="noopener">Mapa do quebra-cabeça Tanoby Key</a></li>
      <li><a href="https://bulbapedia.bulbagarden.net/wiki/Appendix:FireRed_and_LeafGreen_walkthrough/Section_20" target="_blank" rel="noopener">Cerulean Cave e lendário errante</a></li>
    </ul>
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

function pfrPackHeader(name,cover,ids,earned) {
  const trophies = ids.map(i=>pokemonFireRed.trophies[i]);
  const count = ids.filter(i=>earned.has(i)).length;
  const percent = Math.floor(100*count/ids.length);
  return `<div class="pfr-pack-header">
    <img src="${cover}" alt="">
    <div><h3>${name}</h3><small>${count} of ${ids.length} Trophies</small></div>
    <div class="pfr-pack-progress">${medals(false,trophies)}
      <div class="progress" aria-label="${name} progress" role="progressbar" aria-valuenow="${percent}" aria-valuemin="0" aria-valuemax="100">
        <div class="fill" style="width:${percent}%"></div><span>${percent}%</span>
      </div>
    </div>
  </div>`;
}

// Synthetic completion rates. A stable seed keeps them consistent across reloads.
const pfrRarityRanges = {
  'pokeball-gold':[2.2,4.8], starter:[92,98],
  'badge-1':[81,89], 'badge-2':[72,82], 'badge-3':[61,72], 'badge-4':[48,61],
  'badge-5':[40,51], 'badge-6':[32,45], 'badge-7':[29,40], 'badge-8':[26,36],
  'hall-of-fame':[21,31], fossil:[75,85], ship:[66,76], rocket:[49,60],
  ghost:[44,55], snorlax:[42,54], 'master-ball':[34,46], lapras:[25,40],
  eevee:[33,47], dojo:[22,34], lab:[17,27], hm:[9,16],
  articuno:[13,19], zapdos:[18,25], moltres:[12,18], mewtwo:[7,10],
  pokedex:[16,24], berry:[22,33], warehouse:[10,17], gems:[9,16],
  'elite-rematch':[5,9], tower:[6,12], safari:[26,39], diploma:[3,5],
  'tanoby-unown':[5,10], 'roaming-legend':[3.5,7], 'pokedex-gold':[0.55,1.35],
};

const pfrRarityLabels = [
  [50,'Common','Comum'],
  [20,'Uncommon','Incomum'],
  [10,'Rare','Raro'],
  [5,'Very Rare','Muito raro'],
  [0,'Ultra Rare','Ultra raro'],
];

function pfrRarity(i) {
  const [min,max] = pfrRarityRanges[pfrTrophyRecords[i].art] ?? [10,20];
  const seed = Math.imul(pfrTrophyIds[i] + 73,2654435761) >>> 0;
  const percent = Math.round((min+(max-min)*seed/2**32)*100)/100;
  const [,english,portuguese] = pfrRarityLabels.find(([lower])=>percent>=lower);
  return {percent,english,portuguese};
}

function pfrRarityCell(i) {
  const {percent,english,portuguese} = pfrRarity(i);
  return `<div class="rarity pfr-rarity" title="Estimated rarity" data-estimated-rarity>
    <span class="pfr-rarity-number"><span class="pfr-rarity-symbol" aria-hidden="true"></span><span data-rarity-percent="${percent}">${percent.toFixed(2)}%</span></span>
    <small data-rarity-en="${english}" data-rarity-pt="${portuguese}">${english}</small>
  </div>`;
}

function renderPokemonFireRed(main) {
  const guide = page === 'pfr-guide';
  const game = pokemonFireRed;
  const earned = pfrProgress();
  const total = game.trophies.length;
  const completion = Math.floor(earned.size / total * 100);
  const stats = [[1,'Game owners (local)'],['—','Recent players'],[Number(earned.has(0)),'Platinum achievers (local)'],[completion+'%','Your completion'],[earned.size,'Trophies earned (local)'],[Number(earned.size===total),'100% completed (local)']];
  $('stats').innerHTML = stats.map(([value,label]) => `<div class="stat"><b>${value}</b><small>${label}</small></div>`).join('');
  const row = i => {
    const [tier,name,description,walkthrough] = game.trophies[i];
    const complete = earned.has(i);
    const header = `<div class="icon sh4-trophy-icon">${pfrTrophyBadge(i)}</div>
      <div class="entrytext">${guide?`<h3 lang="en">${name}</h3>`:`<b>${name}</b>`}<p lang="pt-BR">${description}</p></div>
      ${guide?'':pfrRarityCell(i)}
      <button class="tierbutton" data-pfr-i="${i}" ${i===0?'disabled':''} aria-label="${i===0?'Automatic platinum':(complete?'Unmark ':'Mark ')+name}">
        ${cup(tier)}<small>${complete?'Earned':i===0?'Auto':'Mark'}</small>
      </button>`;
    if (!guide) return `<div id="pfr-trophy-${pfrTrophyIds[i]}" class="trophy ${complete?'earned':''}" data-trophy-tier="${tier}">${header}</div>`;
    return `<article id="pfr-trophy-${pfrTrophyIds[i]}" class="guide-detail sh4-guide-entry" tabindex="-1" data-pfr-earned="${complete}">
      <div class="trophy sh4-guide-trophy ${complete?'earned':''}">${header}</div>
      <p class="sh4-trophy-walkthrough" lang="pt-BR">${walkthrough}</p>
      ${pfrTrophyVideos[i]?guideVideo(pfrTrophyVideos[i]):''}
      ${pfrChecklist(pfrTrophyIds[i])}
    </article>`;
  };
  main.innerHTML = `<div class="gamebar">
    <div class="crumb">${guide?'<a href="#guide-catalog" data-page="guide-catalog">Guides</a>':'<a href="#games" data-page="games">Games</a>'} ❯ ${game.name}${guide?' ❯ Trophy Guide':''}</div>
    <div class="tabs"><button ${pfrTrophyRoute} class="${guide?'':'active'}">Trophies</button><button ${game.route} class="${guide?'active':''}">Trophy Guide</button></div>
  </div>
  <div class="gamegrid ${guide?'guide-layout sh4-guide-layout':''}">
    <div class="sh4-main">
      ${guide?pfrGuideContent(earned):gameGuideShortcut('pfr')}
      <section class="guidebox">
        <h2 class="heading">${guide?'Trophy Details':game.name+' · Trophies'}</h2>
        ${guide?'':`<div class="tools">
          <input id="pfr-search" type="search" aria-label="Search trophies" placeholder="Search trophies">
          <select id="pfr-filter" aria-label="Filter trophies">${[
            ['all','All trophies'],['base','Base game'],['bonus','Bonus trophy pack'],['earned','Earned'],['locked','Unearned'],['p','Platinum'],['g','Gold'],['s','Silver'],['b','Bronze'],
          ].map(([value,label])=>`<option value="${value}">${label}</option>`).join('')}</select>
        </div>`}
        <div id="${guide?'pfr-guide-list':'pfr-list'}">
          <section data-trophy-pack="base" class="pfr-trophy-pack">
            ${pfrPackHeader('Base Game',game.coverPath,pfrBaseOrder,earned)}
            ${pfrBaseOrder.map(row).join('')}
          </section>
          <section data-trophy-pack="bonus" class="pfr-trophy-pack">
            <h3 class="heading">Bonus Trophy Pack 1</h3>
            ${pfrPackHeader('National Pokédex',pfrNationalDexCover,[pfrNationalDexIndex],earned)}
            ${row(pfrNationalDexIndex)}
          </section>
        </div>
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
  const id = pfrTrophyIds[index];
  const earned = pfrSavedTrophies();
  if (earned.has(id)) earned.delete(id);
  else earned.add(id);
  localStorage.setItem(pokemonFireRed.storageKey, JSON.stringify([...earned]));
  const scroll = window.scrollY;
  render();
  const updated = $('main').querySelector(`[data-pfr-i="${index}"]`);
  if (updated?.closest('[hidden]')) $('pfr-hide-earned')?.focus({preventScroll:true});
  else updated?.focus({preventScroll:true});
  window.scrollTo(0,scroll);
}
