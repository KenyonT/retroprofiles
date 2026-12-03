// Silent Hill (PS1, 1999) — custom trophy list and guide.
const sh1Endings = [
  ['Bad','Sem salvar Kaufmann e sem salvar Cybil.'],
  ['Bad+','Salve Cybil, mas não faça a missão do Kaufmann.'],
  ['Good','Faça a missão do Kaufmann, mas não salve Cybil.'],
  ['Good+','Faça a missão do Kaufmann e salve Cybil.'],
  ['UFO','Use a Channeling Stone nos cinco pontos certos num Next Fear.'],
];

const sh1Bosses = [
  ['Split Head','Midwich Elementary School (Outro Mundo)'],
  ['Twinfeeler','Shopping center de Central Silent Hill'],
  ['Floatstinger','Central Silent Hill (Outro Mundo)'],
  ['Cybil','Lakeside Amusement Park'],
  ['Incubator / Incubus','Nowhere (final)'],
];

const sh1TrophyData = [
  ['p','Welcome to Silent Hill','Bem-vindo a Silent Hill','Earn every other trophy.','Obtenha todos os outros troféus.','fog-town',[],
    'Marque os outros 28 troféus conforme cumprir cada objetivo. A platina é liberada automaticamente pelo RetroProfiles.'],
  ['b','Coffee to Go','Café para Viagem','Leave Café 5to2 with the flashlight and the pocket radio.','Saia do Café 5to2 com a lanterna e o rádio de bolso.','radio',['STORY'],
    'Logo no começo, Harry acorda no Café 5to2 e conhece Cybil. Pegue a lanterna, o mapa e a faca de cozinha no balcão. O rádio entra no inventário logo depois e chia quando há monstros por perto. Mantenha os dois ligados durante o jogo.'],
  ['b','Moonlight Sonata','Sonata ao Luar','Solve the piano puzzle in Midwich Elementary School.','Resolva o enigma do piano na Midwich Elementary School.','piano',['STORY'],
    'O poema "A Tale of Birds Without a Voice", escrito no quadro, indica as teclas do piano na sala de música. Cada pássaro corresponde a uma tecla branca ou preta. A solução muda com a dificuldade dos enigmas, então siga o poema da sua partida. O vídeo mostra uma solução.'],
  ['b','School’s Out','Fim das Aulas','Defeat Split Head in Midwich Elementary School.','Derrote Split Head na Midwich Elementary School.','boss-lizard',['STORY'],
    'O lagarto gigante fica no pátio do Outro Mundo da escola. Mantenha distância e atire quando ele abrir a boca: a mordida pode matar na hora. Os detonados indicam mirar na boca aberta para causar mais dano.'],
  ['b','Sermon','Sermão','Meet Dahlia Gillespie in the Balkan Church.','Encontre Dahlia Gillespie na Balkan Church.','church',['STORY'],
    'Depois da escola, siga para a igreja da Balkan Church em Old Silent Hill. Dahlia entrega o Flauros e fala sobre a cidade. A cena é obrigatória para continuar a história.'],
  ['b','Night Shift','Plantão Noturno','Meet Lisa Garland in Alchemilla Hospital.','Encontre Lisa Garland no Alchemilla Hospital.','nurse',['STORY'],
    'No Outro Mundo do hospital, Harry encontra a enfermeira Lisa Garland. Antes de seguir, pegue o Plastic Bottle na cozinha do hospital normal: ele é essencial para salvar Cybil.'],
  ['b','Mall Rat','Rato de Shopping','Defeat Twinfeeler in Central Silent Hill.','Derrote Twinfeeler em Central Silent Hill.','boss-larva',['STORY'],
    'A larva gigante sai do chão no shopping center. Fique sobre a grade de metal para não ser derrubado, continue se movendo para fugir do ácido e atire quando a cabeça aparecer. Um pente cheio costuma bastar.'],
  ['b','Moth Season','Temporada de Mariposas','Defeat Floatstinger.','Derrote Floatstinger.','boss-moth',['STORY'],
    'Floatstinger é a forma adulta do Twinfeeler, uma mariposa gigante. Fuja do veneno amarelo, mire enquanto ela plana e use a espingarda ou o rifle para acelerar a luta.'],
  ['b','Nowhere Man','Homem de Lugar Nenhum','Reach Nowhere.','Chegue a Nowhere.','nowhere',['STORY'],
    'Nowhere é a última área do jogo, um labirinto que mistura lugares já visitados. Leia os bilhetes, resolva os enigmas das portas e salve antes do chefe final.'],
  ['s','Merry-Go-Round','Carrossel','Face the possessed Cybil in Lakeside Amusement Park.','Enfrente Cybil possuída no Lakeside Amusement Park.','boss-cybil',['STORY'],
    'No carrossel do parque, Cybil está possuída por um parasita. Para salvá-la, use o Unknown Liquid nela durante a luta (veja Second Chance). Sem o líquido, só resta derrotá-la. Qualquer desfecho conta para este troféu.'],
  ['g','Nightmare’s End','Fim do Pesadelo','Defeat the final boss.','Derrote o chefe final.','boss-final',['STORY'],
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
    'O final secreto exige um Next Fear. Segundo os guias, a Channeling Stone fica na loja de conveniência de Old Silent Hill, perto do jipe de Harry. Use a pedra nos cinco pontos certos: terraço da escola do Outro Mundo, pátio do hospital, estacionamento do Norman’s Motel, barco depois da conversa com Dahlia e topo do farol. O vídeo mostra todos.'],
  ['b','Plastic Bottle','Garrafa Plástica','Pick up the Plastic Bottle in Alchemilla Hospital.','Pegue o Plastic Bottle no Alchemilla Hospital.','bottle',['MISSABLE','SIDE QUEST'],
    'A garrafa fica na cozinha do hospital normal. Se você sair do hospital sem ela, perde a chance de salvar Cybil nessa partida.'],
  ['b','Red Liquid','Líquido Vermelho','Collect the Unknown Liquid with the Plastic Bottle.','Recolha o Unknown Liquid com o Plastic Bottle.','red-liquid',['MISSABLE','SIDE QUEST'],
    'Na sala do diretor do hospital, há uma mancha de líquido vermelho no chão, atrás da mesa. Use a garrafa nela para pegar o Unknown Liquid.'],
  ['s','Second Chance','Segunda Chance','Save Cybil with the Unknown Liquid.','Salve Cybil com o Unknown Liquid.','cybil-saved',['MISSABLE','SIDE QUEST'],
    'Na luta no carrossel, use o Unknown Liquid em Cybil. Chegue perto quando ela parar para atacar e use o item no inventário. Ela volta ao normal e é salva.'],
  ['b','White Crystal','Cristal Branco','Find the vial in the motorcycle at Norman’s Motel.','Encontre o frasco na moto do Norman’s Motel.','vial',['MISSABLE','SIDE QUEST'],
    'A missão do Kaufmann começa ao pegar a chave que ele deixa cair. Ela leva ao Indian Runner e ao Norman’s Motel, onde o frasco está escondido no tanque da moto. O vídeo mostra a missão inteira.'],
  ['s','Doctor’s Orders','Ordens Médicas','Complete Kaufmann’s side quest in Annie’s Bar.','Conclua a missão do Kaufmann no Annie’s Bar.','kaufmann',['MISSABLE','SIDE QUEST'],
    'Com o frasco na mão, vá ao Annie’s Bar quando a história levar até lá. Kaufmann aparece e a missão é concluída. Isso libera os finais Good e Good+.'],
  ['s','Fully Armed','Armado até os Dentes','Obtain every standard weapon in one playthrough.','Obtenha todas as armas comuns numa partida.','weapons',['COLLECTABLE'],
    'As armas comuns são a faca de cozinha, o cano de aço, a pistola, a espingarda, o rifle de caça, o martelo e o machado. Explore bem a escola, o hospital e as ruas: algumas ficam em salas opcionais.'],
  ['s','Way of the Sword','Caminho da Espada','Obtain the Katana.','Obtenha a Katana.','katana',['UNLOCKABLE'],
    'Depois de ter pelo menos um final Good (ou Good+) e um final Bad (ou Bad+), a Katana aparece num Next Fear, numa sala lateral da casa da Levin Street.'],
  ['s','Rev It Up','Acelerando','Obtain the Chainsaw.','Obtenha a motosserra.','chainsaw',['UNLOCKABLE'],
    'Num Next Fear, pegue o Gasoline Tank na garagem do posto de gasolina. Use-o na loja Cut-Rite Chain Saws, na Bloch Street, para ligar a motosserra.'],
  ['s','Drill Sergeant','Sargento Furadeira','Obtain the Rock Drill.','Obtenha a Rock Drill.','rock-drill',['UNLOCKABLE'],
    'A Rock Drill fica na torre de controle da ponte, na Bloch Street, e também precisa do Gasoline Tank. Como o tanque só serve para uma das duas armas por partida, normalmente ela fica para um Next Fear seguinte.'],
  ['g','Out of This World','Fora deste Mundo','Obtain the Hyper Blaster.','Obtenha o Hyper Blaster.','hyper-blaster',['UNLOCKABLE'],
    'Segundo os guias, o Hyper Blaster aparece no inventário depois de conseguir o final UFO (ou com uma pistola Konami Justifier conectada). Comece um Next Fear depois do UFO para pegá-lo.'],
  ['b','Next Fear','Próximo Medo','Start a Next Fear game.','Comece uma partida Next Fear.','next-fear',['UNLOCKABLE'],
    'Ao terminar o jogo, salve o arquivo de conclusão. Carregue esse arquivo para começar o Next Fear, que mantém os extras e libera itens novos.'],
  ['s','Hardened','Calejado','Finish the game on Hard difficulty.','Termine o jogo na dificuldade Hard.','hard',['DIFFICULTY SPECIFIC'],
    'Na dificuldade Hard os monstros aguentam mais e a munição é mais escassa. Combine com um Next Fear para começar com armas melhores.'],
  ['b','Fill ’er Up','Completa, por Favor','Pick up the Gasoline Tank.','Pegue o Gasoline Tank.','gas',['UNLOCKABLE'],
    'O Gasoline Tank só aparece num Next Fear, na garagem do posto de gasolina. Ele liga a motosserra ou a Rock Drill.'],
];

const sh1TrophyRecords = sh1TrophyData.map(([tier,title,portuguese,english,description,art,tags,walkthrough])=>({tier,title,portuguese,english,description,art,tags,walkthrough}));

const sh1TrophyOrder = [
  1,2,3,4,16,17,5,6,7,19,20,9,18,8,21,10,14,
  26,28,23,27,11,
  22,24,13,
  12,
  15,25,0,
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

function sh1TrophyBadge(i) {
  const {art} = sh1TrophyRecords[i];
  return `<span class="sh4-trophy-art sh1-trophy-art" data-art="${art}"><img src="assets/sh1-trophy-art/${art}.svg" alt="" loading="lazy"></span>`;
}

const sh1TrophyListText = {
  en: sh1TrophyRecords.map(({english}) => english),
  pt: sh1TrophyRecords.map(({portuguese}) => portuguese),
  secrets: [15,25],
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

const sh1TrophyGroups = ['STORY','ENDINGS','MISSABLE','SIDE QUEST','COLLECTABLE','UNLOCKABLE','DIFFICULTY SPECIFIC','SECRET']
  .map(label => [label,sh1TrophyOrder.filter(i => sh1TrophyRecords[i].tags.includes(label))]);

const sh1Roadmap = [
  ['First Playthrough: Good+ Ending',
    'Na primeira partida, siga a história e faça as duas missões opcionais: pegue o Plastic Bottle e o Unknown Liquid no hospital para salvar Cybil, e complete a missão do Kaufmann. Explore bem para juntar todas as armas comuns. Salve o arquivo de conclusão no final.',
    [1,2,3,4,16,17,5,6,7,19,20,9,18,8,21,10,14]],
  ['Next Fear: Bad Ending on Hard',
    'Carregue o arquivo de conclusão para um Next Fear na dificuldade Hard. Pegue o Gasoline Tank no posto e use na motosserra. Ignore as duas missões opcionais para ver o final Bad.',
    [26,28,23,27,11]],
  ['Next Fear: Good Ending',
    'Com um final Good e um Bad, a Katana aparece na casa da Levin Street. Pegue o Gasoline Tank de novo e use na Rock Drill. Faça só a missão do Kaufmann e não salve Cybil.',
    [22,24,13]],
  ['Next Fear: Bad+ Ending',
    'Salve Cybil com o Unknown Liquid, mas ignore a missão do Kaufmann.',
    [12]],
  ['Next Fear: UFO Ending',
    'Pegue a Channeling Stone na loja de conveniência perto do jipe e use nos cinco pontos do checklist. Depois do final UFO, o Hyper Blaster fica disponível.',
    [15,25,0]],
];

const sh1Checklists = {
  14: ['Passos do final Good+', ['Plastic Bottle na cozinha do hospital','Unknown Liquid na sala do diretor','Chave do Kaufmann','Frasco na moto do Norman’s Motel','Kaufmann no Annie’s Bar','Unknown Liquid em Cybil no carrossel']],
  15: ['Pontos da Channeling Stone', ['Terraço da escola (Outro Mundo)','Pátio do Alchemilla Hospital','Estacionamento do Norman’s Motel','Barco, depois da conversa com Dahlia','Topo do farol']],
  21: ['Armas comuns', ['Faca de cozinha','Cano de aço','Pistola','Espingarda','Rifle de caça','Martelo','Machado']],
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
    <div class="guide-intro"><p>Platina personalizada para a versão original de PlayStation. São cinco finais, então a platina pede pelo menos cinco partidas. A primeira é a mais longa; os Next Fear seguintes são bem mais rápidos. As duas missões opcionais (salvar Cybil e ajudar Kaufmann) têm itens perdíveis, então siga o checklist na primeira partida. Condições de desbloqueio das armas secretas seguem guias da época.</p></div>
  </section>
  <section id="sh1-roadmap" tabindex="-1" class="guidebox" lang="pt-BR">
    <h2 class="heading" lang="en">Roadmap</h2>
    ${sh1Roadmap.map(([title,description,ids],stage) => `<section class="guide-stage">
      <h2 lang="en">Stage ${stage+1}: ${esc(title)}</h2>
      <p>${description}</p>
      ${sh1StageCards(ids,earned)}
    </section>`).join('')}
  </section>
  <section id="sh1-strategies" tabindex="-1" class="guidebox" lang="pt-BR">
    <h2 class="heading" lang="en">Tips &amp; Strategies</h2>
    <div class="guide-intro"><h3 lang="en">Endings</h3></div>
    <div class="guide-intro sh4-endings"><table>
      <thead><tr><th scope="col" lang="en">Ending</th><th scope="col">Requisito</th></tr></thead>
      <tbody>${sh1Endings.map(([name,req]) => `<tr><th scope="row" lang="en">${esc(name)}</th><td>${esc(req)}</td></tr>`).join('')}</tbody>
    </table></div>
    <div class="guide-intro"><h3 lang="en">Bosses</h3></div>
    <div class="guide-intro sh4-endings"><table lang="en">
      <thead><tr><th scope="col">#</th><th scope="col">Boss</th><th scope="col">Location</th></tr></thead>
      <tbody>${sh1Bosses.map(([boss,place],i) => `<tr><th scope="row">${i+1}</th><td>${esc(boss)}</td><td>${esc(place)}</td></tr>`).join('')}</tbody>
    </table></div>
    <div class="guide-intro"><p>Deixe o rádio ligado para saber quando há monstros por perto e use a lanterna nos lugares escuros. Fugir costuma ser melhor que lutar: guarde munição para os chefes. Salve sempre que achar um caderno de anotações.</p></div>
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
    if (!guide) return `<div id="sh1-trophy-${i}" class="trophy ${complete?'earned':''}" data-trophy-tier="${tier}">${header}</div>`;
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
        <h2 class="heading">${guide?'Trophy Guide':game.name+' · Trophies'}</h2>
        ${guide?'':`<div class="tools">
          <input id="sh1-search" type="search" aria-label="Search trophies" placeholder="Search trophies">
          <select id="sh1-filter" aria-label="Filter trophies">${[
            ['all','All trophies'],['earned','Earned'],['locked','Unearned'],['p','Platinum'],['g','Gold'],['s','Silver'],['b','Bronze'],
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
