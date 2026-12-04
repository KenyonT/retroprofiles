// Silent Hill (PS1, 1999) — custom trophy list and guide.
const sh1Endings = [
  ['Bad','Não','Derrote','Ignore a missão do motel e derrote Cybil.'],
  ['Bad+','Não','Salve','Ignore a missão do motel e use o líquido em Cybil.'],
  ['Good','Sim','Derrote','Ache o frasco da moto e derrote Cybil.'],
  ['Good+','Sim','Salve','Ache o frasco da moto e use o líquido em Cybil.'],
  ['UFO','Opcional','Não chega à luta','Após Good+, use a Channeling Stone nos cinco pontos do Next Fear.'],
];

const sh1Bosses = [
  ['Split Head','Sala da caldeira da Midwich no Outro Mundo'],
  ['Twinfeeler','Shopping center de Central Silent Hill'],
  ['Floatstinger','Central Silent Hill (Outro Mundo)'],
  ['Cybil','Lakeside Amusement Park'],
  ['Incubator / Incubus','Nowhere (final)'],
];

const sh1TrophyData = [
  ['p','Welcome to Silent Hill','Bem-vindo a Silent Hill','Earn every other trophy.','Obtenha todos os outros troféus.','fog-town',[],
    'Marque os outros 28 troféus conforme cumprir cada objetivo. A platina é liberada automaticamente pelo RetroProfiles.'],
  ['b','Coffee to Go','Café para Viagem','Leave Café 5to2 with the flashlight and the pocket radio.','Saia do Café 5to2 com a lanterna e o rádio de bolso.','radio',['STORY'],
    'Cybil entrega a pistola no café. Recolha a lanterna, o mapa e a faca no balcão. Depois de lidar com a criatura que atravessa a janela, pegue o rádio antes de sair.'],
  ['b','Moonlight Sonata','Sonata ao Luar','Solve the piano puzzle in Midwich Elementary School.','Resolva o enigma do piano na Midwich Elementary School.','piano',['STORY'],
    'No 2º andar, use o Chemical na mão de pedra do laboratório. Coloque o Gold Medallion na torre do pátio e volte à Music Room. Numere todas as teclas da esquerda para a direita, incluindo as pretas. Toque 3, 10, 11, 8 e 2. Recolha o Silver Medallion, coloque-o na torre e ligue a caldeira do porão.'],
  ['b','School’s Out','Fim das Aulas','Defeat Split Head in Midwich Elementary School.','Derrote Split Head na Midwich Elementary School.','boss-lizard',['STORY','BOSS'],
    'No Outro Mundo de Midwich, desça até a caldeira. Mantenha espaço para recuar quando Split Head abrir a boca. Mire de frente e dispare para acertar a boca aberta. A espingarda do banheiro masculino ajuda nesta luta.'],
  ['b','Sermon','Sermão','Meet Dahlia Gillespie in the Balkan Church.','Encontre Dahlia Gillespie na Balkan Church.','church',['STORY'],
    'Depois da escola, siga para a igreja da Balkan Church em Old Silent Hill. Dahlia entrega o Flauros e fala sobre a cidade. A cena é obrigatória para continuar a história.'],
  ['b','Night Shift','Plantão Noturno','Meet Lisa Garland in Alchemilla Hospital.','Encontre Lisa Garland no Alchemilla Hospital.','nurse',['STORY'],
    'Explore os andares do hospital até a porta do quarto andar aparecer no elevador. Após atravessar o hospital do Outro Mundo, encontre Lisa na Examination Room do primeiro andar. Na primeira visita, recolha a garrafa e o líquido no hospital normal.'],
  ['b','Mall Rat','Rato de Shopping','Defeat Twinfeeler in Central Silent Hill.','Derrote Twinfeeler em Central Silent Hill.','boss-larva',['STORY','BOSS'],
    'No buraco do shopping, pegue o Hunting Rifle encostado na parede. Continue se movendo quando a larva mergulhar e atire quando ela emergir. Quando ela fugir e abrir a saída, avance para a próxima área.'],
  ['b','Moth Season','Temporada de Mariposas','Defeat Floatstinger.','Derrote Floatstinger.','boss-moth',['STORY','BOSS'],
    'Antes da luta, passe pelo pátio externo do hospital se estiver fazendo o final UFO. No terraço da Koontz Street, circule o reservatório para manter distância e atire quando Floatstinger parar para atacar.'],
  ['b','Nowhere Man','Homem de Lugar Nenhum','Reach Nowhere.','Chegue a Nowhere.','nowhere',['STORY'],
    'Depois do encontro com Cybil e da cena no parque, Harry acorda em Nowhere. No primeiro corredor, os atalhos dos enigmas são 6–4–8 para astrologia e ALERT para a porta dos nomes. Pegue o Ring of Contract antes de abrir a geladeira com o Dagger of Melchior. Use o anel na geladeira assim que pegar a adaga.'],
  ['s','Merry-Go-Round','Carrossel','Face the possessed Cybil in Lakeside Amusement Park.','Enfrente Cybil possuída no Lakeside Amusement Park.','boss-cybil',['STORY','BOSS'],
    'No carrossel do parque, Cybil está possuída por um parasita. Para salvá-la, use o Unknown Liquid nela durante a luta (veja Second Chance). Sem o líquido, só resta derrotá-la. Qualquer desfecho conta para este troféu.'],
  ['g','Nightmare’s End','Fim do Pesadelo','Defeat the final boss.','Derrote o chefe final.','boss-final',['STORY','BOSS'],
    'Nos finais Bad, o chefe é o Incubator. Nos finais Good, Kaufmann aparece e o chefe é o Incubus. Os dois disparam raios: corra em círculos, atire nos intervalos e use a melhor arma que tiver, como a espingarda ou o rifle de caça.'],
  ['b','Bad Ending','Final Ruim','Get the Bad ending.','Obtenha o final Bad.','ending-bad',['ENDINGS'],
    'Termine o jogo sem fazer a missão do Kaufmann e sem salvar Cybil. Pode ser feito num Next Fear rápido, sem pegar os itens opcionais.'],
  ['s','Bad+ Ending','Final Ruim+','Get the Bad+ ending.','Obtenha o final Bad+.','ending-bad-plus',['ENDINGS'],
    'Salve Cybil com o Unknown Liquid, mas não faça a missão do Kaufmann.'],
  ['s','Good Ending','Final Bom','Get the Good ending.','Obtenha o final Good.','ending-good',['ENDINGS'],
    'Faça a missão do Kaufmann (veja Doctor’s Orders), mas não salve Cybil.'],
  ['g','Good+ Ending','Final Bom+','Get the Good+ ending.','Obtenha o final Good+.','ending-good-plus',['ENDINGS','MISSABLE'],
    'Faça a missão do Kaufmann e salve Cybil na mesma partida. É o final mais completo e o melhor para a primeira partida, se você seguir o guia.'],
  ['s','Close Encounter','Contato Imediato','Get the UFO ending.','Obtenha o final UFO.','ending-ufo',['ENDINGS','SECRET'],
    'Primeiro consiga Good+ e salve o resultado. No Next Fear, recolha a Channeling Stone na loja no cruzamento de Bachman com Finney. Use o checklist em ordem. O segundo uso é no pátio do hospital do Outro Mundo, antes de Floatstinger. O quinto uso encerra a partida no farol.'],
  ['b','Plastic Bottle','Garrafa Plástica','Pick up the Plastic Bottle in Alchemilla Hospital.','Pegue o Plastic Bottle no Alchemilla Hospital.','bottle',['MISSABLE','SIDE QUEST'],
    'A garrafa fica na cozinha do hospital normal. Se você sair do hospital sem ela, perde a chance de salvar Cybil nessa partida.'],
  ['b','Red Liquid','Líquido Vermelho','Collect the Unknown Liquid with the Plastic Bottle.','Recolha o Unknown Liquid com o Plastic Bottle.','red-liquid',['MISSABLE','SIDE QUEST'],
    'Na sala do diretor do hospital, há uma mancha de líquido vermelho no chão, atrás da mesa. Use a garrafa nela para pegar o Unknown Liquid.'],
  ['s','Second Chance','Segunda Chance','Save Cybil with the Unknown Liquid.','Salve Cybil com o Unknown Liquid.','cybil-saved',['MISSABLE','SIDE QUEST'],
    'Na luta no carrossel, use o Unknown Liquid em Cybil. Chegue perto quando ela parar para atacar e use o item no inventário. Ela volta ao normal e é salva.'],
  ['b','White Crystal','Cristal Branco','Find the vial in the motorcycle at Norman’s Motel.','Encontre o frasco na moto do Norman’s Motel.','vial',['MISSABLE','SIDE QUEST'],
    'Depois de Annie’s Bar, digite 0886 na porta dos fundos do escritório do Norman’s Motel, pela Weaver Street. Pegue o ímã no sofá. Abra o quarto 3 com a chave de Kaufmann, empurre o móvel e use o ímã na fenda. Volte à garagem do escritório e abra o tanque da moto com a chave que encontrou.'],
  ['s','Doctor’s Orders','Ordens Médicas','Finish Kaufmann’s side quest in the Resort Area.','Conclua a missão do Kaufmann na área do resort.','kaufmann',['MISSABLE','SIDE QUEST'],
    'Entre no Annie’s Bar antes de atravessar a ponte da Sandford Street. Salve Kaufmann e recolha a chave e o recibo perto das mesas de sinuca. O recibo abre o Indian Runner com 0473, onde você pode descobrir o código do motel. A missão acaba na garagem, na cena em que Kaufmann toma o frasco da moto.'],
  ['s','Fully Armed','Armado até os Dentes','Obtain every standard weapon in one playthrough.','Obtenha todas as armas comuns numa partida.','weapons',['COLLECTABLE','MISSABLE'],
    'Use o checklist das sete armas. A Faca fica no café, o Cano no beco de Finney, a Espingarda no banheiro da escola do Outro Mundo, o Martelo no gerador do hospital, o Machado atrás do Antique Shop e o Rifle no poço do shopping. Cybil entrega a Pistola no café.'],
  ['s','Way of the Sword','Caminho da Espada','Obtain the Katana.','Obtenha a Katana.','katana',[],
    'Depois de ter pelo menos um final Good (ou Good+) e um final Bad (ou Bad+), a Katana aparece num Next Fear, numa sala lateral da casa da Levin Street.'],
  ['s','Rev It Up','Acelerando','Obtain the Chainsaw.','Obtenha a motosserra.','chainsaw',[],
    'Num Next Fear, pegue o Gasoline Tank na garagem do posto de gasolina. Use-o na loja Cut-Rite Chain Saws, na Bloch Street, para ligar a motosserra.'],
  ['s','Drill Sergeant','Sargento Furadeira','Obtain the Rock Drill.','Obtenha a Rock Drill.','rock-drill',[],
    'A Rock Drill fica na torre de controle da ponte, na Bloch Street, e também precisa do Gasoline Tank. Como o tanque só serve para uma das duas armas por partida, normalmente ela fica para um Next Fear seguinte.'],
  ['g','Out of This World','Fora deste Mundo','Obtain the Hyper Blaster.','Obtenha o Hyper Blaster.','hyper-blaster',[],
    'Após o final UFO, salve o resultado e carregue o Next Fear desse arquivo. Abra o inventário no começo da partida para encontrar o Hyper Blaster. Você pode parar aí.'],
  ['b','Next Fear','Próximo Medo','Start a Next Fear game.','Comece uma partida Next Fear.','next-fear',[],
    'Ao terminar o jogo, salve o arquivo de conclusão. Carregue esse arquivo para começar o Next Fear, que mantém os extras e libera itens novos.'],
  ['s','Hardened','Calejado','Finish the game on Hard difficulty.','Termine o jogo na dificuldade Hard.','hard',['DIFFICULTY SPECIFIC'],
    'Comece em Normal para que o Next Fear seguinte passe para Hard. Termine qualquer um dos quatro finais da história nessa dificuldade. A rota usa o final Bad porque permite pular as duas missões opcionais.'],
  ['b','Fill ’er Up','Completa, por Favor','Pick up the Gasoline Tank.','Pegue o Gasoline Tank.','gas',[],
    'Depois de sair da escola em um Next Fear, procure o tanque no balcão da garagem do posto na Bloch Street. Na primeira revisita, use-o em uma das duas ferramentas. A que você já desbloqueou pode ser recolhida sem gastar o tanque na próxima campanha.'],
];

const sh1TrophyRecords = sh1TrophyData.map(([tier,title,portuguese,english,description,art,tags,walkthrough])=>({tier,title,portuguese,english,description,art,tags,walkthrough}));

const sh1NextFearTrophies = new Set([22,23,24,25,26,28]);

const sh1TrophyOrder = [
  0,1,2,3,4,16,17,5,6,7,19,20,9,18,8,21,10,
  14,11,13,12,15,
  26,27,28,23,24,22,25,
];

const silentHill1 = {
  id: 'sh1',
  name: 'Silent Hill',
  title: 'Silent Hill Trophy Guide',
  platform: 'PS1',
  platformName: 'PlayStation',
  route: 'data-page="sh1-guide"',
  hash: 'silent-hill-guide',
  coverPath: 'assets/covers/silent-hill-cover.webp',
  cover: () => `<div class="cover sh1-cover"><img src="${silentHill1.coverPath}" alt=""></div>`,
  difficulty: '5/10',
  playthroughs: 5,
  hours: 25,
  storageKey: 'retroprofiles-sh1-v1',
  trophies: sh1TrophyRecords.map(({tier,title,description,walkthrough}) => [tier,title,description,walkthrough]),
};

const sh1TrophyRoute = 'data-page="sh1-trophies"';

// Slots in the 6 × 5 atlas are separate from the permanent trophy IDs.
const sh1ArtSlots = [0,1,2,3,4,5,6,7,29,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27];

function sh1TrophyBadge(i) {
  const {art} = sh1TrophyRecords[i];
  const slot = sh1ArtSlots[i];
  const x = (slot % 6) * 20;
  const y = Math.floor(slot / 6) * 25;
  return `<span class="sh4-trophy-art sh1-trophy-art" data-art="${art}" aria-hidden="true" style="background:#242326 url('assets/sh1-trophy-art/atlas-v2.webp') ${x}% ${y}% / 600% 500% no-repeat"></span>`;
}

const sh1TrophyListText = {
  en: sh1TrophyRecords.map(({english}) => english),
  pt: sh1TrophyRecords.map(({portuguese}) => portuguese),
  secrets: [9,10,11,12,13,14,15,18,25],
};

const sh1TrophyVideos = {
  2: {id:'4a4Z7LooywQ',title:'Solução do enigma do piano',credit:'Rank E Gang'},
  3: {id:'KQ6kQ54KNLE',title:'Chefe 1 — Split Head',credit:'Silent Hill Memories'},
  6: {id:'BmrCYx0wigU',title:'Chefe 2 — Twinfeeler',credit:'Silent Hill Memories'},
  7: {id:'m1f2MjuD5MQ',title:'Chefe 3 — Floatstinger',credit:'Silent Hill Memories'},
  9: {id:'-3gFx5OmMVI',title:'Chefe 4 — Cybil',credit:'Silent Hill Memories'},
  10: {id:'VYrT1-Z4N6Y',title:'Chefe final — Incubus',credit:'Silent Hill Memories'},
  11: {id:'Te0Hy1rzc8A',title:'Final Bad completo',credit:'Silent Hill Memories'},
  13: {id:'xgRpG7Ry0iY',title:'Guia de todos os finais',credit:'RuminInLove'},
  14: {id:'88du-21Tz_E',title:'Final Good+',credit:'RuminInLove'},
  15: {id:'moTLFvOJvZo',title:'Final UFO e todos os pontos da Channeling Stone',credit:'Game Saloon'},
  18: {id:'fcqdDh7ufkM',title:'Salvando Cybil',credit:'PietroSoft'},
  20: {id:'dUH76bvrJyA',title:'Missão do Kaufmann',credit:'TonyGamingHut'},
  22: {id:'faGuTOCwjhQ',title:'Todas as armas desbloqueáveis',credit:'Retro Video Game Footage'},
  28: {id:'CaJfW3zehFQ',title:'Gasoline Tank, motosserra e Rock Drill',credit:'Iggy010'},
};

function sh1Progress() {
  let saved = [];
  try {
    saved = JSON.parse(localStorage.getItem(silentHill1.storageKey) || '[]');
  } catch {}
  const total = silentHill1.trophies.length;
  const done = new Set(Array.isArray(saved) ? saved.filter(i => Number.isInteger(i) && i > 0 && i < total) : []);
  if (done.size === total - 1) done.add(0);
  return done;
}

function sh1ListEntry() {
  const game = silentHill1;
  return `<div class="entry">${game.cover()}<div class="entrytext"><a ${sh1TrophyRoute}>${game.name}</a><br><span class="platform">${game.platform}</span></div>${guideTrophySummary(game.trophies)}</div>`;
}

const sh1TrophyGroups = ['STORY','BOSS','ENDINGS','MISSABLE','SIDE QUEST','COLLECTABLE','DIFFICULTY SPECIFIC','SECRET']
  .map(label => [label,sh1TrophyOrder.filter(i => sh1TrophyRecords[i].tags.includes(label))]);

const sh1Roadmap = [
  ['Primeira campanha · Good+','Comece em Normal, recolha as sete armas e faça as duas missões opcionais. Pegue a garrafa e o líquido no hospital normal, complete o desvio de Kaufmann antes da ponte e use o líquido em Cybil. Salve o resultado num slot separado.',[1,2,3,4,16,17,5,6,7,19,20,9,18,8,21,10,14]],
  ['Next Fear · Bad no Hard','Carregue o resultado do Good+. Depois da escola, busque o Gasoline Tank e pegue a motosserra. Pule a missão de Kaufmann e derrote Cybil. Salve o resultado para manter os dois finais registrados e habilitar a Katana.',[26,28,23,27,11]],
  ['Next Fear · Good','Pegue a Katana na casa da Levin Street. Use o tanque desta campanha na Rock Drill, na torre da ponte de Bloch Street. Conclua a missão de Kaufmann e derrote Cybil.',[22,24,13]],
  ['Next Fear · Bad+','Pegue a garrafa e o líquido durante a primeira visita ao hospital e salve Cybil. Siga direto para o píer no resort, sem achar o frasco da moto.',[12]],
  ['Next Fear · UFO','Pegue a Channeling Stone na loja de Old Silent Hill e confira os cinco pontos antes de avançar. O uso no farol encerra a partida. Salve o resultado, carregue mais um Next Fear e confira o Hyper Blaster no inventário.',[15,25,0]],
];

const sh1FirstRun = [
  ['Old Silent Hill e Midwich','Pegue a faca e a pistola no café e o cano no beco de Finney. Para abrir a casa da Levin Street, siga as pistas das chaves Lion, Woodman e Scarecrow. Na escola do Outro Mundo, recolha a espingarda no banheiro masculino do térreo antes do Split Head.'],
  ['Balkan Church e Alchemilla','Pegue o Flauros com Dahlia. Antes do elevador para o Outro Mundo, pegue a garrafa na cozinha e use-a na mancha vermelha da sala do diretor. No hospital do Outro Mundo, recolha o Martelo no porão.'],
  ['Antique Shop, shopping e esgotos','Pegue o Machado na sala do altar atrás da loja. Recolha o Rifle no poço de Twinfeeler antes de sair. Depois de Floatstinger, siga pela entrada dos esgotos na Water Works rumo ao resort.'],
  ['Resort, motel e parque','Pare no Annie’s Bar, pegue a chave de Kaufmann e faça a rota da moto no motel antes da ponte de Sandford. Depois do farol, vá ao carrossel. Para Good+, use o líquido em Cybil de perto.'],
  ['Nowhere e chefe final','Salve antes da porta final. Leve o Ring of Contract à geladeira e confira se recolheu as sete armas. Reserve munição do Rifle e cura para o chefe. Após os créditos, salve o resultado e carregue-o para continuar a sequência.'],
];

const sh1Checklists = {
  14: ['Passos do final Good+', ['Plastic Bottle · cozinha do Alchemilla normal','Unknown Liquid · sala do diretor no Alchemilla normal','Kaufmann Key e recibo · mesas de sinuca do Annie’s Bar','Frasco na moto · garagem do Norman’s Motel','Cena em que Kaufmann pega o frasco · garagem do motel','Unknown Liquid em Cybil · carrossel']],
  15: ['Cinco pontos da Channeling Stone', ['Terraço de Midwich no Outro Mundo','Pátio externo do hospital no Outro Mundo, antes de Floatstinger','Estacionamento do Norman’s Motel no resort normal','Cabine do barco no Outro Mundo, depois que Cybil e Dahlia saem','Terraço do farol no Outro Mundo']],
  20: ['Desvio do Kaufmann', ['Salve Kaufmann e pegue a chave e o recibo no Annie’s Bar','Entre no escritório do motel pela Weaver Street com 0886','Pegue o ímã no sofá e abra o quarto 3','Empurre o móvel e use o ímã para puxar a chave da moto','Abra o tanque da moto na garagem para disparar a cena']],
  21: ['Armas comuns numa campanha', ['Faca · balcão do Café 5to2','Cano de aço · beco de Finney, ao lado do caderno de Cheryl','Pistola · entregue por Cybil no café','Espingarda · banheiro masculino da Midwich no Outro Mundo ou delegacia de Central Silent Hill','Rifle · poço de Twinfeeler no shopping','Martelo · gerador do Alchemilla no Outro Mundo','Machado · parede da sala do altar atrás do Antique Shop']],
};

const sh1ChecklistKey = 'retroprofiles-sh1-guide-v1';

function sh1ChecklistState() {
  try {
    const saved = JSON.parse(localStorage.getItem(sh1ChecklistKey));
    if (saved && typeof saved === 'object' && !Array.isArray(saved)) return saved;
  } catch {}
  return {};
}

function sh1Checklist(i) {
  if (!sh1Checklists[i]) return '';
  const [label,items] = sh1Checklists[i];
  const saved = sh1ChecklistState();
  return `<details class="guide-checklist" lang="pt-BR">
    <summary>${esc(label)}</summary>
    ${items.map((item,index) => {
      const key = `${i}-${index}`;
      return `<label class="guide-check"><input type="checkbox" data-sh1-check="${key}" ${saved[key]?'checked':''}> ${esc(item)}</label>`;
    }).join('')}
  </details>`;
}

const sh1GuideSections = [
  ['sh1-overview','Overview'],
  ['sh1-roadmap','Roadmap'],
  ['sh1-first-run','First Playthrough'],
  ['sh1-strategies','Tips & Strategies'],
];

let sh1HideEarned = false;
let sh1ActiveSection = 'sh1-overview';

function sh1TrophyLink(i, earned) {
  const [tier,name] = silentHill1.trophies[i];
  return `<a class="${tier}" lang="en" href="#sh1-trophy-${i}" data-sh1-earned="${earned.has(i)}">${cup(tier,true)}${name}</a>`;
}

function sh1StageCards(ids, earned) {
  return `<div class="guide-cards">${ids.map(i => {
    const [tier,name,description] = silentHill1.trophies[i];
    return `<div class="guide-card ${earned.has(i)?'earned':''}" data-sh1-earned="${earned.has(i)}">
      ${sh1TrophyBadge(i)}
      <a href="#sh1-trophy-${i}"><span class="${tier}" lang="en">${name}</span><small>${description}</small></a>
    </div>`;
  }).join('')}</div>`;
}

function sh1GuideContent(earned) {
  return `<section id="sh1-overview" tabindex="-1" class="guidebox" lang="pt-BR">
    <h2 class="heading" lang="en">Overview</h2>
    ${guideOverviewMetrics(silentHill1)}
    <div class="guide-tags" lang="en">${sh1TrophyGroups.map(([label,ids]) =>
      `<div class="guide-tagrow">${guideTagBadge(label)}<div>${ids.map(i => sh1TrophyLink(i,earned)).join('')}</div></div>`
    ).join('')}</div>
    <div class="guide-intro"><p>Rota para Silent Hill de PlayStation (1999). Faça Good+ primeiro em Normal e guarde o arquivo de conclusão para encadear os quatro finais seguintes. Depois do UFO, basta iniciar outro Next Fear para pegar o Hyper Blaster. As duas decisões que mudam os finais são o frasco da moto no motel e o resgate de Cybil no carrossel.</p></div>
  </section>
  <section id="sh1-roadmap" tabindex="-1" class="guidebox" lang="pt-BR">
    <h2 class="heading" lang="en">Roadmap</h2>
    ${sh1Roadmap.map(([title,description,ids],stage) => `<section class="guide-stage">
      <h2>Etapa ${stage+1} · ${esc(title)}</h2>
      <p>${description}</p>
      ${sh1StageCards(ids,earned)}
    </section>`).join('')}
  </section>
  <section id="sh1-first-run" tabindex="-1" class="guidebox" lang="pt-BR">
    <h2 class="heading" lang="en">First Playthrough</h2>
    <div class="guide-intro"><ol class="sh1-first-run">${sh1FirstRun.map(([title,step]) => `<li><strong>${esc(title)}</strong><p>${esc(step)}</p></li>`).join('')}</ol></div>
    ${guideVideo({id:'fJlJlhkYtj0',title:'Campanha completa com final Good+',credit:'Silent Hill Memories'})}
  </section>
  <section id="sh1-strategies" tabindex="-1" class="guidebox" lang="pt-BR">
    <h2 class="heading" lang="en">Tips &amp; Strategies</h2>
    <div class="guide-intro"><h3 lang="en">Endings</h3></div>
    <div class="guide-intro sh4-endings"><table>
      <thead><tr><th scope="col">Final</th><th scope="col">Frasco da moto</th><th scope="col">Cybil</th><th scope="col">Rota</th></tr></thead>
      <tbody>${sh1Endings.map(([name,vial,cybil,req]) => `<tr><th scope="row" lang="en">${esc(name)}</th><td>${esc(vial)}</td><td>${esc(cybil)}</td><td>${esc(req)}</td></tr>`).join('')}</tbody>
    </table></div>
    <div class="guide-intro"><h3 lang="en">Bosses</h3></div>
    <div class="guide-intro sh4-endings"><table lang="en">
      <thead><tr><th scope="col">#</th><th scope="col">Boss</th><th scope="col">Location</th></tr></thead>
      <tbody>${sh1Bosses.map(([boss,place],i) => `<tr><th scope="row">${i+1}</th><td>${esc(boss)}</td><td>${esc(place)}</td></tr>`).join('')}</tbody>
    </table></div>
    <div class="guide-intro"><p>Deixe o rádio ligado para saber quando há monstros por perto e use a lanterna nos lugares escuros. Fugir costuma ser melhor que lutar: guarde munição para os chefes. Salve em slots separados antes do motel e do carrossel para poder refazer uma escolha. Para carregar desbloqueáveis entre campanhas, continue pelo arquivo de resultado.</p>
      <p>Referências do Silent Hill Memories: <a href="https://www.silenthillmemories.net/sh1/walkthrough_en.htm">detonado por capítulo</a>, <a href="https://www.silenthillmemories.net/sh1/endings_en.htm">finais</a> e <a href="https://www.silenthillmemories.net/sh1/unlockables_secrets_en.htm">extras</a>.</p>
    </div>
  </section>`;
}

function sh1Sidebar(game, earned, completion) {
  const total = game.trophies.length;
  const totalPoints = game.trophies.reduce((sum,[tier]) => sum + tierPoints[tier],0);
  const wide = window.matchMedia?.('(min-width: 821px)').matches;
  return `<aside class="sh4-sidebar guide-side" aria-label="Silent Hill guide sidebar">
    <section class="guidebox sh4-game-card">
      <div class="sh4-sidebar-art sh1-sidebar-art"><img src="${game.coverPath}" alt="${game.name} (PS1)"></div>
      <div class="sh4-game-meta">
        <span class="platform">${game.platform}</span>
        <div>${medals(false,game.trophies)}<br><small>${total} Trophies · ${totalPoints.toLocaleString('en-US')} Points</small></div>
      </div>
    </section>
    <section class="guidebox sh4-progress" aria-labelledby="sh1-progress-title">
      <h2 id="sh1-progress-title" class="heading">Progress</h2>
      <div class="guide-options">
        <b>${earned.size} / ${total} earned · ${completion}%</b>
        <div class="progress" role="progressbar" aria-label="Trophies earned" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${earned.size}"><div class="fill" style="width:${completion}%"></div></div>
        <label><input type="checkbox" id="sh1-hide-earned" ${sh1HideEarned?'checked':''}> Hide earned trophies</label>
        <small>Custom trophies · Local progress</small>
      </div>
    </section>
    <details class="guidebox sh4-guide-contents sh1-guide-contents" ${wide?'open':''}>
      <summary class="heading">Guide Contents</summary>
      <div class="guide-index">
        ${sh1GuideSections.map(([id,label]) => `<a href="#${id}">${label}</a>`).join('')}
        ${sh1TrophyOrder.map(i => sh1TrophyLink(i,earned)).join('')}
      </div>
    </details>
  </aside>`;
}

function bindSh1Guide(main) {
  const hide = $('sh1-hide-earned');
  function applyFilters() {
    main.querySelectorAll('[data-sh1-earned="true"]').forEach(item => { item.hidden = sh1HideEarned; });
    main.querySelectorAll('.guide-tagrow,.guide-cards').forEach(group => {
      group.hidden = !group.querySelector('[data-sh1-earned]:not([hidden])');
    });
  }
  function highlight() {
    main.querySelectorAll('.sh1-guide-contents a').forEach(link => {
      const active = link.hash === '#' + sh1ActiveSection;
      link.classList.toggle('active',active);
      if (active) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
  }
  hide.onchange = () => { sh1HideEarned = hide.checked; applyFilters(); };
  main.querySelectorAll('[data-sh1-check]').forEach(input => {
    input.onchange = () => {
      const saved = sh1ChecklistState();
      const key = input.dataset.sh1Check;
      if (input.checked) saved[key] = true;
      else delete saved[key];
      localStorage.setItem(sh1ChecklistKey,JSON.stringify(saved));
    };
  });
  main.querySelectorAll('a[href^="#sh1-"]').forEach(link => {
    link.onclick = event => {
      const target = $(link.hash.slice(1));
      if (!target || target.hidden) return;
      event.preventDefault();
      sh1ActiveSection = target.id;
      highlight();
      target.focus({preventScroll:true});
      target.scrollIntoView({block:'start'});
    };
  });
  applyFilters();
  highlight();
}

function renderSilentHill1(main) {
  const guide = page === 'sh1-guide';
  const game = silentHill1;
  const earned = sh1Progress();
  const total = game.trophies.length;
  const completion = Math.floor(earned.size / total * 100);
  const stats = [[1,'Game owners (local)'],['—','Recent players'],[Number(earned.has(0)),'Platinum achievers (local)'],[completion+'%','Your completion'],[earned.size,'Trophies earned (local)'],[Number(earned.has(0)),'100% completed (local)']];
  $('stats').innerHTML = stats.map(([value,label]) => `<div class="stat"><b>${value}</b><small>${label}</small></div>`).join('');
  const rows = sh1TrophyOrder.map(i => {
    const [tier,name,description,walkthrough] = game.trophies[i];
    const complete = earned.has(i);
    const header = `<div class="icon sh4-trophy-icon">${sh1TrophyBadge(i)}</div>
      <div class="entrytext">${guide?`<h3 lang="en">${name}</h3>`:`<b>${name}</b>`}<p lang="pt-BR">${description}</p></div>
      ${guide?'':'<div class="rarity">—<small>No rarity data</small></div>'}
      <button class="tierbutton" data-sh1-i="${i}" ${i===0?'disabled':''} aria-label="${i===0?'Automatic platinum':(complete?'Unmark ':'Mark ')+name}">
        ${cup(tier)}<small>${complete?'Earned':i===0?'Auto':'Mark'}</small>
      </button>`;
    if (!guide) return `<div id="sh1-trophy-${i}" class="trophy ${complete?'earned':''}" data-trophy-tier="${tier}" data-trophy-types="${[...sh1TrophyRecords[i].tags.map(tag=>tag.toLowerCase()),...(sh1NextFearTrophies.has(i)?['next-fear']:[])].join(',')}">${header}</div>`;
    return `<article id="sh1-trophy-${i}" class="guide-detail sh4-guide-entry" tabindex="-1" data-sh1-earned="${complete}">
      <div class="trophy sh4-guide-trophy ${complete?'earned':''}">${header}</div>
      <p class="sh4-trophy-walkthrough" lang="pt-BR">${walkthrough}</p>
      ${sh1TrophyVideos[i]?guideVideo(sh1TrophyVideos[i]):''}
      ${sh1Checklist(i)}
    </article>`;
  }).join('');
  main.innerHTML = `<div class="gamebar">
    <div class="crumb"><a href="#guides" data-page="guide-catalog">Guides</a> ❯ ${game.name}${guide?' ❯ Trophy Guide':''}</div>
    <div class="tabs"><button ${sh1TrophyRoute} class="${guide?'':'active'}">Trophies</button><button ${game.route} class="${guide?'active':''}">Trophy Guide</button></div>
  </div>
  <div class="gamegrid ${guide?'guide-layout sh4-guide-layout':''}">
    <div class="sh4-main">
      ${guide?sh1GuideContent(earned):gameGuideShortcut('sh1')}
      <section class="guidebox">
        <h2 class="heading">${guide?'Trophy Details':game.name+' · Trophies'}</h2>
        ${guide?'':`<div class="tools">
          <input id="sh1-search" type="search" aria-label="Search trophies" placeholder="Search trophies">
          <select id="sh1-filter" aria-label="Filter trophies">${[
            ['all','All trophies'],['story','Story'],['boss','Bosses'],['missable','Missable'],['endings','Endings'],['next-fear','Next Fear'],['earned','Earned'],['locked','Unearned'],['p','Platinum'],['g','Gold'],['s','Silver'],['b','Bronze'],
          ].map(([value,label])=>`<option value="${value}">${label}</option>`).join('')}</select>
        </div>`}
        <div id="${guide?'sh1-guide-list':'sh1-list'}">${rows}</div>
        ${guide?'':'<div id="sh1-trophy-empty" class="empty" role="status" hidden>No trophies found.</div>'}
      </section>
    </div>
    ${guide?sh1Sidebar(game,earned,completion):gameSidebar('sh1',earned,game.trophies)}
  </div>`;
  if (guide) bindSh1Guide(main);
}

function toggleSh1Trophy(button) {
  const index = Number(button.dataset.sh1I);
  if (!Number.isInteger(index) || index < 1 || index >= silentHill1.trophies.length) return;
  const earned = sh1Progress();
  if (earned.has(index)) earned.delete(index);
  else earned.add(index);
  localStorage.setItem(silentHill1.storageKey, JSON.stringify([...earned].filter(i => i > 0)));
  const scroll = window.scrollY;
  render();
  const updated = $('main').querySelector(`[data-sh1-i="${index}"]`);
  if (updated?.closest('[hidden]')) $('sh1-hide-earned')?.focus({preventScroll:true});
  else updated?.focus({preventScroll:true});
  window.scrollTo(0,scroll);
}
