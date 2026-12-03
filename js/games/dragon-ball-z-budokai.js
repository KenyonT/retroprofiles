// Dragon Ball Z: Budokai (PS2, 2002) — trophy list that mirrors the RetroAchievements base set
// (game 20444, 61 achievements by Delmaru) plus a platinum, with a RetroProfiles guide.
const dbbSagas = [
  ['Saiyan Saga','Saga Saiyajin',7],
  ['Namek Saga','Saga de Namekusei',10],
  ['Android Saga','Saga dos Androides',12],
];

// Episodes that only appear after Story Mode is cleared once (the ~40% unlock-rate ones on RA),
// and the villain "What If" finales among them.
const dbbReplayEpisodes = [2,3,7,9,11,12,16,17,19,22,23,28,29];
const dbbWhatIfEpisodes = [7,16,17,28,29];

const dbbFighters = ['Goku','Kid Gohan','Teen Gohan','Vegeta','Krillin','Trunks','Piccolo','Tien','Yamcha','Raditz','Nappa','Ginyu','Recoome','Zarbon','Dodoria','Frieza','16','17','18','19','Cell','Hercule','Great Saiyaman'];
const dbbFighterPt = {'Kid Gohan':'Gohan criança','Teen Gohan':'Gohan adolescente','Krillin':'Kuririn','Tien':'Tenshinhan','Raditz':'Raditz','Recoome':'Recoome','Frieza':'Freeza','16':'Androide 16','17':'Androide 17','18':'Androide 18','19':'Androide 19','Hercule':'Mr. Satan','Great Saiyaman':'Grande Saiyaman'};

const dbbEpisodeTip = (index, extra = '') => {
  let n = index, saga = 0;
  while (n > dbbSagas[saga][2]) { n -= dbbSagas[saga][2]; saga++; }
  const replay = dbbReplayEpisodes.includes(index);
  const base = replay
    ? `É o episódio ${n} da ${dbbSagas[saga][1]}, um dos que só aparecem depois de terminar o Story Mode uma vez: volte ao Story Mode, entre na saga e jogue os episódios marcados como novos.`
    : `É o episódio ${n} da ${dbbSagas[saga][1]}, parte da primeira passada pelo Story Mode.`;
  return `${base} Os episódios valem em qualquer dificuldade. Antes das lutas, equipe no Skill Edit as melhores cápsulas do personagem do episódio.${extra ? ' ' + extra : ''}`;
};

const dbbBreakthroughTip = name => `Junte as sete Esferas do Dragão e invoque Shenron no Skill Edit: ele oferece a cápsula Breakthrough de três personagens sorteados. Escolha ${dbbFighterPt[name] || name}. A cápsula libera todos os golpes especiais, transformações e golpes físicos do personagem, mas ocupa os sete espaços. Salve antes de invocar: se ${dbbFighterPt[name] || name} não aparecer entre as três opções, carregue o save e tente de novo. As esferas são gastas no desejo.`;

const dbbTrophyData = [
  ['p','Legendary Fighter','Lutador Lendário','Earn every other trophy.','Obtenha todos os outros troféus.','platinum',[],
    'Marque os outros 61 troféus conforme cumprir cada objetivo. A platina é liberada automaticamente pelo RetroProfiles.'],
  // Saiyan Saga (1–7)
  ['b','Mysterious Alien Attack!!','Ataque Alienígena Misterioso!!','Finish Episode 1 of Saiyan Story','Termine o Episódio 1 da Saga Saiyajin','saiyan-1',['STORY'],
    dbbEpisodeTip(1,'É a chegada de Raditz e o primeiro episódio do jogo: aproveite para aprender combos, defesa e o lançamento de ki.')],
  ['b','A Mutually Deadly Foe','Um Inimigo Mortal para Ambos','Finish Episode 2 of Saiyan Story','Termine o Episódio 2 da Saga Saiyajin','saiyan-2',['STORY','UNLOCKABLE'],dbbEpisodeTip(2)],
  ['b','Saiyan Attack!!','Ataque Saiyajin!!','Finish Episode 3 of Saiyan Story','Termine o Episódio 3 da Saga Saiyajin','saiyan-3',['STORY','UNLOCKABLE'],
    dbbEpisodeTip(3,'Você joga com Piccolo contra Nappa. Segundo guias de jogadores, vencer este episódio também pode render cápsulas de Esfera do Dragão, então vale repetir para juntar esferas.')],
  ['b','Goku’s Quiet Fury','A Fúria Silenciosa de Goku','Finish Episode 4 of Saiyan Story','Termine o Episódio 4 da Saga Saiyajin','saiyan-4',['STORY'],dbbEpisodeTip(4)],
  ['b','Super Duel!','Super Duelo!','Finish Episode 5 of Saiyan Story','Termine o Episódio 5 da Saga Saiyajin','saiyan-5',['STORY'],dbbEpisodeTip(5)],
  ['b','Show Gohan’s True Power','Mostre o Verdadeiro Poder de Gohan','Finish Episode 6 of Saiyan Story','Termine o Episódio 6 da Saga Saiyajin','saiyan-6',['STORY'],
    dbbEpisodeTip(6,'Terminar a Saga Saiyajin libera Raditz, Nappa e Vegeta para os outros modos.')],
  ['b','Vegeta, Saiyan Prince','Vegeta, Príncipe dos Saiyajins','Finish Episode 7 of Saiyan Story','Termine o Episódio 7 da Saga Saiyajin','saiyan-7',['STORY','UNLOCKABLE'],
    dbbEpisodeTip(7,'É o episódio “What If” da saga: você joga com Vegeta numa versão alternativa em que ele vence Goku, Kuririn e Gohan.')],
  // Namek Saga (8–17)
  ['b','Let’s Go To Namek!','Vamos para Namekusei!','Finish Episode 1 of Namekian Story','Termine o Episódio 1 da Saga de Namekusei','namek-1',['STORY'],dbbEpisodeTip(8)],
  ['b','Vegeta’s Attack!','O Ataque de Vegeta!','Finish Episode 2 of Namekian Story','Termine o Episódio 2 da Saga de Namekusei','namek-2',['STORY','UNLOCKABLE'],
    dbbEpisodeTip(9,'Terminar este episódio libera Zarbon.')],
  ['b','Goku’s Arrival','A Chegada de Goku','Finish Episode 3 of Namekian Story','Termine o Episódio 3 da Saga de Namekusei','namek-3',['STORY'],dbbEpisodeTip(10)],
  ['b','The Road to Super Saiyan','O Caminho para o Super Saiyajin','Finish Episode 4 of Namekian Story','Termine o Episódio 4 da Saga de Namekusei','namek-4',['STORY','UNLOCKABLE'],dbbEpisodeTip(11)],
  ['b','Frieza? Or Vegeta?','Freeza? Ou Vegeta?','Finish Episode 5 of Namekian Story','Termine o Episódio 5 da Saga de Namekusei','namek-5',['STORY','UNLOCKABLE'],dbbEpisodeTip(12)],
  ['b','Goku’s Revival','O Retorno de Goku','Finish Episode 6 of Namekian Story','Termine o Episódio 6 da Saga de Namekusei','namek-6',['STORY'],dbbEpisodeTip(13)],
  ['b','The Legendary Super Saiyan','O Lendário Super Saiyajin','Finish Episode 7 of Namekian Story','Termine o Episódio 7 da Saga de Namekusei','namek-7',['STORY'],dbbEpisodeTip(14)],
  ['b','A Quiet But Fierce Battle','Uma Batalha Silenciosa, mas Feroz','Finish Episode 8 of Namekian Story','Termine o Episódio 8 da Saga de Namekusei','namek-8',['STORY'],
    dbbEpisodeTip(15,'Terminar a Saga de Namekusei libera Freeza, Ginyu e Recoome, além do Super Saiyajin do Goku.')],
  ['b','Raging Frieza','Freeza Furioso','Finish Episode 9 of Namekian Story','Termine o Episódio 9 da Saga de Namekusei','namek-9',['STORY','UNLOCKABLE'],
    dbbEpisodeTip(16,'Começa o “What If” de Freeza: você joga com ele numa versão em que ele vence Goku, Piccolo, Vegeta, Kuririn e Gohan. Segundo guias de jogadores, este episódio dá três cápsulas por conclusão, então é bom para farmar.')],
  ['b','The True Ruler','O Verdadeiro Soberano','Finish Episode 10 of Namekian Story','Termine o Episódio 10 da Saga de Namekusei','namek-10',['STORY','UNLOCKABLE'],
    dbbEpisodeTip(17,'É o fim do “What If” de Freeza: ele faz o pedido às esferas e parte para a Terra.')],
  // Android Saga (18–29)
  ['b','A New Threat','Uma Nova Ameaça','Finish Episode 1 of Android Story','Termine o Episódio 1 da Saga dos Androides','android-1',['STORY'],
    dbbEpisodeTip(18,'Segundo guias de jogadores, este episódio dá a cápsula da jaqueta de Trunks (Mystery Fiber Jacket).')],
  ['b','Super Saiyan Vegeta','Vegeta Super Saiyajin','Finish Episode 2 of Android Story','Termine o Episódio 2 da Saga dos Androides','android-2',['STORY','UNLOCKABLE'],
    dbbEpisodeTip(19,'Terminar este episódio libera a Androide 18.')],
  ['b','A Wicked Omen','Um Presságio Maligno','Finish Episode 3 of Android Story','Termine o Episódio 3 da Saga dos Androides','android-3',['STORY'],dbbEpisodeTip(20)],
  ['b','Sneaky Cell','Cell Traiçoeiro','Finish Episode 4 of Android Story','Termine o Episódio 4 da Saga dos Androides','android-4',['STORY'],dbbEpisodeTip(21)],
  ['b','Vegeta’s Confidence!','A Confiança de Vegeta!','Finish Episode 5 of Android Story','Termine o Episódio 5 da Saga dos Androides','android-5',['STORY','UNLOCKABLE'],
    dbbEpisodeTip(22,'Terminar este episódio libera o Super Vegeta.')],
  ['b','Perfect Form Cell Complete!!','Cell Perfeito Completo!!','Finish Episode 6 of Android Story','Termine o Episódio 6 da Saga dos Androides','android-6',['STORY','UNLOCKABLE'],
    dbbEpisodeTip(23,'Terminar este episódio libera Trunks.')],
  ['b','Cell’s Game Begins','Começam os Jogos de Cell','Finish Episode 7 of Android Story','Termine o Episódio 7 da Saga dos Androides','android-7',['STORY'],dbbEpisodeTip(24)],
  ['b','A Warrior Beyond Goku','Um Guerreiro Além de Goku','Finish Episode 8 of Android Story','Termine o Episódio 8 da Saga dos Androides','android-8',['STORY'],dbbEpisodeTip(25)],
  ['b','Gohan Explodes','Gohan Explode','Finish Episode 9 of Android Story','Termine o Episódio 9 da Saga dos Androides','android-9',['STORY'],dbbEpisodeTip(26)],
  ['b','The Final Battle!!','A Batalha Final!!','Finish Episode 10 of Android Story','Termine o Episódio 10 da Saga dos Androides','android-10',['STORY'],
    dbbEpisodeTip(27,'É o fim da primeira passada pelo Story Mode. Terminar a Saga dos Androides libera Cell, o Androide 17 e o Gohan adolescente, e a partir daqui os episódios novos aparecem nas três sagas.')],
  ['b','Aim For Perfect Form!','Rumo à Forma Perfeita!','Finish Episode 11 of Android Story','Termine o Episódio 11 da Saga dos Androides','android-11',['STORY','UNLOCKABLE'],
    dbbEpisodeTip(28,'Começa o “What If” de Cell, com você no controle dele. Terminar este episódio libera o Androide 16 e Yamcha.')],
  ['b','A Cold-Blooded Assassin','Um Assassino a Sangue-Frio','Finish Episode 12 of Android Story','Termine o Episódio 12 da Saga dos Androides','android-12',['STORY','UNLOCKABLE'],
    dbbEpisodeTip(29,'É o fim do “What If” de Cell, o último episódio do jogo.')],
  // World Tournament (30–32)
  ['b','Tournament Winner - Novice','Campeão do Torneio - Novice','Win the Tournament at Novice level, any character','Vença o Torneio no nível Novice, com qualquer personagem','tournament-novice',['DIFFICULTY SPECIFIC'],
    'O World Tournament é uma chave eliminatória: vença todas as lutas até a final. Jogar o lutador para fora do ringue também vale vitória. O nível Novice já vem liberado, e o prêmio em zeni é a principal fonte de dinheiro do jogo.'],
  ['b','Tournament Winner - Adept','Campeão do Torneio - Adept','Win the Tournament at Adept level, any character','Vença o Torneio no nível Adept, com qualquer personagem','tournament-adept',['DIFFICULTY SPECIFIC'],
    'Depois de vencer o Novice, compre a cápsula cinza do torneio Adept na loja do Mr. Popo (8.000 zeni). Vencer o Adept também libera o Mr. Satan. Use o lutador em que você tem mais cápsulas e capriche nas saídas de ringue.'],
  ['b','Tournament Winner - Advanced','Campeão do Torneio - Advanced','Win the Tournament at Advanced level, any character','Vença o Torneio no nível Advanced, com qualquer personagem','tournament-advanced',['DIFFICULTY SPECIFIC'],
    'Depois de vencer o Adept, compre a cápsula do torneio Advanced na loja do Mr. Popo (8.000 zeni). Os adversários são bem mais fortes: monte um personagem completo no Skill Edit antes. Vencer o Advanced libera o Grande Saiyaman e paga o maior prêmio do torneio.'],
  // Breakthroughs (33–55)
  ...dbbFighters.map(name => ['b',`Breakthrough - ${name}`,`Breakthrough - ${dbbFighterPt[name] || name}`,
    `Obtain All 7 Dragon Balls and Wish for ${name === 'Trunks' ? 'Trunks’' : name + '’s'} Breakthrough`,
    `Junte as 7 Esferas do Dragão e peça o Breakthrough de ${dbbFighterPt[name] || name}`,
    'bt-' + name.toLowerCase().replace(/\s+/g,'-'),['COLLECTABLE','GRIND'],dbbBreakthroughTip(name)]),
  // Legend of Hercule (56–58)
  ['s','This Is The Legend of Hercule','Esta É a Lenda do Mr. Satan','Finish Legend of Hercule on Novice Difficulty or Higher','Termine a Lenda do Mr. Satan na dificuldade Novice ou maior','hercule-novice',['DIFFICULTY SPECIFIC','UNLOCKABLE'],
    'The Legend of Hercule é um modo extra que recria a versão “oficial” dos Jogos de Cell, em que o Mr. Satan é o herói. Para liberar: vença o torneio Adept (libera o Mr. Satan), compre a cápsula do torneio Advanced na loja do Mr. Popo e a próxima cápsula oferecida é a do modo. Termine na dificuldade Advanced e os três troféus do modo saem juntos.'],
  ['g','All About Hercule, Hear it Here','Tudo Sobre o Mr. Satan, Ouça Aqui','Finish Legend of Hercule on Adept Difficulty or Higher','Termine a Lenda do Mr. Satan na dificuldade Adept ou maior','hercule-adept',['DIFFICULTY SPECIFIC','UNLOCKABLE'],
    'Mesmo modo do troféu anterior. Terminar na dificuldade Advanced também conta para este, então vá direto para a mais difícil se o seu Mr. Satan já estiver bem equipado.'],
  ['g','Hercule IS The Absolute Legend','Mr. Satan É a Lenda Absoluta','Finish Legend of Hercule on Advanced Difficulty','Termine a Lenda do Mr. Satan na dificuldade Advanced','hercule-advanced',['DIFFICULTY SPECIFIC','UNLOCKABLE'],
    'É o troféu mais difícil do set. O Mr. Satan é fraco por natureza: compre e equipe as melhores cápsulas dele (o Breakthrough do Mr. Satan resolve isso de uma vez) e use as saídas de ringue a seu favor. Terminar aqui também libera os dois troféus anteriores.'],
  // Capsules (59–61)
  ['g','The Ultimate Move Collector','O Colecionador Supremo de Golpes','Obtain All Red and Blue Capsules in the Game','Obtenha todas as cápsulas vermelhas e azuis do jogo','capsules-red-blue',['COLLECTABLE','GRIND'],
    'As cápsulas vermelhas são golpes especiais e as azuis são golpes físicos. Elas vêm da loja do Mr. Popo, dos prêmios do torneio e dos episódios do Story Mode. A seção “Recommended” da loja muda cada vez que você sai e entra de novo, então visite-a com frequência. Farme zeni vencendo o torneio no nível mais alto que você consegue.'],
  ['g','Fashionista','Fashionista','Obtain All Green Capsules in the Game [No Breakthroughs Required]','Obtenha todas as cápsulas verdes do jogo [Breakthroughs não são necessários]','capsules-green',['COLLECTABLE','GRIND'],
    'As cápsulas verdes são equipamentos e itens de apoio, como a jaqueta de Trunks e a nave de Freeza (12.000 zeni na seção “Recommended”, ocupa três espaços). Os Breakthroughs não contam para este troféu. Algumas cápsulas verdes vêm de episódios do Story Mode, o resto da loja do Mr. Popo.'],
  ['g','Total Breakthrough','Breakthrough Total','Obtain All Breakthroughs','Obtenha todos os Breakthroughs','total-breakthrough',['COLLECTABLE','GRIND'],
    'São 23 Breakthroughs, um para cada lutador, e cada um exige um novo conjunto de sete esferas: 161 Esferas do Dragão no total. Cada esfera custa 8.000 zeni na loja do Mr. Popo, mas também aparece nas cápsulas sorteadas (Gamble) por menos. Use o checklist para acompanhar quais personagens faltam e salve antes de cada invocação para escolher o que precisa.'],
];

const dbbTrophyRecords = dbbTrophyData.map(([tier,title,portuguese,english,description,art,tags,walkthrough])=>({tier,title,portuguese,english,description,art,tags,walkthrough}));

const dbbTrophyOrder = [
  1,4,5,6, 8,10,13,14,15, 18,20,21,24,25,26,27,
  2,3,7, 9,11,12,16,17, 19,22,23,28,29,
  30,31,32, 56,57,58,
  59,60, ...dbbFighters.map((_,i) => 33 + i), 61, 0,
];

const dbzBudokai = {
  id: 'dbb',
  name: 'Dragon Ball Z: Budokai',
  title: 'Dragon Ball Z: Budokai Trophy Guide',
  platform: 'PS2',
  platformName: 'PlayStation 2',
  route: 'data-page="dbb-guide"',
  hash: 'dragon-ball-z-budokai-guide',
  coverPath: 'assets/covers/dragon-ball-z-budokai-cover.svg',
  cover: () => `<div class="cover dbb-cover"><img src="${dbzBudokai.coverPath}" alt=""></div>`,
  difficulty: '4/10',
  playthroughs: 2,
  hours: 50,
  storageKey: 'retroprofiles-dbb-v1',
  trophies: dbbTrophyRecords.map(({tier,title,description,walkthrough}) => [tier,title,description,walkthrough]),
};

const dbbTrophyRoute = 'data-page="dbb-trophies"';

function dbbTrophyBadge(i) {
  const {art} = dbbTrophyRecords[i];
  return `<span class="sh4-trophy-art dbb-trophy-art" data-art="${art}"><img src="assets/dbb-trophy-art/${art}.svg" alt="" loading="lazy"></span>`;
}

const dbbTrophyListText = {
  en: dbbTrophyRecords.map(({english}) => english),
  pt: dbbTrophyRecords.map(({portuguese}) => portuguese),
  secrets: dbbWhatIfEpisodes,
};

const dbbTrophyVideos = {};

function dbbProgress() {
  let saved = [];
  try {
    saved = JSON.parse(localStorage.getItem(dbzBudokai.storageKey) || '[]');
  } catch {}
  const total = dbzBudokai.trophies.length;
  const done = new Set(Array.isArray(saved) ? saved.filter(i => Number.isInteger(i) && i > 0 && i < total) : []);
  if (done.size === total - 1) done.add(0);
  return done;
}

function dbbListEntry() {
  const game = dbzBudokai;
  return `<div class="entry">${game.cover()}<div class="entrytext"><a ${dbbTrophyRoute}>${game.name}</a><br><span class="platform">${game.platform}</span></div>${guideTrophySummary(game.trophies)}</div>`;
}

const dbbTrophyGroups = ['STORY','UNLOCKABLE','DIFFICULTY SPECIFIC','COLLECTABLE']
  .map(label => [label,dbbTrophyOrder.filter(i => dbbTrophyRecords[i].tags.includes(label))]);

const dbbRoadmap = [
  ['Story Mode: First Run',
    'Jogue o Story Mode do começo ao fim, em qualquer dificuldade. Na primeira passada aparecem 16 episódios: 4 da Saga Saiyajin, 5 da de Namekusei e 7 da dos Androides. Cada saga concluída libera lutadores (os Saiyajins, as Forças Especiais Ginyu e Freeza, Cell e os Androides), e terminar tudo libera os episódios novos.',
    [1,4,5,6,8,10,13,14,15,18,20,21,24,25,26,27]],
  ['Story Mode: New Episodes & What If',
    'Volte ao Story Mode: as três sagas ganham episódios novos, 13 no total, incluindo os “What If” em que você joga com Vegeta, Freeza e Cell. Vários deles liberam lutadores (Zarbon, Androide 18, Super Vegeta, Trunks, Androide 16 e Yamcha).',
    [2,3,7,9,11,12,16,17,19,22,23,28,29]],
  ['World Tournament & Legend of Hercule',
    'Vença o torneio Novice, compre a cápsula do Adept na loja do Mr. Popo (8.000 zeni) e vença de novo, o que libera o Mr. Satan. Compre o Advanced e vença para liberar o Grande Saiyaman. A cápsula seguinte da loja é a do modo The Legend of Hercule: termine-o na dificuldade Advanced para levar os três troféus do modo de uma vez.',
    [30,31,32,56,57,58]],
  ['Capsules & Breakthroughs',
    'O resto é farm de zeni: vença torneios, compre cápsulas na loja do Mr. Popo (a seção “Recommended” muda sempre que você sai e entra) e junte Esferas do Dragão. São 23 Breakthroughs, um por lutador, cada um com sete esferas. Salve antes de cada invocação de Shenron para poder escolher o personagem que falta.',
    [59,60,...dbbFighters.map((_,i) => 33 + i),61,0]],
];

const dbbChecklists = {
  61: ['Breakthroughs', dbbFighters.map(name => dbbFighterPt[name] || name)],
};

const dbbChecklistKey = 'retroprofiles-dbb-guide-v1';

function dbbChecklistState() {
  try {
    const saved = JSON.parse(localStorage.getItem(dbbChecklistKey));
    if (saved && typeof saved === 'object' && !Array.isArray(saved)) return saved;
  } catch {}
  return {};
}

function dbbChecklist(i) {
  if (!dbbChecklists[i]) return '';
  const [label,items] = dbbChecklists[i];
  const saved = dbbChecklistState();
  return `<details class="guide-checklist" lang="pt-BR">
    <summary>${esc(label)}</summary>
    ${items.map((item,index) => {
      const key = `${i}-${index}`;
      return `<label class="guide-check"><input type="checkbox" data-dbb-check="${key}" ${saved[key]?'checked':''}> ${esc(item)}</label>`;
    }).join('')}
  </details>`;
}

const dbbGuideSections = [
  ['dbb-overview','Overview'],
  ['dbb-roadmap','Roadmap'],
  ['dbb-strategies','Tips & Strategies'],
];

let dbbHideEarned = false;
let dbbActiveSection = 'dbb-overview';

function dbbTrophyLink(i, earned) {
  const [tier,name] = dbzBudokai.trophies[i];
  return `<a class="${tier}" lang="en" href="#dbb-trophy-${i}" data-dbb-earned="${earned.has(i)}">${cup(tier,true)}${name}</a>`;
}

function dbbStageCards(ids, earned) {
  return `<div class="guide-cards">${ids.map(i => {
    const [tier,name,description] = dbzBudokai.trophies[i];
    return `<div class="guide-card ${earned.has(i)?'earned':''}" data-dbb-earned="${earned.has(i)}">
      ${dbbTrophyBadge(i)}
      <a href="#dbb-trophy-${i}"><span class="${tier}" lang="en">${name}</span><small>${description}</small></a>
    </div>`;
  }).join('')}</div>`;
}

const dbbUnlocks = [
  ['Raditz, Nappa, Vegeta','Terminar a Saga Saiyajin'],
  ['Freeza, Ginyu, Recoome, Goku Super Saiyajin','Terminar a Saga de Namekusei'],
  ['Cell, Androide 17, Gohan adolescente','Terminar a Saga dos Androides'],
  ['Zarbon','Episódio “Vegeta’s Attack!” (Namekusei 2)'],
  ['Dodoria','Derrotar Recoome com Vegeta'],
  ['Androide 18','Episódio “Super Saiyan Vegeta” (Androides 2)'],
  ['Super Vegeta','Episódio “Vegeta’s Confidence!” (Androides 5)'],
  ['Trunks','Episódio “Perfect Form Cell Complete!!” (Androides 6)'],
  ['Androide 16, Yamcha','Episódio “Aim For Perfect Form!” (Androides 11)'],
  ['Mr. Satan','Vencer o World Tournament Adept'],
  ['Grande Saiyaman','Vencer o World Tournament Advanced'],
];

function dbbGuideContent(earned) {
  return `<section id="dbb-overview" tabindex="-1" class="guidebox" lang="pt-BR">
    <h2 class="heading" lang="en">Overview</h2>
    ${guideOverviewMetrics(dbzBudokai)}
    <div class="guide-tags" lang="en">${dbbTrophyGroups.map(([label,ids]) =>
      `<div class="guide-tagrow">${guideTagBadge(label)}<div>${ids.map(i => dbbTrophyLink(i,earned)).join('')}</div></div>`
    ).join('')}</div>
    <div class="guide-intro"><p>Lista espelhada no set base do RetroAchievements para o jogo de luta de PlayStation 2 (Dimps, 2002): os mesmos 61 objetivos, com os nomes e as descrições originais em inglês, mais uma platina. A história tem duas passadas: a primeira mostra 16 episódios e, ao terminar, aparecem mais 13, incluindo os “What If” de Vegeta, Freeza e Cell. Nada é perdível. O grosso do tempo vai no farm de zeni para as cápsulas e para as 161 Esferas do Dragão dos 23 Breakthroughs.</p></div>
  </section>
  <section id="dbb-roadmap" tabindex="-1" class="guidebox" lang="pt-BR">
    <h2 class="heading" lang="en">Roadmap</h2>
    ${dbbRoadmap.map(([title,description,ids],stage) => `<section class="guide-stage">
      <h2 lang="en">Stage ${stage+1}: ${esc(title)}</h2>
      <p>${description}</p>
      ${dbbStageCards(ids,earned)}
    </section>`).join('')}
  </section>
  <section id="dbb-strategies" tabindex="-1" class="guidebox" lang="pt-BR">
    <h2 class="heading" lang="en">Tips &amp; Strategies</h2>
    <div class="guide-intro"><h3 lang="en">Unlockable fighters</h3></div>
    <div class="guide-intro sh4-endings"><table>
      <thead><tr><th scope="col">Lutador</th><th scope="col">Como liberar</th></tr></thead>
      <tbody>${dbbUnlocks.map(([who,how]) => `<tr><th scope="row">${esc(who)}</th><td>${esc(how)}</td></tr>`).join('')}</tbody>
    </table></div>
    <div class="guide-intro"><h3 lang="en">Capsules</h3><p>Cada personagem tem uma bandeja de sete espaços no Skill Edit. Cápsulas vermelhas são golpes especiais, azuis são golpes físicos e verdes são equipamentos e itens de apoio. As cinzas da loja do Mr. Popo liberam modos (torneios Adept e Advanced e The Legend of Hercule) e as Esferas do Dragão. A seção “Recommended” da loja muda sempre que você sai e entra de novo; as cápsulas sorteadas (Gamble) são mais baratas e às vezes trazem esferas.</p></div>
    <div class="guide-intro"><h3 lang="en">Shenron &amp; Breakthroughs</h3><p>Com as sete esferas, invoque Shenron no Skill Edit. Ele oferece o Breakthrough de três personagens sorteados; a cápsula libera todo o arsenal do lutador e ocupa a bandeja inteira. Salve antes de invocar para poder repetir o sorteio carregando o save. As fontes sobre o jogo são guias de jogadores da época, então os valores em zeni e as recompensas de cada episódio podem variar um pouco.</p></div>
  </section>`;
}

function dbbSidebar(game, earned, completion) {
  const total = game.trophies.length;
  const totalPoints = game.trophies.reduce((sum,[tier]) => sum + tierPoints[tier],0);
  const wide = window.matchMedia?.('(min-width: 821px)').matches;
  return `<aside class="sh4-sidebar guide-side" aria-label="Dragon Ball Z: Budokai guide sidebar">
    <section class="guidebox sh4-game-card">
      <div class="sh4-sidebar-art dbb-sidebar-art"><img src="${game.coverPath}" alt="${game.name} (PS2)"></div>
      <div class="sh4-game-meta">
        <span class="platform">${game.platform}</span>
        <div>${medals(false,game.trophies)}<br><small>${total} Trophies · ${totalPoints.toLocaleString('en-US')} Points</small></div>
      </div>
    </section>
    <section class="guidebox sh4-progress" aria-labelledby="dbb-progress-title">
      <h2 id="dbb-progress-title" class="heading">Progress</h2>
      <div class="guide-options">
        <b>${earned.size} / ${total} earned · ${completion}%</b>
        <div class="progress" role="progressbar" aria-label="Trophies earned" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${earned.size}"><div class="fill" style="width:${completion}%"></div></div>
        <label><input type="checkbox" id="dbb-hide-earned" ${dbbHideEarned?'checked':''}> Hide earned trophies</label>
        <small>Based on the RetroAchievements set · Local progress</small>
      </div>
    </section>
    <details class="guidebox sh4-guide-contents dbb-guide-contents" ${wide?'open':''}>
      <summary class="heading">Guide Contents</summary>
      <div class="guide-index">
        ${dbbGuideSections.map(([id,label]) => `<a href="#${id}">${label}</a>`).join('')}
        ${dbbTrophyOrder.map(i => dbbTrophyLink(i,earned)).join('')}
      </div>
    </details>
  </aside>`;
}

function bindDbbGuide(main) {
  const hide = $('dbb-hide-earned');
  function applyFilters() {
    main.querySelectorAll('[data-dbb-earned="true"]').forEach(item => { item.hidden = dbbHideEarned; });
    main.querySelectorAll('.guide-tagrow,.guide-cards').forEach(group => {
      group.hidden = !group.querySelector('[data-dbb-earned]:not([hidden])');
    });
  }
  function highlight() {
    main.querySelectorAll('.dbb-guide-contents a').forEach(link => {
      const active = link.hash === '#' + dbbActiveSection;
      link.classList.toggle('active',active);
      if (active) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
  }
  hide.onchange = () => { dbbHideEarned = hide.checked; applyFilters(); };
  main.querySelectorAll('[data-dbb-check]').forEach(input => {
    input.onchange = () => {
      const saved = dbbChecklistState();
      const key = input.dataset.dbbCheck;
      if (input.checked) saved[key] = true;
      else delete saved[key];
      localStorage.setItem(dbbChecklistKey,JSON.stringify(saved));
    };
  });
  main.querySelectorAll('a[href^="#dbb-"]').forEach(link => {
    link.onclick = event => {
      const target = $(link.hash.slice(1));
      if (!target || target.hidden) return;
      event.preventDefault();
      dbbActiveSection = target.id;
      highlight();
      target.focus({preventScroll:true});
      target.scrollIntoView({block:'start'});
    };
  });
  applyFilters();
  highlight();
}

function renderDbzBudokai(main) {
  const guide = page === 'dbb-guide';
  const game = dbzBudokai;
  const earned = dbbProgress();
  const total = game.trophies.length;
  const completion = Math.floor(earned.size / total * 100);
  const stats = [[1,'Game owners (local)'],['—','Recent players'],[Number(earned.has(0)),'Platinum achievers (local)'],[completion+'%','Your completion'],[earned.size,'Trophies earned (local)'],[Number(earned.has(0)),'100% completed (local)']];
  $('stats').innerHTML = stats.map(([value,label]) => `<div class="stat"><b>${value}</b><small>${label}</small></div>`).join('');
  const rows = dbbTrophyOrder.map(i => {
    const [tier,name,description,walkthrough] = game.trophies[i];
    const complete = earned.has(i);
    const header = `<div class="icon sh4-trophy-icon">${dbbTrophyBadge(i)}</div>
      <div class="entrytext">${guide?`<h3 lang="en">${name}</h3>`:`<b>${name}</b>`}<p lang="pt-BR">${description}</p></div>
      ${guide?'':'<div class="rarity">—<small>No rarity data</small></div>'}
      <button class="tierbutton" data-dbb-i="${i}" ${i===0?'disabled':''} aria-label="${i===0?'Automatic platinum':(complete?'Unmark ':'Mark ')+name}">
        ${cup(tier)}<small>${complete?'Earned':i===0?'Auto':'Mark'}</small>
      </button>`;
    if (!guide) return `<div id="dbb-trophy-${i}" class="trophy ${complete?'earned':''}" data-trophy-tier="${tier}">${header}</div>`;
    return `<article id="dbb-trophy-${i}" class="guide-detail sh4-guide-entry" tabindex="-1" data-dbb-earned="${complete}">
      <div class="trophy sh4-guide-trophy ${complete?'earned':''}">${header}</div>
      <p class="sh4-trophy-walkthrough" lang="pt-BR">${walkthrough}</p>
      ${dbbTrophyVideos[i]?guideVideo(dbbTrophyVideos[i]):''}
      ${dbbChecklist(i)}
    </article>`;
  }).join('');
  main.innerHTML = `<div class="gamebar">
    <div class="crumb"><a href="#guides" data-page="guide-catalog">Guides</a> ❯ ${game.name}${guide?' ❯ Trophy Guide':''}</div>
    <div class="tabs"><button ${dbbTrophyRoute} class="${guide?'':'active'}">Trophies</button><button ${game.route} class="${guide?'active':''}">Trophy Guide</button></div>
  </div>
  <div class="gamegrid ${guide?'guide-layout sh4-guide-layout':''}">
    <div class="sh4-main">
      ${guide?dbbGuideContent(earned):gameGuideShortcut('dbb')}
      <section class="guidebox">
        <h2 class="heading">${guide?'Trophy Guide':game.name+' · Trophies'}</h2>
        ${guide?'':`<div class="tools">
          <input id="dbb-search" type="search" aria-label="Search trophies" placeholder="Search trophies">
          <select id="dbb-filter" aria-label="Filter trophies">${[
            ['all','All trophies'],['earned','Earned'],['locked','Unearned'],['p','Platinum'],['g','Gold'],['s','Silver'],['b','Bronze'],
          ].map(([value,label])=>`<option value="${value}">${label}</option>`).join('')}</select>
        </div>`}
        <div id="${guide?'dbb-guide-list':'dbb-list'}">${rows}</div>
        ${guide?'':'<div id="dbb-trophy-empty" class="empty" role="status" hidden>No trophies found.</div>'}
      </section>
    </div>
    ${guide?dbbSidebar(game,earned,completion):gameSidebar('dbb',earned,game.trophies)}
  </div>`;
  if (guide) bindDbbGuide(main);
}

function toggleDbbTrophy(button) {
  const index = Number(button.dataset.dbbI);
  if (!Number.isInteger(index) || index < 1 || index >= dbzBudokai.trophies.length) return;
  const earned = dbbProgress();
  if (earned.has(index)) earned.delete(index);
  else earned.add(index);
  localStorage.setItem(dbzBudokai.storageKey, JSON.stringify([...earned].filter(i => i > 0)));
  const scroll = window.scrollY;
  render();
  const updated = $('main').querySelector(`[data-dbb-i="${index}"]`);
  if (updated?.closest('[hidden]')) $('dbb-hide-earned')?.focus({preventScroll:true});
  else updated?.focus({preventScroll:true});
  window.scrollTo(0,scroll);
}
