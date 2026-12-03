// Dragon Ball Z: Buu's Fury (GBA, 2004).
const dbfChapters = [
  'The Other World','Great Saiyaman','World Tournament','Babidi','Majin Vegeta','Dragon Ball',
  'Majin Buu','Janemba','Super Buu','Fusion','Kid Buu','A New Beginning',
];
const dbfLongplay = 'DiMrC7asjV0';
const dbfChapterTimes = [113,1472,4153,6868,9747,11542,16970,18700,20750,23295,24605,31454];
const dbfExhibitVideo = {id:'rLBVgbXqBOc',title:'Localização das 40 peças no GBA',credit:'DannyGuerrero87'};

const dbfTrophyData = [
  ['p','Saviour of the Universe','Salvador do Universo','Earn all 23 other trophies.','Obtenha os outros 23 troféus.','dragon-ball',[],
    'A platina é liberada quando os outros 23 troféus estiverem marcados. Use os checklists para registrar itens por local e a lista de troféus para confirmar cada objetivo completo.'],
  ['b','Other World Champion','Campeão do Outro Mundo','Defeat Pikkon in the Other World Tournament.','Derrote Pikkon no Torneio do Outro Mundo.','pikkon',['STORY'],
    'Atravesse Snake Way, fale com King Yenma e siga Olibu até o treino do Grande Kaioh. No torneio, bloqueie ou saia da linha dos disparos de Pikkon, encurte a distância e ataque enquanto ele se recupera.'],
  ['b','A Hero in Disguise','Herói Disfarçado','Rescue Chobi from Musuka Circus.','Resgate Chobi do Musuka Circus.','saiyaman',['UNMISSABLE'],
    'No capítulo 2, vá à sala de Gohan no colégio de Hercule City e procure Bulma em West City para conseguir o disfarce. Depois das patrulhas e do resgate do prefeito, volte ao circo, retire Chobi do cercado e vença o tanque na saída.'],
  ['b','Junior Champion','Campeão Júnior','Win the Junior Division as Trunks.','Vença a divisão júnior como Trunks.','tournament',['STORY'],
    'No capítulo 3, vá a Papaya Island e fale com o pessoal do torneio. Na divisão júnior, use investidas e socos para manter os adversários à distância de um golpe. A final é contra Goten.'],
  ['s','King of the Demon Realm','Rei do Reino Demoníaco','Defeat Dabura aboard Babidi’s ship.','Derrote Dabura na nave de Babidi.','dabura',['STORY'],
    'Abra a entrada da nave com Gohan nível 85. No terceiro andar, recupere os três interruptores nas salas laterais ao sul, encaixe-os nas máquinas ao norte e ative-as. Desvie da cuspida de Dabura. Se virar pedra, alterne esquerda e direita para se soltar.'],
  ['b','A Prince’s Farewell','Despedida de um Príncipe','Finish Chapter 5: Majin Vegeta.','Conclua o capítulo 5: Majin Vegeta.','majin-vegeta',['UNMISSABLE'],
    'O capítulo continua depois do duelo entre Goku e Vegeta. Na luta final com Vegeta, distraia Buu até Babidi pousar, acerte Babidi e aproveite o intervalo em que Buu perde a proteção. Repita até disparar a cena do sacrifício.'],
  ['s','Seven Stars, One Wish','Sete Esferas, Um Desejo','Gather all seven Dragon Balls in Chapter 6.','Reúna as sete Esferas do Dragão no capítulo 6.','dragon-radar',['STORY','COLLECTABLE'],
    'Pegue o radar com Bulma antes de sair do Lookout. Troque de personagem conforme os portões e visite cada local do checklist. Guarde uma Bandana para entrar em Thieves Den e confirme as sete esferas antes de avançar no objetivo do Journal.'],
  ['b','Pharaoh’s Curse','Maldição do Faraó','Defeat Totenhotep and claim the 7-Star Dragon Ball.','Derrote Totenhotep e receba a esfera de 7 estrelas.','pyramid',['STORY'],
    'Na Kyodai Pyramid, acione os orbes para mover as plataformas e resgate os dois companheiros do Dr. Challenger. Recolha o adorno de Totenhotep, abra o baú do Pirozhki na sala além da arena e entregue o adorno ao arqueólogo do lado de fora.'],
  ['b','Legendary Showdown','Duelo Lendário','Defeat Broly and pick up Broly’s Crown.','Derrote Broly e recolha a coroa dele.','broly',['STORY','COLLECTABLE'],
    'Aceite o pedido do sacerdote de Nataday e suba até o vulcão com Goten. Veja de que lado Broly vai atacar, mude de linha e use socos ou rajadas nas aberturas. Pegue a Crown e volte ao sacerdote para receber a esfera de 4 estrelas.'],
  ['b','Fusion, Ha!','Fusão, Ha!','Perform the Fusion Dance to become Gotenks.','Execute a dança da fusão para se tornar Gotenks.','gotenks',['STORY'],
    'Durante o treinamento de Goten e Trunks, repita os comandos na ordem exibida. Confirme quando o jogo colocar Gotenks sob seu controle. Use ataques rápidos enquanto a fusão estiver ativa.'],
  ['s','Beyond Super Saiyan','Além do Super Saiyajin','Fight Majin Buu as Super Saiyan 3 Goku.','Enfrente Majin Buu como Goku Super Saiyajin 3.','ssj3',['STORY'],
    'No capítulo 7, avance até Goku enfrentar Majin Buu para ganhar tempo. A história ativa o Super Saiyajin 3. Use rajadas quando Buu estiver alinhado e aproveite as aberturas para acertar vários golpes de perto.'],
  ['s','Fusion Reborn','O Renascimento da Fusão','Defeat Super Janemba in HFIL.','Derrote Super Janemba no HFIL.','janemba',['STORY'],
    'Acione os botões que alternam os espinhos e encontre Vegeta. Abra o portão de nível 100 dele e salve antes das lutas. Destrua as cópias do primeiro Janemba antes de voltar ao corpo principal. Na segunda forma, ataque entre os teleportes e complete a sequência que transforma Goku e Vegeta em Gogeta.'],
  ['b','Unleashed Potential','Potencial Desperto','Complete Elder Kai’s training as Gohan.','Conclua o treinamento do Velho Kaioshin com Gohan.','gohan-ultimate',['UNMISSABLE'],
    'No capítulo 9, tire a Z-Sword no planeta dos Kaioshins seguindo os comandos da tela. Após a sequência do Velho Kaioshin, prossiga até Gohan retornar à Terra com seu novo poder.'],
  ['b','Two Saiyans, One Warrior','Dois Saiyajins, Um Guerreiro','Defeat Super Buu in the Potara fight as Vegito.','Vença a luta da fusão Potara como Vegito.','vegito',['STORY'],
    'No capítulo 10, reúna Goku e Vegeta para usar os brincos Potara. Com Vegito, mantenha a pressão no corpo a corpo. Saia da direção do raio quando Buu preparar a transformação em doce.'],
  ['g','Spirit Bomb Triumphant','Triunfo da Genki Dama','Defeat Kid Buu with the Spirit Bomb.','Derrote Kid Buu com a Genki Dama.','kid-buu',['STORY'],
    'Prepare Goku e Vegeta antes de voltar ao planeta dos Kaioshins. Mude de linha quando Kid Buu armar o Kamehameha e volte a bater depois que ele reaparecer. Nas duas etapas cronometradas, sobreviva até o relógio zerar. Na Genki Dama, aperte A repetidamente até encher a barra.'],
  ['s','Capsule Corp Curator','Curador da Capsule Corp','Complete the 15-piece Z-Fighter exhibit collection.','Complete a coleção de 15 peças dos Guerreiros Z.','museum',['COLLECTABLE','RNG'],
    'Confira as peças na sala a leste do saguão da Capsule Corp. O checklist mostra a rota de cada uma. Faça os portões do pós-jogo e reserve tempo para pescar Red Snapper para Korin.'],
  ['s','The Champ’s Museum','Museu do Campeão','Complete the 25-piece Hercule exhibit collection.','Complete a coleção de 25 peças do Mr. Satan.','hercule',['COLLECTABLE','SIDE QUEST'],
    'Confira a sala de exposição no Hercule Cafe, em Hercule City. Separe seis Bandanas, os itens para o faroleiro e um Steak para West City. Abra o checklist para acompanhar as 25 peças, incluindo as compras de Papaya Island, a corrida e o retorno à aeronave.'],
  ['g','Gogeta, Unlocked','Gogeta Liberado','Unlock and perform free-roam fusion as Gogeta.','Desbloqueie e use a fusão livre de Gogeta.','gogeta',['SIDE QUEST','COLLECTABLE'],
    'Complete as duas coleções, escolha Goku ou Vegeta e use Fusion para executar a sequência de botões fora da história. A luta contra Janemba já demonstra Gogeta no capítulo 8, enquanto o uso livre depende das 40 peças.'],
  ['b','The Kai’s Hidden Shop','A Loja Secreta dos Kaioshins','Find the hidden shop on the Planet of the Kais.','Encontre a loja secreta no planeta dos Kaioshins.','kai-store',['SIDE QUEST'],
    'Depois de Kid Buu, volte ao planeta dos Kaioshins pelo círculo de teletransporte do Lookout. Procure a parede rachada no extremo leste e quebre-a para revelar a loja. Confira o nível das peças de treino antes de gastar Zeni.'],
  ['s','No Gate Stands','Nenhum Portão de Pé','Open the four postgame exhibit gates listed in the guide.','Abra os quatro portões de colecionáveis listados no guia.','gate',['GRIND','SIDE QUEST'],
    'Treine Goku até 135, Gohan até 140, Trunks até 135 e Goten até 145 apenas se ainda faltarem níveis. Faça junto das coleções. A passagem de Gohan nível 100 em Diablo Desert abre o caminho para o portão de Trunks.'],
  ['s','Return to the Airship','De Volta à Aeronave','Defeat the Ultra Bio Mech and pick up the Collector’s Plate.','Derrote o Ultra Bio Mech e pegue o Collector’s Plate.','airship',['SIDE QUEST','COLLECTABLE'],
    'Depois de Kid Buu, localize a aeronave no norte do continente principal. Suba até o último andar e recolha o prato deixado pelo chefe. Essa visita é diferente da busca pela esfera de 5 estrelas no capítulo 6.'],
  ['b','A Gift from Dabura','Um Presente de Dabura','Receive the Crystal O-Yoroi from Dabura in Heaven.','Receba a Crystal O-Yoroi de Dabura no Céu.','crystal-armor',['SIDE QUEST'],
    'Use o círculo de Kami’s Lookout no pós-jogo para voltar ao Outro Mundo. Vá a Heaven e fale com Dabura. Basta receber a armadura, mesmo que o personagem ainda esteja abaixo do nível 155 exigido para equipá-la.'],
  ['b','Inside the Monster','Dentro do Monstro','Free the absorbed fighters and escape Super Buu.','Liberte os guerreiros absorvidos e escape de Super Buu.','super-buu',['UNMISSABLE'],
    'Depois de Vegito, siga Goku e Vegeta dentro de Buu. Atravesse as salas das cópias e liberte os personagens reais. Na luta final dessa área, fique perto para diminuir a exposição ao raio de doce, depois siga a saída quando a fuga começar.'],
  ['b','A New Beginning','Um Novo Começo','Watch the Chapter 12 epilogue.','Assista ao epílogo do capítulo 12.','sunrise',['STORY'],
    'Salve em um Save Circle antes do evento final. Quando terminar a exploração, entre no átrio da Capsule Corp e confirme a festa. Assista ao salto de dez anos e à cena com Uub até os créditos.'],
];

const dbfTrophyRecords = dbfTrophyData.map(([tier,title,portuguese,english,description,art,tags,walkthrough])=>({tier,title,portuguese,english,description,art,tags,walkthrough}));

const dbfTrophyOrder = [0,1,2,3,4,5,8,7,6,9,10,11,12,13,22,14,18,21,19,20,15,16,17,23];

const dbzBuusFury = {
  id: 'dbf',
  name: 'Dragon Ball Z: Buu’s Fury',
  title: 'Dragon Ball Z: Buu’s Fury Trophy Guide',
  platform: 'GBA',
  platformName: 'Game Boy Advance',
  route: 'data-page="dbf-guide"',
  hash: 'dragon-ball-z-buus-fury-guide',
  coverPath: 'assets/covers/dragon-ball-z-buus-fury-cover.webp',
  cover: () => `<div class="cover dbf-cover"><img src="${dbzBuusFury.coverPath}" alt=""></div>`,
  difficulty: '3/10',
  playthroughs: 1,
  hours: 20,
  storageKey: 'retroprofiles-dbf-v2',
  trophies: dbfTrophyRecords.map(({tier,title,description,walkthrough}) => [tier,title,description,walkthrough]),
};

const dbfTrophyRoute = 'data-page="dbf-trophies"';

function dbfTrophyBadge(i) {
  const {art} = dbfTrophyRecords[i];
  return `<span class="sh4-trophy-art dbf-trophy-art" data-art="${art}"><img src="assets/dbf-trophy-art/${art}.webp" alt="" loading="lazy"></span>`;
}

const dbfTrophyListText = {
  en: dbfTrophyRecords.map(({english}) => english),
  pt: dbfTrophyRecords.map(({portuguese}) => portuguese),
  secrets: [11,14,17,23],
};

const dbfTrophyVideos = Object.fromEntries([
  [1,1],[5,5],[6,6],[10,7],[11,8],[12,9],[13,10],[14,11],[23,12],
].map(([id,chapter]) => [id,{
  id:dbfLongplay,start:dbfChapterTimes[chapter-1],title:dbfChapters[chapter-1],credit:'Project Longplay (GBA)',
}]));
dbfTrophyVideos[15] = {id:'-ohvR-FF-I4',title:'Localização das 15 peças dos Guerreiros Z',credit:'Mr Cyrus'};
dbfTrophyVideos[16] = dbfExhibitVideo;
dbfTrophyVideos[17] = {id:'T9MQ61vU9oE',title:'Como liberar a fusão livre de Gogeta',credit:'Habib Jackson'};

function dbfProgress() {
  let saved = [];
  try {
    saved = JSON.parse(localStorage.getItem(dbzBuusFury.storageKey) || '[]');
  } catch {}
  const total = dbzBuusFury.trophies.length;
  const done = new Set(Array.isArray(saved) ? saved.filter(i => Number.isInteger(i) && i > 0 && i < total) : []);
  if (done.size === total - 1) done.add(0);
  return done;
}

function dbfListEntry() {
  const game = dbzBuusFury;
  return `<div class="entry">${game.cover()}<div class="entrytext"><a ${dbfTrophyRoute}>${game.name}</a><br><span class="platform">${game.platform}</span></div>${guideTrophySummary(game.trophies)}</div>`;
}

const dbfTrophyGroups = ['STORY','UNMISSABLE','SIDE QUEST','COLLECTABLE','GRIND','RNG']
  .map(label => [label,dbfTrophyOrder.filter(i => dbfTrophyRecords[i].tags.includes(label))]);

const dbfRoadmap = [
  ['The Other World to Majin Vegeta',
    'Nos capítulos 1–5, treine com Goku, resgate Chobi e vença a divisão júnior com Trunks. Guarde uma Bandana para Thieves Den e recolha as que sobrarem para as trocas de Fukurou Forest. Salve antes da nave de Babidi e faça as duas lutas da fase de Majin Vegeta.',
    [1,2,3,4,5]],
  ['The Dragon Balls and the Fusions',
    'Comece o capítulo 6 com o radar da Bulma e Trunks apto a abrir o portão de nível 80. Siga as sete esferas em ordem de estrela. Pegue Yamcha’s Bat no deserto, a coroa de Broly no vulcão e o baú do Pirozhki na pirâmide. Prossiga pela dança de Gotenks, pelo Super Saiyajin 3 e pelo HFIL.',
    [8,7,6,9,10,11]],
  ['Super Buu and the Spirit Bomb',
    'Nos capítulos 9–11, complete o treinamento de Gohan, use Vegito e resgate os guerreiros de dentro de Buu. Prepare Goku e Vegeta antes da luta final. Depois da Genki Dama, salve fora do átrio da Capsule Corp para manter acesso às atividades do pós-jogo.',
    [12,13,22,14]],
  ['Postgame: Exhibits, Gogeta and the Epilogue',
    'Planeje as viagens pelas peças de cada região. Faça a loja dos Kaioshins e Heaven na mesma ida ao Outro Mundo. Treine só quem precisa de nível para um portão. Refaça o trajeto da aeronave para o prato e complete as 40 peças antes de testar Gogeta. Termine no átrio da Capsule Corp depois de salvar.',
    [18,21,19,20,15,16,17,23,0]],
];

const dbfDragonBalls = [
  '1 estrela · Thieves Den. Trunks nível 80 abre o portão. Equipe Bandana antes de falar com o guarda e pegue a esfera na mesa do chefe.',
  '2 estrelas · Diablo Desert. Acione os quatro botões sob as pedras, embarque no trem e salve os passageiros dos inimigos.',
  '3 estrelas · Pilaf’s Castle. Abra a passagem na parede rachada, siga até a sala do trono e vença o guardião de Pilaf.',
  '4 estrelas · Nataday Village. Fale com o sacerdote, vença Broly com Goten no vulcão e volte à aldeia.',
  '5 estrelas · Mega-Fortress XJ-5. Intercepte a aeronave no mapa e derrote o Warlord. Depois de pegar a esfera, volte à saída em até três minutos.',
  '6 estrelas · Fukurou Forest. Pegue a Ninja Key no pedestal com cabeça de dragão e volte à porta perto do Save Circle. Derrote o chefe ninja e recolha a esfera.',
  '7 estrelas · Kyodai Pyramid. Resgate os companheiros do Dr. Challenger, pegue o adorno de Totenhotep e troque-o pela esfera na entrada.',
];

const dbfZExhibits = [
  'Goku’s Power Pole · Southwest Forest. Use Instant Transmission com Goku para chegar ao baú na borda nordeste da clareira da nave de Babidi.',
  'Yamcha’s Bat · Diablo Desert. Quebre com ki a pedra que esconde a peça na área dos botões do deserto.',
  'Gohan’s Training Sword · East District 439. Procure a caixa roxa no quarto do andar de cima da casa de Goku.',
  'Bansho Fan · East District 439. Após o portão de Gohan nível 140, pegue a chave na mesa da cabana do avô Gohan. Volte e quebre a quarta pedra a contar de cima para chegar ao baú.',
  'Ox-King’s Helmet · Depois de Kid Buu, fale com Ox-King na casa de Goku.',
  'King Kai’s Hammer · No planeta do Grande Kaioh, encontre Bubbles na caverna do treino de Olibu. Volte depois de Kid Buu se ele ainda não entregar a peça.',
  'Ginyu’s Ship · Fale com o cientista no prédio principal da Capsule Corp.',
  'Baba’s Crystal Ball · Depois de Kid Buu, fale com Baba no escritório de King Yenma.',
  'Mr. Popo’s Turban · Procure o baú oculto entre as duas árvores centrais do grupo de quatro, no canto noroeste de Kami’s Lookout.',
  'Broly’s Crown · Recolha a coroa após derrotar Broly no vulcão de Nataday.',
  'Android #20’s Hat · No pós-jogo, abra a passagem de Gohan nível 100 e o portão de Trunks nível 135 em Diablo Desert. Volte ao vagão dos passageiros e vença o Grand Mechanoid.',
  'Yajirobe’s Sword · Dê três voltas anti-horárias ao redor de Yajirobe no Lookout. Vá até a clareira da nave de Babidi em Southwest Forest para pegar a peça.',
  'Korin’s Cane · Pesque Red Snapper no píer de Thieves Den e leve-o a Korin. Equipamentos de mergulho ajudam na pesca. Salve antes de entregar o peixe.',
  'Grand Kai’s Boombox · Depois de Kid Buu, fale com o Grande Kaioh perto do carro dele.',
  'King Yenma’s Mug · No pós-jogo, abra o portão de Goten nível 145 no castelo de Pilaf. Volte à sala da esfera e derrote o Power Mechanoid da esquerda.',
];

const dbfHerculeExhibits = [
  'Punching Bag · Thieves Den. Use Instant Transmission com Goku para chegar ao baú no telhado da cabana do canto noroeste.',
  'Championship Belt · Entregue a quarta Bandana ao ninja além do portão de Goku nível 135 em Fukurou Forest.',
  'Weight Set · Entregue a sexta Bandana ao ninja em Fukurou Forest.',
  'Moustache Wax · Entregue a segunda Bandana ao ninja em Fukurou Forest.',
  'Sandwich · Entregue a primeira Bandana ao ninja em Fukurou Forest.',
  'Cape · Entregue a quinta Bandana ao ninja em Fukurou Forest.',
  'Autobiography · Entregue a terceira Bandana ao ninja em Fukurou Forest.',
  'Hercule Comic Book Issue #1 · Compre no Z-Mart de West City depois de Kid Buu.',
  'Hercule Action Figure · Entregue Hercule-ade ao faroleiro de Thieves Den.',
  'Piiza Action Figure · Entregue Root Beer ao faroleiro.',
  'Pirozhki Action Figure · Abra os baús da sala logo após a arena de Totenhotep na Kyodai Pyramid.',
  'Caroni Action Figure · No vulcão de Nataday, ative a ponte e explore o caminho a leste atrás da pedra quebrável.',
  'Hercule: The Movie · Na mansão de Mr. Satan, abra o baú ao lado da televisão.',
  'Key to West City · Entregue Elixir ao faroleiro.',
  'Boxing Gloves · Na floresta de East District 439, siga ao sul a partir do Save Circle e pegue o caminho mais abaixo para oeste. Procure atrás da árvore de frutas azuis.',
  'Collector’s Plate · Derrote o Ultra Bio Mech no último andar da aeronave do pós-jogo.',
  'Video Game · Entregue Super Elixir ao faroleiro.',
  'Hit Pop Single · Entregue Turkey ao faroleiro.',
  'Air Hercule Shoes · Fale com Sharpner na pista atrás da escola. Complete as três voltas em menos de 15 segundos para garantir a recompensa. Super Saiyajin facilita a corrida.',
  'Diploma · Entregue Dinosaur Tail ao faroleiro.',
  'Hair Care Products · Leve um Steak ao homem junto à caçamba verde em West City.',
  'Smoke and Mirrors · Use o teletransporte de Goku para alcançar o baú atrás das plantas no canto noroeste de West City.',
  'Warlord’s Sword · Volte às escadas perto do Save Circle da área do chefe ninja em Fukurou Forest. Siga para leste, vença os três samurais e abra o baú que aparece.',
  'Hercule Cereal · Compre na loja de lembranças de Papaya Island.',
  'Hercule Collectible Card Game · Compre na mesma loja em Papaya Island.',
];

const dbfChecklists = {
  6: ['As sete Esferas do Dragão', dbfDragonBalls],
  15: ['Z-Fighter Exhibits · 15 peças', dbfZExhibits],
  16: ['Hercule Exhibits · 25 peças', dbfHerculeExhibits],
  19: ['Os quatro portões principais de pós-jogo', [
    'Goku 135 · Fukurou Forest, acesso ao ninja das Bandanas.',
    'Gohan 140 · East District 439, caminho da Bansho Fan.',
    'Trunks 135 · Diablo Desert Express, caminho do chapéu do Android #20.',
    'Goten 145 · Pilaf’s Castle, caminho da caneca de King Yenma.',
  ]],
};

const dbfChecklistKey = 'retroprofiles-dbf-guide-v2';

function dbfChecklistState() {
  try {
    const saved = JSON.parse(localStorage.getItem(dbfChecklistKey));
    if (saved && typeof saved === 'object' && !Array.isArray(saved)) return saved;
  } catch {}
  return {};
}

function dbfChecklist(i) {
  if (!dbfChecklists[i]) return '';
  const [label,items] = dbfChecklists[i];
  const saved = dbfChecklistState();
  return `<details class="guide-checklist" lang="pt-BR">
    <summary>${esc(label)}</summary>
    ${items.map((item,index) => {
      const key = `${i}-${index}`;
      return `<label class="guide-check"><input type="checkbox" data-dbf-check="${key}" ${saved[key]?'checked':''}> ${esc(item)}</label>`;
    }).join('')}
  </details>`;
}

const dbfGuideSections = [
  ['dbf-overview','Overview'],
  ['dbf-roadmap','Roadmap'],
  ['dbf-strategies','Tips & Strategies'],
];

let dbfHideEarned = false;
let dbfActiveSection = 'dbf-overview';

function dbfTrophyLink(i, earned) {
  const [tier,name] = dbzBuusFury.trophies[i];
  return `<a class="${tier}" lang="en" href="#dbf-trophy-${i}" data-dbf-earned="${earned.has(i)}">${cup(tier,true)}${name}</a>`;
}

function dbfStageCards(ids, earned) {
  return `<div class="guide-cards">${ids.map(i => {
    const [tier,name,description] = dbzBuusFury.trophies[i];
    return `<div class="guide-card ${earned.has(i)?'earned':''}" data-dbf-earned="${earned.has(i)}">
      ${dbfTrophyBadge(i)}
      <a href="#dbf-trophy-${i}"><span class="${tier}" lang="en">${name}</span><small>${description}</small></a>
    </div>`;
  }).join('')}</div>`;
}

function dbfGuideContent(earned) {
  return `<section id="dbf-overview" tabindex="-1" class="guidebox" lang="pt-BR">
    <h2 class="heading" lang="en">Overview</h2>
    ${guideOverviewMetrics(dbzBuusFury)}
    <div class="guide-tags" lang="en">${dbfTrophyGroups.map(([label,ids]) =>
      `<div class="guide-tagrow">${guideTagBadge(label)}<div>${ids.map(i => dbfTrophyLink(i,earned)).join('')}</div></div>`
    ).join('')}</div>
    <div class="guide-intro"><p>Lista personalizada para o GBA. Uma campanha basta. Depois de Kid Buu, salve antes de confirmar a festa no átrio da Capsule Corp. Use esse save para a exploração e as coleções antes do epílogo.</p></div>
  </section>
  <section id="dbf-roadmap" tabindex="-1" class="guidebox" lang="pt-BR">
    <h2 class="heading" lang="en">Roadmap</h2>
    ${dbfRoadmap.map(([title,description,ids],stage) => `<section class="guide-stage">
      <h2 lang="en">Stage ${stage+1}: ${esc(title)}</h2>
      <p>${description}</p>
      ${dbfStageCards(ids,earned)}
    </section>`).join('')}
  </section>
  <section id="dbf-strategies" tabindex="-1" class="guidebox" lang="pt-BR">
    <h2 class="heading" lang="en">Tips &amp; Strategies</h2>
    <div class="guide-intro">
      <h3 lang="en">Combat &amp; Level Gates</h3>
      <p><strong>Combate.</strong> Invista em Strength se usa socos ou em Power se usa ataques de ki. Reforce Endurance se estiver levando muito dano. Segure R para defender e use disparos para quebrar pedras fora do alcance.</p>
      <p><strong>Treino.</strong> Faça os portões durante a rota das peças. Use pesos que o personagem já consiga equipar. As Kiloton Armbands exigem nível 150, acima dos portões das coleções. Para chegar a esses portões, use equipamento mais leve e volte às áreas com inimigos reforçados do capítulo 11.</p>
      <p><strong>Outros mundos.</strong> Depois de Kid Buu, use o novo círculo em Kami’s Lookout para procurar Bubbles, Baba, Grand Kai e Dabura. Na Terra, reserve seis Bandanas para o ninja, além da que o macaco rouba em Thieves Den.</p>
      <p><strong>Recompensas de sorte.</strong> Para Korin’s Cane, pesque Red Snapper no píer de Thieves Den. Deixe o peixe na bolsa, salve antes da troca e leve mais de um se a primeira entrega não render a peça.</p>
    </div>
    <div class="guide-intro"><h3 lang="en">Chapter Video Index</h3></div>
    <div class="guide-intro sh4-endings"><table lang="en">
      <thead><tr><th scope="col">#</th><th scope="col">Chapter</th><th scope="col">Video</th></tr></thead>
      <tbody>${dbfChapters.map((name,i) => `<tr><th scope="row">${i+1}</th><td>${esc(name)}</td><td><a href="https://www.youtube.com/watch?v=${dbfLongplay}&amp;t=${dbfChapterTimes[i]}s" target="_blank" rel="noopener" aria-label="Watch ${esc(name)}">Watch</a></td></tr>`).join('')}</tbody>
    </table></div>
    <div class="guide-intro"><p><a href="https://gamefaqs.gamespot.com/gba/920530-dragon-ball-z-buus-fury/faqs/32494" target="_blank" rel="noopener">Guia de T_Hayes</a> · <a href="https://www.supercheats.com/gameboyadvance/walkthroughs/dragonballzbuusfury-walkthrough01.txt" target="_blank" rel="noopener">Exhibit FAQ de lippy2k</a> · <a href="https://manuals.plus/m/82cf096086dcce476c73d2fdb5692b88441886ec403666d4448c46afae4e74d0" target="_blank" rel="noopener">Manual do GBA</a></p></div>
  </section>`;
}

function dbfSidebar(game, earned, completion) {
  const total = game.trophies.length;
  const totalPoints = game.trophies.reduce((sum,[tier]) => sum + tierPoints[tier],0);
  const wide = window.matchMedia?.('(min-width: 821px)').matches;
  return `<aside class="sh4-sidebar guide-side" aria-label="Dragon Ball Z: Buu’s Fury guide sidebar">
    <section class="guidebox sh4-game-card">
      <div class="sh4-sidebar-art dbf-sidebar-art"><img src="${game.coverPath}" alt="${game.name} (GBA)"></div>
      <div class="sh4-game-meta">
        <span class="platform">${game.platform}</span>
        <div>${medals(false,game.trophies)}<br><small>${total} Trophies · ${totalPoints.toLocaleString('en-US')} Points</small></div>
      </div>
    </section>
    <section class="guidebox sh4-progress" aria-labelledby="dbf-progress-title">
      <h2 id="dbf-progress-title" class="heading">Progress</h2>
      <div class="guide-options">
        <b>${earned.size} / ${total} earned · ${completion}%</b>
        <div class="progress" role="progressbar" aria-label="Trophies earned" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${earned.size}"><div class="fill" style="width:${completion}%"></div></div>
        <label><input type="checkbox" id="dbf-hide-earned" ${dbfHideEarned?'checked':''}> Hide earned trophies</label>
        <small>Custom trophies · Local progress</small>
      </div>
    </section>
    <details class="guidebox sh4-guide-contents dbf-guide-contents" ${wide?'open':''}>
      <summary class="heading">Guide Contents</summary>
      <div class="guide-index">
        ${dbfGuideSections.map(([id,label]) => `<a href="#${id}">${label}</a>`).join('')}
        ${dbfTrophyOrder.map(i => dbfTrophyLink(i,earned)).join('')}
      </div>
    </details>
  </aside>`;
}

function bindDbfGuide(main) {
  const hide = $('dbf-hide-earned');
  function applyFilters() {
    main.querySelectorAll('[data-dbf-earned="true"]').forEach(item => { item.hidden = dbfHideEarned; });
    main.querySelectorAll('.guide-tagrow,.guide-cards').forEach(group => {
      group.hidden = !group.querySelector('[data-dbf-earned]:not([hidden])');
    });
  }
  function highlight() {
    main.querySelectorAll('.dbf-guide-contents a').forEach(link => {
      const active = link.hash === '#' + dbfActiveSection;
      link.classList.toggle('active',active);
      if (active) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
  }
  hide.onchange = () => { dbfHideEarned = hide.checked; applyFilters(); };
  main.querySelectorAll('[data-dbf-check]').forEach(input => {
    input.onchange = () => {
      const saved = dbfChecklistState();
      const key = input.dataset.dbfCheck;
      if (input.checked) saved[key] = true;
      else delete saved[key];
      localStorage.setItem(dbfChecklistKey,JSON.stringify(saved));
    };
  });
  main.querySelectorAll('a[href^="#dbf-"]').forEach(link => {
    link.onclick = event => {
      const target = $(link.hash.slice(1));
      if (!target || target.hidden) return;
      event.preventDefault();
      dbfActiveSection = target.id;
      highlight();
      target.focus({preventScroll:true});
      target.scrollIntoView({block:'start'});
    };
  });
  applyFilters();
  highlight();
}

function renderDbzBuusFury(main) {
  const guide = page === 'dbf-guide';
  const game = dbzBuusFury;
  const earned = dbfProgress();
  const total = game.trophies.length;
  const completion = Math.floor(earned.size / total * 100);
  const stats = [[1,'Game owners (local)'],['—','Recent players'],[Number(earned.has(0)),'Platinum achievers (local)'],[completion+'%','Your completion'],[earned.size,'Trophies earned (local)'],[Number(earned.has(0)),'100% completed (local)']];
  $('stats').innerHTML = stats.map(([value,label]) => `<div class="stat"><b>${value}</b><small>${label}</small></div>`).join('');
  const rows = dbfTrophyOrder.map(i => {
    const [tier,name,description,walkthrough] = game.trophies[i];
    const complete = earned.has(i);
    const header = `<div class="icon sh4-trophy-icon">${dbfTrophyBadge(i)}</div>
      <div class="entrytext">${guide?`<h3 lang="en">${name}</h3>`:`<b>${name}</b>`}<p lang="pt-BR">${description}</p></div>
      ${guide?'':'<div class="rarity">—<small>No rarity data</small></div>'}
      <button class="tierbutton" data-dbf-i="${i}" ${i===0?'disabled':''} aria-label="${i===0?'Automatic platinum':(complete?'Unmark ':'Mark ')+name}">
        ${cup(tier)}<small>${complete?'Earned':i===0?'Auto':'Mark'}</small>
      </button>`;
    if (!guide) return `<div id="dbf-trophy-${i}" class="trophy ${complete?'earned':''}" data-trophy-tier="${tier}">${header}</div>`;
    return `<article id="dbf-trophy-${i}" class="guide-detail sh4-guide-entry" tabindex="-1" data-dbf-earned="${complete}">
      <div class="trophy sh4-guide-trophy ${complete?'earned':''}">${header}</div>
      <p class="sh4-trophy-walkthrough" lang="pt-BR">${walkthrough}</p>
      ${dbfTrophyVideos[i]?guideVideo(dbfTrophyVideos[i]):''}
      ${dbfChecklist(i)}
    </article>`;
  }).join('');
  main.innerHTML = `<div class="gamebar">
    <div class="crumb">${guide?'<a href="#guide-catalog" data-page="guide-catalog">Guides</a>':'<a href="#games" data-page="games">Games</a>'} ❯ ${game.name}${guide?' ❯ Trophy Guide':''}</div>
    <div class="tabs"><button ${dbfTrophyRoute} class="${guide?'':'active'}">Trophies</button><button ${game.route} class="${guide?'active':''}">Trophy Guide</button></div>
  </div>
  <div class="gamegrid ${guide?'guide-layout sh4-guide-layout':''}">
    <div class="sh4-main">
      ${guide?dbfGuideContent(earned):gameGuideShortcut('dbf')}
      <section class="guidebox">
        <h2 class="heading">${guide?'Trophy Details':game.name+' · Trophies'}</h2>
        ${guide?'':`<div class="tools">
          <input id="dbf-search" type="search" aria-label="Search trophies" placeholder="Search trophies">
          <select id="dbf-filter" aria-label="Filter trophies">${[
            ['all','All trophies'],['earned','Earned'],['locked','Unearned'],['p','Platinum'],['g','Gold'],['s','Silver'],['b','Bronze'],
          ].map(([value,label])=>`<option value="${value}">${label}</option>`).join('')}</select>
        </div>`}
        <div id="${guide?'dbf-guide-list':'dbf-list'}">${rows}</div>
        ${guide?'':'<div id="dbf-trophy-empty" class="empty" role="status" hidden>No trophies found.</div>'}
      </section>
    </div>
    ${guide?dbfSidebar(game,earned,completion):gameSidebar('dbf',earned,game.trophies)}
  </div>`;
  if (guide) bindDbfGuide(main);
}

function toggleDbfTrophy(button) {
  const index = Number(button.dataset.dbfI);
  if (!Number.isInteger(index) || index < 1 || index >= dbzBuusFury.trophies.length) return;
  const earned = dbfProgress();
  if (earned.has(index)) earned.delete(index);
  else earned.add(index);
  localStorage.setItem(dbzBuusFury.storageKey, JSON.stringify([...earned].filter(i => i > 0)));
  const scroll = window.scrollY;
  render();
  const updated = $('main').querySelector(`[data-dbf-i="${index}"]`);
  if (updated?.closest('[hidden]')) $('dbf-hide-earned')?.focus({preventScroll:true});
  else updated?.focus({preventScroll:true});
  window.scrollTo(0,scroll);
}
