// Dragon Ball Z: Buu's Fury (GBA, 2004) — custom trophy list and guide.
const dbfChapters = [
  'The Other World','Great Saiyaman','World Tournament','Babidi','Majin Vegeta','Dragon Ball',
  'Majin Buu','Janemba','Super Buu','Fusion','Kid Buu','A New Beginning',
];

const dbfDragonBalls = ['Thieves Den','Diablo Desert','Pilaf’s Castle','Nataday Village (4 estrelas)','Fukurou Forest','Kyodai Pyramid (7 estrelas)','Mega-Fortress XJ-5 (fortaleza voadora)'];

const dbfZExhibits = ['Goku’s Power Pole','Yamcha’s Bat','Gohan’s Training Sword','Bansho Fan','Ox-King’s Helmet','King Kai’s Hammer','Ginyu’s Ship','Baba’s Crystal Ball','Mr. Popo’s Turban','Broly’s Crown','Android #20’s Hat','Yajirobe’s Sword','Korin’s Cane','Grand Kai’s Boombox','King Yenma’s Mug'];

const dbfHerculeExhibits = ['Punching Bag','Championship Belt','Weight Set','Moustache Wax','Sandwich','Cape','Autobiography','Hercule Comic Book Issue #1','Hercule Action Figure','Piiza Action Figure','Pirozhki Action Figure','Caroni Action Figure','Hercule: The Movie','Key To West City','Boxing Gloves','Collector’s Plate','Video Game','Hit Pop Single','Air Hercule Shoes','Diploma','Hair Care Products','Smoke And Mirrors','Warlord’s Sword','Hercule Cereal','Hercule Collectible Card Game'];

const dbfChapterTip = (n, extra = '') => `É o capítulo ${n} (${dbfChapters[n-1]}). Fale com todos os personagens, siga os objetivos do menu e treine nos mapas antes das lutas principais: subir de nível e distribuir os pontos de atributo faz muita diferença.${extra ? ' ' + extra : ''}`;

const dbfTrophyData = [
  ['p','Saviour of the Universe','Salvador do Universo','Earn every other trophy.','Obtenha todos os outros troféus.','dragon-ball',[],
    'Marque os outros 34 troféus conforme cumprir cada objetivo. A platina é liberada automaticamente pelo RetroProfiles.'],
  ['b','The Other World','O Outro Mundo','Complete Chapter 1: The Other World.','Conclua o Capítulo 1: The Other World.','halo',['STORY'],
    dbfChapterTip(1,'O jogo começa com Goku treinando no planeta do Grande Kaioh e termina no Torneio do Outro Mundo contra Pikkon. Aproveite para aprender os comandos de combate e de ki.')],
  ['b','Great Saiyaman','Grande Saiyaman','Complete Chapter 2: Great Saiyaman.','Conclua o Capítulo 2: Great Saiyaman.','saiyaman',['STORY'],dbfChapterTip(2)],
  ['b','World Tournament','Torneio Mundial','Complete Chapter 3: World Tournament.','Conclua o Capítulo 3: World Tournament.','tournament',['STORY'],dbfChapterTip(3)],
  ['b','Babidi','Babidi','Complete Chapter 4: Babidi.','Conclua o Capítulo 4: Babidi.','babidi',['STORY'],
    dbfChapterTip(4,'A nave de Babidi tem interruptores que abrem as portas de cada andar; explore tudo antes de descer.')],
  ['s','Prince of Destruction','Príncipe da Destruição','Complete Chapter 5: Majin Vegeta.','Conclua o Capítulo 5: Majin Vegeta.','majin-vegeta',['STORY'],
    dbfChapterTip(5,'O capítulo termina na luta entre Goku e Majin Vegeta. Chegue com o nível alto e itens de cura.')],
  ['b','Dragon Ball','Esferas do Dragão','Complete Chapter 6: Dragon Ball.','Conclua o Capítulo 6: Dragon Ball.','dragon-radar',['STORY'],
    dbfChapterTip(6,'Você joga com Trunks e Goten: pegue o radar com a Bulma, junte as sete Esferas do Dragão pelo mundo e enfrente Broly. Use o checklist para marcar as esferas.')],
  ['b','Majin Buu','Majin Buu','Complete Chapter 7: Majin Buu.','Conclua o Capítulo 7: Majin Buu.','fat-buu',['STORY'],
    dbfChapterTip(7,'Você joga com Goku e Gotenks contra Majin Buu. Mantenha distância, ataque nas aberturas e use a fusão de Goten e Trunks quando o jogo liberar.')],
  ['s','Janemba','Janemba','Complete Chapter 8: Janemba.','Conclua o Capítulo 8: Janemba.','janemba',['STORY'],
    dbfChapterTip(8,'Goku e Vegeta atravessam o Inferno (HFIL) até Janemba e Super Janemba. Neste capítulo você também controla Gogeta na luta final.')],
  ['b','Super Buu','Super Buu','Complete Chapter 9: Super Buu.','Conclua o Capítulo 9: Super Buu.','super-buu',['STORY'],dbfChapterTip(9)],
  ['s','Fusion','Fusão','Complete Chapter 10: Fusion.','Conclua o Capítulo 10: Fusion.','vegito',['STORY'],
    dbfChapterTip(10,'Neste capítulo você controla Vegito contra Super Buu.')],
  ['g','Spirit Bomb Triumphant','Triunfo da Genki Dama','Defeat Kid Buu.','Derrote Kid Buu.','kid-buu',['STORY'],
    'Kid Buu é o chefe final, no capítulo 11. Ele é rápido e regenera: suba de nível bastante antes, leve muitos itens de cura e use os ataques de ki mais fortes. A luta termina com a Genki Dama.'],
  ['b','A New Beginning','Um Novo Começo','Watch the finale, Chapter 12: A New Beginning.','Assista ao final, Capítulo 12: A New Beginning.','sunrise',['STORY'],
    'Depois de Kid Buu, todos os personagens ficam disponíveis até você iniciar o final na Capsule Corp. Termine tudo o que quiser antes: o capítulo 12 é só a sequência final, os créditos e o Dragon Ranking.'],
  ['b','Pharaoh’s Curse','Maldição do Faraó','Defeat Totenhotep in the Kyodai Pyramid.','Derrote Totenhotep na pirâmide Kyodai.','pyramid',['STORY'],
    'Na busca pelas Esferas, a pirâmide Kyodai guarda o faraó Totenhotep, uma múmia de faixas douradas. Depois da luta, pegue o adorno de cabeça dele, resgate os homens do Dr. Challenger e fale com ele para receber a esfera de 7 estrelas.'],
  ['s','Dabura','Dabura','Defeat Dabura.','Derrote Dabura.','dabura',['STORY'],
    'Dabura, o rei dos demônios, é o chefe mais forte até aquele ponto da história. Treine antes, leve itens de cura e fique longe da cuspida que transforma em pedra.'],
  ['b','Village Hero','Herói da Aldeia','Get the 4-Star Ball from the priest of Nataday Village.','Pegue a esfera de 4 estrelas com o sacerdote de Nataday.','four-star',['SIDE QUEST'],
    'O sacerdote de Nataday guarda a esfera de 4 estrelas no colar e só a entrega depois que você derrota o monstro que ameaça a aldeia.'],
  ['b','Radar Online','Radar Ligado','Get the Dragon Radar from Bulma.','Receba o Radar do Dragão da Bulma.','radar',['STORY'],
    'No capítulo 6, Goku pede que Trunks e Goten busquem o Radar do Dragão com a Bulma. É nesse momento que Goten entra na equipe.'],
  ['s','Z Fighter Curator','Curador dos Guerreiros Z','Submit all 15 Z-Fighter Exhibits to Capsule Corp.','Entregue as 15 peças dos Guerreiros Z na Capsule Corp.','museum',['COLLECTABLE'],
    'São 15 peças espalhadas pelo mundo, algumas atrás de portões de personagem. Cada uma vai para a sala de exposição da Capsule Corp. Use o checklist e o vídeo para encontrar todas.'],
  ['s','Hercule Fan Club','Fã-Clube do Mr. Satan','Submit all 25 Hercule Exhibits to the Hercule Cafe.','Entregue as 25 peças do Mr. Satan no Hercule Cafe.','hercule',['COLLECTABLE'],
    'São 25 peças, e elas ficam expostas no Hercule Cafe, em Hercule City. Uma delas é a espada do Warlord. Use o checklist e o vídeo para encontrar todas.'],
  ['g','Fusion Dance','Dança da Fusão','Unlock Gogeta.','Desbloqueie Gogeta.','gogeta',['UNLOCKABLE'],
    'Com as 15 peças dos Guerreiros Z e as 25 do Mr. Satan entregues nos museus, Goku e Vegeta ganham a habilidade Fusion. Selecione o ícone, aperte B e acerte a sequência de 5 botões na tela. Gogeta dura 5 minutos e já aparece no capítulo 8, mas o troféu exige liberar a fusão para uso livre.'],
  ['b','Kai Shopper','Freguês dos Kaioshins','Visit the Kai Store.','Visite a loja dos Kaioshins.','kai-store',['UNLOCKABLE'],
    'Depois de vencer Buu, vá ao planeta dos Kaioshins, siga até o mapa mais à direita e quebre a rachadura na parede. A loja vende alguns dos melhores itens do jogo, como as Kiloton Armbands e Boots, que dobram a experiência ganha.'],
  ['s','Armor of Darkness','Armadura das Trevas','Open the level 120 Vegeta gate and claim the Armor of Darkness.','Abra o portão de Vegeta nível 120 e pegue a Armadura das Trevas.','armor',['UNLOCKABLE','GRIND'],
    'A Armadura das Trevas recupera HP quando você ataca corpo a corpo e exige nível 86 para equipar. Segundo guias de jogadores, ela fica atrás de um portão de Vegeta de nível 120 na Southwest Forest. Treine Vegeta até lá.'],
  ['b','Gatekeeper','Guardião do Portão','Break open a character gate.','Abra um portão de personagem.','gate',['COLLECTABLE'],
    'Os portões de personagem mostram o rosto e o nível exigido. Volte com o personagem certo no nível pedido e quebre o portão para pegar o que está atrás.'],
  ['s','Century Mark','Marca do Século','Raise a character to level 100.','Leve um personagem ao nível 100.','level-100',['GRIND'],
    'Inimigos mais fortes no pós-jogo dão muita experiência. Use o tempo no mapa para treinar o personagem que precisa abrir os portões mais altos.'],
  ['b','Golden Warrior','Guerreiro Dourado','Transform into a Super Saiyan.','Transforme-se em Super Saiyajin.','ssj',['STORY'],
    'A transformação em Super Saiyajin aparece logo no começo da história. Ela gasta ki enquanto está ativa, mas aumenta muito o dano: use nas lutas mais difíceis.'],
  ['b','Warlord','Senhor da Guerra','Defeat the Warlord.','Derrote o Warlord.','airship',['STORY'],
    'O Warlord é um vilão que você enfrenta várias vezes ao longo da história (no jogo anterior, ele só era mencionado). Ataque nas aberturas e use rajadas de ki à distância. Marque o troféu na primeira vitória. O vídeo de todos os chefes mostra as lutas.'],
  ['s','Super Saiyan 3','Super Saiyajin 3','Unlock Goku’s Super Saiyan 3.','Libere o Super Saiyajin 3 do Goku.','ssj3',['STORY'],
    'Segundo os guias, o Super Saiyajin 3 só fica disponível depois de derrotar Majin Buu, e Goku precisa estar transformado em Super Saiyajin antes de subir para o nível 3. Ative a transformação uma vez para marcar o troféu.'],
  ['s','Ultimate Potential','Potencial Máximo','Unlock Gohan’s Ultimate form.','Libere a forma Ultimate do Gohan.','gohan-ultimate',['STORY'],
    'Gohan desperta o potencial com o Velho Kaioshin, e a forma Ultimate passa a substituir o Super Saiyajin dele. Ative a forma uma vez para marcar.'],
  ['b','Little Brother','Irmãozinho','Open a level 100 Goten gate.','Abra um portão do Goten de nível 100.','goten-gate',['COLLECTABLE','GRIND'],
    'Os portões do Goten exigem que ele esteja no nível 100. Treine Goten no pós-jogo, onde os inimigos dão mais experiência, e volte aos portões com o rosto dele.'],
  ['s','Return from HFIL','De Volta do Inferno','Defeat the past enemies waiting in HFIL.','Derrote os inimigos antigos no Inferno (HFIL).','hfil',['UNLOCKABLE'],
    'O Inferno (HFIL) aparece no capítulo 8, e o vídeo mostra lutas contra vilões antigos da série nessa área. A wiki não detalha quando essas lutas ficam disponíveis, então procure por elas no pós-jogo e vença todas.'],
  ['b','Heavenly Gift','Presente do Céu','Talk to Dabura in Heaven to get the Crystal O-Yoroi.','Fale com Dabura no Céu para ganhar a Crystal O-Yoroi.','crystal-armor',['SIDE QUEST'],
    'Depois de derrotado, Dabura vai para o Céu. Encontre-o lá e converse com ele para receber a Crystal O-Yoroi, uma armadura que fortalece os ataques de energia (exige nível 155 para equipar).'],
  ['b','Full Squad','Equipe Completa','Raise Goku, Gohan, Goten, Trunks and Vegeta to level 50.','Leve Goku, Gohan, Goten, Trunks e Vegeta ao nível 50.','squad',['GRIND'],
    'Cada personagem sobe de nível separadamente. Alterne entre eles nos mapas mais fortes do pós-jogo até os cinco chegarem ao nível 50. Use o checklist para acompanhar.'],
  ['s','Legendary Super Saiyan','Super Saiyajin Lendário','Defeat Broly.','Derrote Broly.','broly',['STORY'],
    'No capítulo 6, Goten enfrenta Broly durante a busca pelas esferas. Broly bate muito forte: mantenha distância, use rajadas de ki e cure-se entre os ataques. A coroa dele é uma das peças dos Guerreiros Z.'],
  ['b','Other World Champion','Campeão do Outro Mundo','Defeat Pikkon in the Other World Tournament.','Derrote Pikkon no Torneio do Outro Mundo.','pikkon',['STORY'],
    'É a luta final do capítulo 1. Pikkon é rápido: bloqueie os golpes, rebata as rajadas de ki com ataques corpo a corpo no momento certo e puna nas aberturas.'],
  ['b','Fusion Ha!','Fusão, Ha!','Fuse Goten and Trunks into Gotenks.','Funda Goten e Trunks em Gotenks.','gotenks',['STORY'],
    'Gotenks aparece no capítulo 7 contra Majin Buu. Selecione o ícone Fusion com Goten ou Trunks, aperte B e acerte a sequência de 5 botões. A fusão dura 5 minutos, e Gotenks chega até o Super Saiyajin 3.'],
];

const dbfTrophyRecords = dbfTrophyData.map(([tier,title,portuguese,english,description,art,tags,walkthrough])=>({tier,title,portuguese,english,description,art,tags,walkthrough}));

const dbfTrophyOrder = [
  0,
  33,1,24,2,25,3,14,4,5,16,15,13,32,6,34,7,26,8,27,9,10,11,12,
  22,28,23,31,29,17,18,19,20,21,30,
];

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
  hours: 30,
  storageKey: 'retroprofiles-dbf-v1',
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
  secrets: [19,21],
};

const dbfTrophyVideos = {
  1: {id:'jE3-3oLHFas',title:'Capítulo 1: The Other World',credit:'Lord N-Zo'},
  2: {id:'eU_AAd4nfso',title:'Capítulo 2: Great Saiyaman',credit:'Lord N-Zo'},
  3: {id:'rNYfRJ0vGSM',title:'Capítulo 3: World Tournament',credit:'Lord N-Zo'},
  4: {id:'kNkNy60AJGk',title:'Capítulo 4: Babidi',credit:'Lord N-Zo'},
  5: {id:'QcdHZ4LPPnQ',title:'Capítulo 5: Majin Vegeta',credit:'Lord N-Zo'},
  6: {id:'-ySapJ3tBBA',title:'Capítulo 6: Dragon Ball',credit:'Lord N-Zo'},
  7: {id:'wuygHRT6uBI',title:'Capítulo 7: Majin Buu',credit:'Lord N-Zo'},
  8: {id:'g5pZPiPhs-k',title:'Capítulo 8: Janemba',credit:'Lord N-Zo'},
  9: {id:'gz3_4AFDxUA',title:'Capítulo 9: Super Buu',credit:'Lord N-Zo'},
  10: {id:'D9od5CkHSDA',title:'Capítulo 10: Fusion',credit:'Lord N-Zo'},
  11: {id:'WEIdu213Tnw',title:'Capítulo 11: Kid Buu (chefe final)',credit:'Lord N-Zo'},
  12: {id:'zdu1PdHUFJI',title:'Capítulo 12: A New Beginning',credit:'Lord N-Zo'},
  13: {id:'YkGY_-8Orjw',title:'Todos os chefes',credit:'Crazy Ghost'},
  14: {id:'YkGY_-8Orjw',title:'Todos os chefes',credit:'Crazy Ghost'},
  17: {id:'-ohvR-FF-I4',title:'Todas as peças dos Guerreiros Z',credit:'Mr Cyrus'},
  18: {id:'k0gVxOjweTE',title:'Todas as peças do Mr. Satan',credit:'Mr Cyrus'},
  19: {id:'T9MQ61vU9oE',title:'Como desbloquear Gogeta',credit:'Habib Jackson'},
  32: {id:'mI8chU3oN-o',title:'Goten contra Broly',credit:'RetroHaven'},
  33: {id:'TKsWCFpmr8E',title:'Goku contra Pikkon',credit:'Shadowlinkex'},
  34: {id:'i4iqAtxdkHY',title:'Gotenks contra Majin Buu',credit:'RetroHaven'},
  25: {id:'YkGY_-8Orjw',title:'Todos os chefes',credit:'Crazy Ghost'},
  29: {id:'I-NdtzNK0S4',title:'Lutas contra inimigos antigos no HFIL',credit:'Supersaiyajjin'},
};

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

const dbfTrophyGroups = ['STORY','UNMISSABLE','SIDE QUEST','COLLECTABLE','UNLOCKABLE','GRIND']
  .map(label => [label,dbfTrophyOrder.filter(i => label === 'UNMISSABLE' ? dbfTrophyRecords[i].tier !== 'p' : dbfTrophyRecords[i].tags.includes(label))]);

const dbfRoadmap = [
  ['From the Other World to Majin Vegeta',
    'Vença Pikkon no Torneio do Outro Mundo e siga a história até a luta de Goku contra Majin Vegeta. Fale com todo mundo, faça as missões que aparecerem e treine nos mapas antes dos chefes. Dabura aparece na nave de Babidi. Transforme-se em Super Saiyajin assim que puder.',
    [33,1,24,2,25,3,14,4,5]],
  ['Dragon Balls, Majin Buu & Janemba',
    'Receba o radar da Bulma e junte as sete esferas pelo mundo, incluindo a da aldeia Nataday e a da pirâmide Kyodai, e derrote Broly com Goten. Depois vêm Gotenks contra Majin Buu, o Super Saiyajin 3 do Goku e o desvio pelo Inferno contra Janemba, com Gogeta na luta final.',
    [16,15,13,32,6,34,7,26,8]],
  ['Super Buu to Kid Buu',
    'Gohan volta com a forma Ultimate. Enfrente Super Buu, controle Vegito na fusão e derrote Kid Buu no chefe final. Depois de Kid Buu o mundo fica aberto com todos os personagens até você iniciar o final na Capsule Corp, então faça o pós-jogo antes disso.',
    [27,9,10,11,12]],
  ['Postgame: Gates, Exhibits & Gogeta',
    'Treine os personagens para abrir os portões de nível, vença os vilões antigos no HFIL, entregue as 15 peças dos Guerreiros Z na Capsule Corp e as 25 do Mr. Satan no Hercule Cafe para liberar Gogeta, visite a loja dos Kaioshins, fale com Dabura no Céu e pegue a Armadura das Trevas.',
    [22,28,23,31,29,17,18,19,20,21,30,0]],
];

const dbfChecklists = {
  12: ['Capítulos', dbfChapters.map((name,i) => `Capítulo ${i+1}: ${name}`)],
  31: ['Nível 50', ['Goku','Gohan','Goten','Trunks','Vegeta']],
  6: ['Esferas do Dragão', dbfDragonBalls],
  17: ['Peças dos Guerreiros Z (Capsule Corp)', dbfZExhibits],
  18: ['Peças do Mr. Satan (Hercule Cafe)', dbfHerculeExhibits],
};

const dbfChecklistKey = 'retroprofiles-dbf-guide-v1';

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
    <div class="guide-intro"><p>Platina personalizada para o RPG de ação de Game Boy Advance que cobre a saga Majin Buu. Uma única partida basta: a história tem 12 capítulos e o resto é pós-jogo (portões de nível, HFIL, peças do museu, Gogeta e a loja dos Kaioshins). Nada é perdível: depois de Kid Buu o mundo fica aberto com todos os personagens até você iniciar o final na Capsule Corp.</p></div>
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
    <div class="guide-intro"><h3 lang="en">Chapters</h3></div>
    <div class="guide-intro sh4-endings"><table lang="en">
      <thead><tr><th scope="col">#</th><th scope="col">Chapter</th></tr></thead>
      <tbody>${dbfChapters.map((name,i) => `<tr><th scope="row">${i+1}</th><td>${esc(name)}</td></tr>`).join('')}</tbody>
    </table></div>
    <div class="guide-intro"><p>Cada nível dá pontos para distribuir entre força, resistência, ki e vida: priorize vida e o atributo do seu ataque principal. Os portões de personagem mostram o nível exigido, então anote onde estão e volte depois. As 15 peças dos Guerreiros Z (Capsule Corp) e as 25 do Mr. Satan (Hercule Cafe) liberam juntas a fusão de Gogeta. As Kiloton Armbands e Boots da loja dos Kaioshins dobram a experiência ganha e são o melhor jeito de treinar.</p></div>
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
    <div class="crumb"><a href="#guides" data-page="guide-catalog">Guides</a> ❯ ${game.name}${guide?' ❯ Trophy Guide':''}</div>
    <div class="tabs"><button ${dbfTrophyRoute} class="${guide?'':'active'}">Trophies</button><button ${game.route} class="${guide?'active':''}">Trophy Guide</button></div>
  </div>
  <div class="gamegrid ${guide?'guide-layout sh4-guide-layout':''}">
    <div class="sh4-main">
      ${guide?dbfGuideContent(earned):gameGuideShortcut('dbf')}
      <section class="guidebox">
        <h2 class="heading">${guide?'Trophy Guide':game.name+' · Trophies'}</h2>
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
