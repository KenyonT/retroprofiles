// The Legend of Zelda: Ocarina of Time — Nintendo Switch 2 (2026).
const ootrTrophyData = [
  ['p','Legend Reborn','Lenda Renascida','Earn all 32 other trophies.','Obtenha os outros 32 troféus.','legend-reborn.webp',[],
    'Marque os outros 32 troféus no RetroProfiles. Use o mapa e os checklists para comparar a coleta no seu arquivo de jogo. A platina aparece automaticamente na lista.'],
  ['b','Ready for Adventure','Pronto para a Aventura','Equip the Kokiri Sword and Deku Shield.','Equipe a Kokiri Sword e o Deku Shield.','kokiri-sword.webp',['UNMISSABLE'],
    'Em Kokiri Forest, passe pelo túnel, suba a escada junto à pedra rolante e pule para a plataforma do baú. Junte 40 rúpias para o escudo na loja e equipe ambos antes de falar com Mido.'],
  ['b','The Deku Tree’s Curse','A Maldição da Árvore Deko','Defeat Queen Gohma and obtain the Kokiri’s Emerald.','Derrote Queen Gohma e obtenha a Kokiri’s Emerald.','gohma.webp',['STORY'],
    'Dentro da árvore, pegue o Fairy Slingshot e use fogo para abrir as passagens com teias. Na arena, mire no olho de Gohma quando ele ficar vermelho. Atire e ataque quando ela cair. Antes de sair, confira se pegou o Heart Container.'],
  ['b','Brother of the Gorons','Irmão dos Gorons','Defeat King Dodongo and obtain the Goron’s Ruby.','Derrote King Dodongo e obtenha o Goron’s Ruby.','king-dodongo.webp',['STORY'],
    'Mostre a carta de Zelda ao guarda de Kakariko e toque Saria’s Song para Darunia. Use Bomb Flowers e depois as próprias bombas na caverna. Jogue uma bomba na boca do chefe quando ele inspirar, ataque na queda e desvie do rolamento junto à borda.'],
  ['b','Inside Jabu-Jabu','Dentro de Jabu-Jabu','Defeat Barinade and obtain the Zora’s Sapphire.','Derrote Barinade e obtenha a Zora’s Sapphire.','barinade.webp',['STORY'],
    'Ganhe a Silver Scale no mergulho, mostre a carta de Ruto a King Zora e entregue um peixe vivo a Jabu-Jabu. Na masmorra, use o Boomerang para cortar as ligações de Barinade e abrir espaço para atingir o corpo.'],
  ['b','Seven Years Later','Sete Anos Depois','Open the Door of Time and draw the Master Sword.','Abra a Door of Time e retire a Master Sword.','master-sword.webp',['UNMISSABLE'],
    'Com as três pedras, vá ao portão do castelo e mergulhe no fosso para recuperar a Ocarina of Time. Toque a Song of Time no templo, abra a porta e retire a espada para passar à era adulta.'],
  ['b','A Grave Race','Corrida no Cemitério','Obtain the Hookshot from Dampé.','Obtenha o Hookshot de Dampé.','hookshot-race.webp',['UNMISSABLE'],
    'Vá adulto ao cemitério de Kakariko e abra a tumba de Dampé. Siga-o sem tocar nas chamas para ganhar o Hookshot. Volte na mesma visita para melhorar seu tempo e pegar o Pedaço de Coração.'],
  ['b','A Horse of Your Own','Epona, Enfim','Win Epona from Ingo and escape the ranch.','Ganhe Epona de Ingo e escape do rancho.','epona.webp',['SIDE QUEST','MINIGAME'],
    'Aprenda Epona’s Song com Malon na infância. Adulto, alugue um cavalo, chame Epona e fique montado ao falar com Ingo. Vença as duas corridas usando as cenouras nas retas. Pule a cerca quando ele fechar o portão.'],
  ['b','The Forest Awakens','A Floresta Desperta','Defeat Phantom Ganon and awaken the Forest Sage.','Derrote Phantom Ganon e desperte a Sábia da Floresta.','phantom-ganon.webp',['STORY'],
    'Use o Hookshot para entrar no templo e recupere o Fairy Bow. Mire no quadro de onde o cavaleiro realmente sai. Na segunda fase, devolva o disparo com a espada e corra para atacar quando ele cair. Depois, volte ao templo para liberar a troca de idade.'],
  ['b','Fire on the Mountain','Fogo na Montanha','Defeat Volvagia and awaken the Fire Sage.','Derrote Volvagia e desperte o Sábio do Fogo.','volvagia.webp',['STORY'],
    'Consiga a Goron Tunic antes de entrar na cratera, liberte os Gorons para reunir chaves e procure o Megaton Hammer. Bata na cabeça de Volvagia quando ela ficar exposta e mantenha distância da chama e das rochas quando o dragão estiver voando.'],
  ['b','Still Waters','Águas Profundas','Defeat Morpha and awaken the Water Sage.','Derrote Morpha e desperte a Sábia da Água.','morpha.webp',['STORY'],
    'Na Ice Cavern, engarrafe Blue Fire, pegue as Iron Boots e descongele King Zora para a Zora Tunic. No Water Temple, confira a sala escondida sob a plataforma da torre central após mudar o nível da água. Contra Morpha, puxe o núcleo com Longshot e ataque fora do alcance dos tentáculos.'],
  ['b','Eyes of Truth','Olhos da Verdade','Obtain the Lenses of Truth at the Bottom of the Well.','Obtenha as Lenses of Truth no fundo do poço.','lens-of-truth.webp',['UNMISSABLE'],
    'Aprenda Song of Storms com o homem do moinho como adulto. Volte criança, toque a música no moinho para drenar o poço e derrote Dead Hand para abrir o baú das lentes. Use-as no jogo de baús e nas áreas ilusórias.'],
  ['b','The Shadow Breaks','Fim das Sombras','Defeat Bongo Bongo and awaken the Shadow Sage.','Derrote Bongo Bongo e desperte a Sábia das Sombras.','bongo-bongo.webp',['STORY'],
    'Use Din’s Fire nas tochas da entrada. Dentro do templo, use as lentes para encontrar passagens e plataformas e pegue as Hover Boots. Atire nas duas mãos do chefe, revele o olho com as lentes e acerte-o antes de avançar com a espada.'],
  ['b','The Gerudo Pass','Passe das Gerudo','Rescue all four carpenters and receive the Gerudo Pass.','Resgate os quatro carpinteiros e receba o Gerudo Pass.','gerudo-pass.webp',['STORY'],
    'Cruze a ponte de Gerudo Valley com Epona ou Longshot, siga para a fortaleza e entre por rotas altas. Em cada cela, vença a Gerudo que aparece e use a chave no cadeado. A última libertação rende o passe para circular e acessar o campo de provas.'],
  ['s','Two Ages, One Spirit','Duas Eras, Um Espírito','Defeat Twinrova and awaken the Spirit Sage.','Derrote Twinrova e desperte a Sábia do Espírito.','twinrova.webp',['STORY'],
    'Atravesse a Mirage Desert com as lentes e aprenda Requiem of Spirit para retornar criança. Pegue as Silver Gauntlets na parte infantil e, adulto, obtenha o Mirror Shield. Reflita fogo contra a bruxa de gelo e vice-versa. Contra Twinrova fundida, acumule ataques do mesmo elemento no escudo antes de devolver a energia.'],
  ['b','Light Against Darkness','Luz Contra as Trevas','Receive the Light Arrows from Zelda.','Receba as Light Arrows de Zelda.','light-arrow.webp',['UNMISSABLE'],
    'Reúna os medalhões e volte ao Temple of Time. Depois da cena com Zelda, equipe as Light Arrows e abasteça a magia. No castelo, elas destroem os núcleos das barreiras e abrem brechas contra Ganondorf.'],
  ['g','Hero of Time','Herói do Tempo','Defeat Ganondorf and Ganon and see the ending.','Derrote Ganondorf e Ganon e assista ao final.','ganon.webp',['STORY'],
    'Devolva as esferas de Ganondorf com a espada e acerte uma Light Arrow quando ele ficar vulnerável. Depois da fuga com Zelda, contorne Ganon e ataque a cauda. Recupere a Master Sword quando a barreira cair e use-a no golpe final. Confirme o término da história para liberar a última prova do museu.'],
  ['g','The Curse Is Broken','A Maldição Foi Quebrada','Collect all 100 Gold Skulltula Tokens.','Colete os 100 tokens de Gold Skulltula.','skulltula-token.webp',['COLLECTABLE'],
    'Passe pela House of Skulltula com 20 tokens para receber a Echo Gem. Use os indicadores por área do mapa e o vídeo em cada linha do checklist. O marcador distingue criança, adulto e a coleta que usa as duas eras. Com 50, volte à casa para um Pedaço de Coração.'],
  ['g','Heart of Hyrule','Coração de Hyrule','Collect all 36 Pieces of Heart and reach 20 hearts.','Colete os 36 Pedaços de Coração e chegue a 20 corações.','heart-container.webp',['COLLECTABLE'],
    'Você começa com três corações. Recolha os oito recipientes dos chefes de masmorra, mais os 36 fragmentos, que formam nove corações. O checklist usa os locais do Switch 2 e inclui as duas pistas de fada em Hyrule Field e a compra na cratera.'],
  ['s','The Goron Masterpiece','A Obra-Prima Goron','Complete the adult trade sequence and receive Biggoron’s Sword.','Complete a sequência de trocas e receba a Biggoron’s Sword.','biggoron-sword.webp',['SIDE QUEST','TIME LIMITED'],
    'Descongele King Zora antes de aceitar o Eyeball Frog. Use Epona nas entregas com prazo e planeje o trajeto sem teletransportes, que estragam os itens cronometrados. Após entregar o colírio, aguarde os dias que Biggoron pedir e troque o Claim Check pela espada.'],
  ['s','Five Bottles of Hyrule','Cinco Garrafas de Hyrule','Obtain all five bottles in the Switch 2 remake.','Obtenha as cinco garrafas no remake de Switch 2.','bottles.webp',['COLLECTABLE','SIDE QUEST'],
    'Pegue quatro garrafas criança, começando pelo inseto da Potion Shop. A do lago vira reutilizável depois de entregar a carta. Adulto, use Epona e Fairy Bow em Hyrule Field e entregue cinco Big Poes ao coletor para pegar a quinta.'],
  ['s','Ocarina Maestro','Maestro da Ocarina','Learn all 12 standard songs and register Scarecrow’s Song.','Aprenda as 12 músicas padrão e registre a Canção do Espantalho.','ocarina-maestro.webp',['COLLECTABLE'],
    'Aprenda as seis canções básicas e as seis melodias de teletransporte. No lago, toque uma sequência para Bonooru quando criança e repita para ele como adulto. Teste a canção num local onde Pierre possa aparecer.'],
  ['s','The Fairies’ Favor','O Favor das Fadas','Receive all six Great Fairy gifts.','Receba os seis presentes das Grandes Fadas.','great-fairy.webp',['COLLECTABLE','SIDE QUEST'],
    'Toque Zelda’s Lullaby em cada fonte e leve a oferenda indicada. Com 30 tokens, resgate a carteira de 1.000 rúpias antes das fontes mais caras. A última fonte fica fora do castelo e exige Golden Gauntlets.'],
  ['b','A Face for Every Occasion','Um Rosto para Cada Ocasião','Finish the mask trade and obtain the Mask of Truth.','Complete a sequência de máscaras e obtenha a Mask of Truth.','mask-of-truth.webp',['SIDE QUEST'],
    'Venda as quatro máscaras e pague a loja entre uma entrega e outra. Em Lost Woods, toque Saria’s Song para o Skull Kid e pegue o fragmento antes de vender a Skull Mask. Se quiser a bolsa de Deku Sticks, use a máscara no Forest Stage antes da venda.'],
  ['s','Fully Stocked','Arsenal Completo','Unlock capacity for 40 bombs, 50 arrows, and 1,000 Rupees.','Desbloqueie a capacidade de 40 bombas, 50 flechas e 1.000 rúpias.','fully-equipped.webp',['COLLECTABLE'],
    'Ganhe as duas melhorias da Bomb Bag, as duas da aljava e resgate a Giant’s Wallet na House of Skulltula com 30 tokens. O troféu conta o limite de cada bolsa, então não é preciso encher o inventário.'],
  ['s','Ice of the Desert','Gelo do Deserto','Obtain the Ice Arrows in the Gerudo Proving Grounds.','Encontre as Ice Arrows no Gerudo Proving Grounds.','ice-arrow.webp',['SIDE QUEST'],
    'Depois do Spirit Temple, pague a entrada com o passe Gerudo. Leve Longshot, lentes, martelo, Iron Boots e Silver Gauntlets. Reúna as chaves nas salas laterais e reserve sete para o caminho da esquerda no labirinto central.'],
  ['s','Mounted Marksman','Arqueiro Montado','Earn both prizes in Gerudo Horseback Archery.','Ganhe os dois prêmios do arco e flecha a cavalo das Gerudo.','horseback-archery.webp',['MINIGAME','SIDE QUEST'],
    'Vá adulto com Epona e o passe Gerudo. Use os vasos para somar pontos seguidos e mire no centro dos alvos grandes no retorno. No Switch 2, mire nas marcas de 750 para o fragmento e 1.400 para a aljava, em tentativas separadas.'],
  ['b','Deep Diver','Mergulhador das Profundezas','Earn the Golden Scale at the Fishing Pond.','Ganhe a Golden Scale no Fishing Pond.','golden-scale.webp',['MINIGAME'],
    'Vá adulto ao lago de pesca e use a isca comum. Procure um peixe acima de 60 cm e leve-o para medir. Depois, mergulhe até o fundo do tanque do laboratório e fale com o cientista para pegar outro Pedaço de Coração.'],
  ['b','A Message Across Time','Uma Mensagem Através do Tempo','Solve both Fairy’s Thoughts Heart Piece puzzles.','Resolva os dois enigmas de Fairy’s Thoughts que rendem Pedaços de Coração.','threads-of-time.webp',['NEW IN REMAKE','SIDE QUEST'],
    'Leia as pistas adulto: uma fica perto da árvore da gruta junto ao castelo, a outra na reentrância de pedra no caminho de Gerudo Valley. Volte criança. Abra o baú da reentrância e use a senha na gruta para comprar o outro fragmento por 100 rúpias.'],
  ['b','Dream of Fallen Foes','Sonho dos Inimigos Derrotados','Enter the Hall of Fallen Foes.','Entre no Museu dos Mil Monstros.','hall-of-fallen-foes.webp',['NEW IN REMAKE','SIDE QUEST'],
    'Vença o Forest Temple, fale com Sheik no Temple of Time e volte criança. Entre em Kakariko vindo de Hyrule Field para ouvir Kaepora Gaebora. Durma na cama verde da pousada ao sul da vila para acessar o museu.'],
  ['b','One More Round','Mais Uma Rodada','Win an individual boss rematch in the Hall of Fallen Foes.','Vença uma revanche individual no Museu dos Mil Monstros.','rematch.webp',['NEW IN REMAKE','DIFFICULTY SPECIFIC'],
    'Escolha uma estátua de chefe liberada no perímetro. Gohma é uma boa primeira revanche: atire no olho vermelho com o Slingshot e ataque quando ela cair. Confirme o tempo registrado no resultado.'],
  ['g','The Three Owls','As Três Corujas','Clear all three owl trials in the Hall of Fallen Foes.','Conclua as três provas das corujas no Museu dos Mil Monstros.','boss-rush.webp',['NEW IN REMAKE','DIFFICULTY SPECIFIC'],
    'Faça a prova das três pedras após entrar no museu, a dos cinco sábios depois de vencer os templos de adulto e a do Herói do Tempo depois do final. As provas têm condições iniciais próprias. Abra os baús de rúpias e compre cura nos intervalos. Confira as três corujas na casa de Link.'],
  ['s','Legend of the Pond','Lenda do Lago','Catch a Hylian Loach at the Fishing Pond.','Pesque um Hylian Loach no Fishing Pond.','hylian-loach.webp',['MINIGAME','RNG'],
    'Depois de ganhar um prêmio na pescaria, procure a Sinking Lure nas margens. Use-a para alcançar o peixe comprido que fica perto do fundo. A isca de profundidade é para o Loach. Use a isca normal para os prêmios de tamanho.'],
].map(([tier,title,portugueseTitle,englishDescription,description,art,tags,tip])=>({
  tier,title,portugueseTitle,englishDescription,description,art,tags,tip,
}));

const ootrTrophyOrder = [
  0,1,2,3,4,5,6,7,8,29,30,9,10,11,12,13,14,15,
  28,20,21,23,26,27,32,25,19,24,22,17,18,16,31,
];

const ootRemake = {
  id: 'ootr',
  name: 'The Legend of Zelda: Ocarina of Time (Remake)',
  seriesStage: 'The Legend of Zelda: Ocarina of Time',
  title: 'The Legend of Zelda: Ocarina of Time (Remake) Trophy Guide',
  platform: 'NS2',
  platformName: 'Nintendo Switch 2',
  route: 'data-page="ootr-guide"',
  hash: 'ocarina-of-time-remake-guide',
  coverPath: 'assets/covers/ocarina-of-time-remake-cover.webp',
  cover: () => `<div class="cover ootr-cover"><img src="${ootRemake.coverPath}" alt=""></div>`,
  difficulty: '6/10',
  playthroughs: 1,
  hours: 45,
  storageKey: 'retroprofiles-ootr-v2',
  trophies: ootrTrophyData.map(({tier,portugueseTitle,title,description,tip}) => [tier,title,description,tip]),
};

function ootrTrophyBadge(i) {
  const {art} = ootrTrophyData[i];
  return `<span class="sh4-trophy-art ootr-trophy-art" data-art="${art}"><img src="assets/ootr-trophy-art/${art}" alt="" loading="lazy"></span>`;
}

const ootrTrophyListText = {
  en: ootrTrophyData.map(({englishDescription}) => englishDescription),
  pt: ootrTrophyData.map(({portugueseTitle}) => portugueseTitle),
  secrets: [14,16,31],
};

const ootrTrophyRoute = 'data-page="ootr-trophies"';

function ootrProgress() {
  let saved = [];
  try {
    saved = JSON.parse(localStorage.getItem(ootRemake.storageKey) || '[]');
  } catch {}
  const total = ootRemake.trophies.length;
  const done = new Set(Array.isArray(saved) ? saved.filter(i => Number.isInteger(i) && i > 0 && i < total) : []);
  if (done.size === total - 1) done.add(0);
  return done;
}

function ootrListEntry() {
  const game = ootRemake;
  return `<div class="entry">${game.cover()}<div class="entrytext"><a ${ootrTrophyRoute}>${game.name}</a><br><span class="platform">${game.platform}</span></div>${guideTrophySummary(game.trophies)}</div>`;
}

const ootrSkulltulas = [
  ["Inside the Deku Tree", "Criança", "1:04"],
  ["Inside the Deku Tree", "Criança", "1:17"],
  ["Inside the Deku Tree", "Criança", "1:30"],
  ["Inside the Deku Tree", "Criança", "1:45"],
  ["Kokiri Forest", "Criança, à noite", "1:56"],
  ["Castle Town", "Criança", "2:19"],
  ["Hyrule Castle", "Criança", "2:44"],
  ["Lon Lon Ranch", "Criança", "2:57"],
  ["Kakariko Village", "Criança", "3:10"],
  ["Kakariko Village", "Criança", "3:23"],
  ["Kakariko Village", "Criança", "3:36"],
  ["Kakariko Village", "Criança", "3:50"],
  ["Kakariko Village", "Criança", "4:03"],
  ["Kakariko Graveyard", "Criança", "4:14"],
  ["Kokiri Forest", "Criança", "4:39"],
  ["Lost Woods", "Criança", "5:05"],
  ["Lost Woods", "Criança", "5:29"],
  ["Death Mountain Trail", "Criança", "6:06"],
  ["Dodongo's Cavern", "Criança", "6:31"],
  ["Dodongo's Cavern", "Criança", "6:44"],
  ["Dodongo's Cavern", "Criança", "6:56"],
  ["Dodongo's Cavern", "Criança", "7:22"],
  ["Death Mountain Trail", "Criança", "7:34"],
  ["Goron City", "Criança", "7:46"],
  ["Death Mountain Crater", "Criança", "8:11"],
  ["Zora's River", "Criança", "8:35"],
  ["Zora's River", "Criança, à noite", "8:47"],
  ["Zora's Fountain", "Criança", "9:00"],
  ["Inside Jabu-Jabu's Belly", "Criança", "9:13"],
  ["Inside Jabu-Jabu's Belly", "Criança", "9:38"],
  ["Inside Jabu-Jabu's Belly", "Criança", "9:50"],
  ["Inside Jabu-Jabu's Belly", "Criança", "10:02"],
  ["Zora's Fountain", "Criança", "10:15"],
  ["Lake Hylia", "Criança", "10:30"],
  ["Lake Hylia", "Criança", "10:45"],
  ["Lake Hylia", "Criança", "10:58"],
  ["Lon Lon Ranch", "Criança, à noite", "11:24"],
  ["Lon Lon Ranch", "Criança", "11:36"],
  ["Kakariko Graveyard", "Criança, à noite", "11:49"],
  ["Gerudo Valley", "Criança, à noite", "12:03"],
  ["Gerudo Valley", "Criança", "12:16"],
  ["Hyrule Field", "Criança", "12:55"],
  ["Hyrule Field", "Criança", "13:09"],
  ["Hyrule Field", "Duas idades", "13:22"],
  ["Outside Ganon's Castle", "Adulto", "14:02"],
  ["Kakariko Village", "Adulto, à noite", "14:29"],
  ["Kokiri Forest", "Adulto, à noite", "14:43"],
  ["Lost Woods", "Adulto", "14:56"],
  ["Sacred Forest Meadow", "Adulto", "15:21"],
  ["Forest Temple", "Adulto", "15:34"],
  ["Forest Temple", "Adulto", "15:49"],
  ["Forest Temple", "Adulto", "16:14"],
  ["Forest Temple", "Adulto", "16:26"],
  ["Forest Temple", "Adulto", "16:52"],
  ["Goron City", "Adulto", "17:05"],
  ["Fire Temple", "Adulto", "17:19"],
  ["Fire Temple", "Adulto", "17:46"],
  ["Fire Temple", "Adulto", "18:35"],
  ["Fire Temple", "Adulto", "18:46"],
  ["Fire Temple", "Adulto", "18:58"],
  ["Death Mountain Trail", "Adulto", "19:12"],
  ["Death Mountain Trail", "Adulto", "19:25"],
  ["Dodongo's Cavern", "Adulto", "19:38"],
  ["Zora's River", "Adulto", "19:51"],
  ["Zora's River", "Adulto", "20:04"],
  ["Zora's Domain", "Adulto", "20:18"],
  ["Ice Cavern", "Adulto", "20:32"],
  ["Ice Cavern", "Adulto", "20:58"],
  ["Ice Cavern", "Adulto", "21:10"],
  ["Lake Hylia", "Adulto", "21:24"],
  ["Water Temple", "Adulto", "21:36"],
  ["Water Temple", "Adulto", "22:02"],
  ["Water Temple", "Adulto", "22:15"],
  ["Water Temple", "Adulto", "22:40"],
  ["Water Temple", "Adulto", "22:52"],
  ["Lake Hylia", "Adulto, à noite", "23:19"],
  ["Hyrule Castle", "Criança", "23:30"],
  ["Death Mountain Crater", "Criança", "24:10"],
  ["Bottom of the Well", "Criança", "24:35"],
  ["Bottom of the Well", "Criança", "24:59"],
  ["Bottom of the Well", "Criança", "25:10"],
  ["Shadow Temple", "Adulto", "25:23"],
  ["Shadow Temple", "Adulto", "25:36"],
  ["Shadow Temple", "Adulto", "25:50"],
  ["Shadow Temple", "Adulto", "26:14"],
  ["Shadow Temple", "Adulto", "26:40"],
  ["Gerudo Valley", "Adulto, à noite", "27:06"],
  ["Gerudo Valley", "Adulto, à noite", "27:20"],
  ["Gerudo's Fortress", "Adulto", "27:32"],
  ["Gerudo's Fortress", "Adulto, à noite", "27:43"],
  ["Haunted Wasteland", "Adulto", "27:55"],
  ["Desert Colossus", "Adulto, à noite", "28:22"],
  ["Desert Colossus", "Criança", "28:36"],
  ["Spirit Temple", "Criança", "29:01"],
  ["Spirit Temple", "Criança", "29:15"],
  ["Spirit Temple", "Criança", "29:28"],
  ["Desert Colossus", "Adulto, à noite", "29:41"],
  ["Spirit Temple", "Adulto", "30:17"],
  ["Spirit Temple", "Adulto", "30:31"],
  ["Zora's Fountain", "Adulto", "30:43"],
];

const ootrHeartPieces = [
  'Lon Lon Ranch · Criança. Mova as caixas na torre do rancho para abrir o túnel.',
  'Kakariko Village · Planagem. Use um Cucco para chegar ao morador no telhado perto do moinho.',
  'Graveyard · Criança, à noite. Peça a Dampé para cavar os montes de terra e pague para insistir quando ele encontrar algo duro.',
  'Graveyard · Criança. Puxe a lápide da parte sudeste e inspecione a câmara subterrânea.',
  'Lost Woods · Criança. Suba no toco e copie as melodias dos dois Skull Kids.',
  'Lost Woods · Criança. Toque Saria’s Song para o Skull Kid sozinho antes de vender a Skull Mask.',
  'Goron City · Criança. Acenda as tochas e jogue uma bomba dentro da urna giratória.',
  'Kakariko Village · Criança. Depois da visita ao topo da montanha, aceite a carona da coruja e confira o telhado e a entrada lateral.',
  'Castle Town · Criança. Ganhe o fragmento quando ele aparecer como prêmio do Bombchu Bowling.',
  'Castle Town · Criança, à noite. Leve Richard, o cachorro branco, de volta à dona no beco.',
  'Zora’s River · Criança. Plane com um Cucco para alcançar a primeira plataforma alta no meio do caminho.',
  'Zora’s River · Criança. Use outro Cucco no trecho superior para alcançar a borda perto da cachoeira.',
  'Zora’s Domain · Criança. Acenda as tochas até as que ficam atrás da cachoeira para revelar o baú.',
  'Lake Hylia · Criança. Entregue um peixe grande, de preferência acima de 55 cm, pescado com isca comum.',
  'Gerudo Valley · Criança. Plane com o Cucco até o baú no desfiladeiro.',
  'Gerudo Valley · Alcance a reentrância atrás da queda d’água.',
  'Graveyard · Plante um Magic Bean quando criança e suba na planta quando adulto.',
  'Kakariko Village · Adulto. Pegue o fragmento no moinho pelo caminho de saída da primeira corrida de Dampé.',
  'Graveyard · Adulto. Repita a corrida de Dampé e termine em menos de um minuto para ganhar o fragmento.',
  'Lake Hylia · Plante um Magic Bean criança e use a planta adulto para chegar ao telhado do laboratório.',
  'Death Mountain Trail · Use adulto a planta da entrada de Dodongo’s Cavern ou alcance a plataforma pela parte alta da trilha.',
  'Death Mountain Crater · Desça pela parede escalável até a reentrância.',
  'Kakariko Village · Entregue 50 tokens na House of Skulltula.',
  'Death Mountain Crater · Plante um Magic Bean criança perto do ponto da Bolero of Fire e use a planta adulto.',
  'Zora’s Fountain · Adulto. Salte pelos blocos de gelo flutuante onde antes ficava Jabu-Jabu.',
  'Zora’s Fountain · Adulto. Use Iron Boots e Zora Tunic para pegar o fragmento no fundo.',
  'Lake Hylia · Adulto. Use Golden Scale para tocar o fundo do tanque e fale com o cientista.',
  'Zora’s River · Criança. Toque Song of Storms para as rãs.',
  'Zora’s River · Criança. Faça as cinco rãs crescerem com canções e vença o jogo das borboletas.',
  'Castle Town · Criança, à noite. Use as Lenses of Truth para vencer o Treasure Chest Game.',
  'Gerudo Fortress · Adulto. Alcance o baú alto com o Hookshot ou Longshot.',
  'Gerudo Fortress · Adulto. Ganhe o primeiro prêmio do tiro com arco a cavalo.',
  'Desert Colossus · Plante um Magic Bean criança e use a planta adulto para alcançar o fragmento.',
  'Hyrule Field · Leia a pista adulto junto ao baú na reentrância de pedra do lado de Gerudo. Abra o baú como criança.',
  'Hyrule Field · Leia adulto a pista junto à árvore perto do fosso. Criança, dê a senha ao Business Scrub da gruta e pague 100 rúpias.',
  'Death Mountain Crater · Compre o fragmento do Business Scrub por 100 rúpias.',
];

const ootrTrophyGroups = ['STORY','UNMISSABLE','NEW IN REMAKE','COLLECTABLE','SIDE QUEST','MINIGAME','TIME LIMITED','DIFFICULTY SPECIFIC','RNG']
  .map(label => [label,ootrTrophyOrder.filter(i => ootrTrophyData[i].tags.includes(label))]);

const ootrRoadmap = [
  ['Childhood: The Three Spiritual Stones',
    'Equipe espada e escudo, vença Gohma e passe por Castle Town para pegar a garrafa da Potion Shop. Em Kakariko, junte os Cuccos e mostre a carta ao guarda. Pegue bombas em Dodongo’s Cavern e faça a primeira oferenda das fadas no topo da montanha. Em Zora’s Domain, ganhe a Silver Scale para a carta de Ruto. Plante Magic Beans nos locais que quer revisitar adulto.',
    [1,2,3,4,5]],
  ['Adulthood: The Forest, Fire and Water Temples',
    'Pegue o Hookshot e Epona. Depois do Forest Temple, volte criança pelo Temple of Time e abra o museu em Kakariko. Faça sua primeira revanche. Na sequência dos templos, pegue a Goron Tunic, o martelo, as Iron Boots e o Longshot. Guarde Blue Fire para descongelar King Zora e facilitar a rota de Biggoron.',
    [6,7,8,29,30,9,10]],
  ['Across Both Eras: Shadow, Spirit and Hyrule’s Side Quests',
    'Volte criança para drenar o poço e pegar as lentes. Faça Shadow Temple, liberte os carpinteiros e atravesse o deserto. Leia as pistas de fada adulto antes de pegar os dois fragmentos criança. Termine a troca de Biggoron, as garrafas e as coleções antes da entrada final no castelo. A sexta fada precisa das Golden Gauntlets, que ficam dentro do castelo.',
    [11,12,13,14,15,28,20,21,23,26,27,32,25,19,24,17,18,22]],
  ['Ganon and the Three Owl Trials',
    'Com as Light Arrows, remova a barreira do castelo e derrote Ganondorf e Ganon. Depois dos créditos, volte ao museu para a prova do Herói do Tempo. Se ainda faltarem as provas das pedras e dos sábios, faça as duas e confirme as três corujas na estante da casa de Link.',
    [16,31,0]],
];

const ootrLongplay = 'C-wH3DgfG84';
const ootrSkullVideo = 'axXmSxmLJ_w';
const ootrHeartVideo = 'YFq8pU8mAbc';
const ootrChapterVideos = [
  ['Kokiri Forest',398],['Great Deku Tree',1884],['Castle Town & Princess Zelda',4050],
  ['Kakariko Village',6219],['Goron City',8604],['Dodongo’s Cavern',10357],
  ['Zora’s Domain',13297],['Inside Jabu-Jabu',14498],['Door of Time',17700],
  ['Hookshot',20401],['Epona',22028],['Forest Temple',24900],
  ['Fire Temple',28462],['Ice Cavern',31695],['Water Temple',32891],
  ['Bottom of the Well',39058],['Shadow Temple',42889],['Gerudo Fortress',46238],
  ['Spirit Temple',49520],['Ganon’s Castle',53874],['Ganondorf',55622],['Ganon',56471],
  ['Hall of Fallen Foes',57841],
];

const ootrChecklists = {
  17: ['Os 100 tokens de Gold Skulltula', ootrSkulltulas.map(([area,age,time],i)=>[`${i+1}. ${area} · ${age}`,time])],
  18: ['Os 36 Pedaços de Coração', ootrHeartPieces],
  19: ['A sequência de Biggoron', [
    'Kakariko · Pegue o Pocket Egg, espere o Pocket Cucco nascer, acorde Talon e volte à dona dos Cuccos.',
    'Lost Woods · Leve Cojiro ao homem na clareira para receber Odd Mushroom.',
    'Com prazo · Entregue Odd Mushroom à Granny na parte de trás da Potion Shop de Kakariko.',
    'Lost Woods · Troque Odd Poultice com Fado pelo Poacher’s Saw.',
    'Gerudo Valley · Entregue a serra ao carpinteiro junto à tenda.',
    'Death Mountain Trail · Leve a espada quebrada a Biggoron para receber a receita.',
    'Com prazo · Mostre a receita a King Zora descongelado e leve o Eyeball Frog ao cientista de Lake Hylia.',
    'Com prazo · Entregue as Eye Drops a Biggoron pelo caminho da montanha.',
    'Death Mountain Trail · Após os dias de espera, mostre o Claim Check e receba a espada.',
  ]],
  20: ['As cinco garrafas', [
    'Castle Town · Criança. Capture o inseto na Potion Shop e receba a garrafa com Red Potion.',
    'Lon Lon Ranch · Criança. Encontre os três Super Cuccos de Talon no tempo da prova.',
    'Kakariko · Criança. Reúna os sete Cuccos no cercado.',
    'Lake Hylia · Criança. Mergulhe para pegar a carta e mostre-a a King Zora.',
    'Castle Town · Adulto. Entregue cinco Big Poes ao coletor, somando 500 pontos.',
  ]],
  21: ['As 13 melodias', [
    'Zelda’s Lullaby — Impa, após visitar Zelda no castelo.',
    'Epona’s Song — Malon criança, no rancho.',
    'Saria’s Song — Saria, no Sacred Forest Meadow.',
    'Sun’s Song — tumba da família real, em Kakariko Graveyard.',
    'Song of Time — após recuperar a Ocarina of Time.',
    'Song of Storms — homem do moinho, como adulto.',
    'Minuet of Forest — Sheik, a caminho de Forest Temple.',
    'Bolero of Fire — Sheik, em Death Mountain Crater.',
    'Serenade of Water — Sheik, depois de pegar as Iron Boots.',
    'Requiem of Spirit — Sheik, no Desert Colossus.',
    'Nocturne of Shadow — Sheik, na cena em Kakariko.',
    'Prelude of Light — Sheik, no Temple of Time após Forest Temple.',
    'Scarecrow’s Song — crie a melodia com Bonooru em Lake Hylia e repita-a na era adulta.',
  ]],
  22: ['As seis fontes e suas oferendas', [
    'Death Mountain Summit · 25 rúpias. Abra a entrada com bomba para ganhar magia e Din’s Fire.',
    'Hyrule Castle · 50 rúpias. Abra a fonte junto ao castelo criança para aprimorar o Spin Attack.',
    'Zora’s Fountain · 100 rúpias. Exploda a pedra rachada depois de Jabu-Jabu para Farore’s Wind.',
    'Death Mountain Crater · 200 rúpias. Quebre as rochas com o martelo adulto para dobrar a magia.',
    'Desert Colossus · 300 rúpias. Exploda a parede entre as palmeiras para Nayru’s Love.',
    'Exterior de Ganon’s Castle · 500 rúpias. Erga o bloco com Golden Gauntlets para reduzir o dano recebido.',
  ]],
  23: ['Os compradores da Happy Mask Shop', [
    'Keaton Mask — guarda do portão em Kakariko.',
    'Skull Mask — Skull Kid em Lost Woods, após pegar o fragmento da música.',
    'Spooky Mask — menino no cemitério de Kakariko, durante o dia.',
    'Bunny Hood — corredor em Hyrule Field.',
    'Pague a última dívida e pegue a Mask of Truth.',
  ]],
  24: ['Melhorias de capacidade', [
    'Bomb Bag 30 e 40 · criança, Rolling Goron em Goron City e Bombchu Bowling em Castle Town.',
    'Quiver 40 e 50 · adulto, Shooting Gallery em Kakariko e arco a cavalo na fortaleza Gerudo.',
    'Giant’s Wallet 1.000 · 30 tokens na House of Skulltula.',
  ]],
  28: ['Pistas de fada em Hyrule Field', [
    'Árvore junto ao fosso de Castle Town · Leia a pista adulto e compre o fragmento do Business Scrub na infância.',
    'Reentrância de pedra no caminho de Gerudo Valley · Leia a pista adulto e abra o mesmo baú criança.',
  ]],
  31: ['As três provas no museu', [
    'Coruja de pedra · Spiritual Stones: Gohma, King Dodongo e Barinade.',
    'Coruja de prata · Five Sages: Phantom Ganon, Volvagia, Morpha, Bongo Bongo e Twinrova.',
    'Coruja de ouro · Hero of Time: os oito chefes de masmorra, Ganondorf e Ganon.',
  ]],
};

const ootrTrophyVideos = Object.fromEntries([
  [2,1],[3,5],[4,7],[5,8],[8,11],[9,12],[10,14],[11,15],[12,16],[14,18],[16,20],[29,22],
].map(([id,chapter]) => {
  const [title,start]=ootrChapterVideos[chapter];
  return [id,{id:ootrLongplay,start,title,credit:'BeardBear (Switch 2)'}];
}));
ootrTrophyVideos[17] = {id:ootrSkullVideo,title:'As 100 Gold Skulltulas do Switch 2',credit:'JSkeleton’s Nintendo World'};
ootrTrophyVideos[18] = {id:ootrHeartVideo,title:'Os 36 Pedaços de Coração do Switch 2',credit:'BeardBear'};
ootrTrophyVideos[31] = {id:'Y2KjdGsDMO4',title:'A prova do Herói do Tempo',credit:'BeardBear'};

const ootrChecklistKey = 'retroprofiles-ootr-guide-v2';

function ootrChecklistState() {
  try {
    const saved = JSON.parse(localStorage.getItem(ootrChecklistKey));
    if (saved && typeof saved === 'object' && !Array.isArray(saved)) return saved;
  } catch {}
  return {};
}

function ootrChecklist(i) {
  const checklist = ootrChecklists[i];
  if (!checklist) return '';
  const [title,items] = checklist;
  const saved = ootrChecklistState();
  return `<details class="guide-checklist" lang="pt-BR">
    <summary>${esc(title)}</summary>
    ${items.map((item,index) => {
      const [label,time] = Array.isArray(item)?item:[item];
      const key = `${i}-${index}`;
      const seconds = time ? time.split(':').reduce((total,value)=>total*60+Number(value),0) : 0;
      const video = time ? ` <a href="https://www.youtube.com/watch?v=${ootrSkullVideo}&amp;t=${seconds}s" target="_blank" rel="noopener" aria-label="Ver trecho de vídeo: ${esc(label)}">${esc(time)}</a>` : '';
      const checkbox = `<label class="guide-check"><input type="checkbox" data-ootr-check="${key}" ${saved[key]?'checked':''}> ${esc(label)}</label>`;
      return time ? `<div class="ootr-check-with-video">${checkbox}${video}</div>` : checkbox;
    }).join('')}
  </details>`;
}

const ootrGuideSections = [
  ['ootr-overview', 'Overview'],
  ['ootr-roadmap', 'Roadmap'],
  ['ootr-strategies', 'Tips & Strategies'],
];

let ootrHideEarned = false;
let ootrActiveSection = 'ootr-overview';

function ootrTrophyLink(i, earned) {
  const [tier,name] = ootRemake.trophies[i];
  return `<a class="${tier}" lang="en" href="#ootr-trophy-${i}" data-ootr-earned="${earned.has(i)}">${cup(tier,true)}${name}</a>`;
}

function ootrStageCards(ids, earned) {
  return `<div class="guide-cards">${ids.map(i => {
    const [tier,name,description] = ootRemake.trophies[i];
    return `<div class="guide-card ${earned.has(i)?'earned':''}" data-ootr-earned="${earned.has(i)}">
      ${ootrTrophyBadge(i)}
      <a href="#ootr-trophy-${i}"><span class="${tier}" lang="en">${name}</span><small>${description}</small></a>
    </div>`;
  }).join('')}</div>`;
}

function ootrGuideContent(earned) {
  return `<section id="ootr-overview" tabindex="-1" class="guidebox" lang="pt-BR">
    <h2 class="heading" lang="en">Overview</h2>
    ${guideOverviewMetrics(ootRemake)}
    <div class="guide-tags" lang="en">${ootrTrophyGroups.map(([label,ids]) =>
      `<div class="guide-tagrow">${guideTagBadge(label)}<div>${ids.map(i => ootrTrophyLink(i,earned)).join('')}</div></div>`
    ).join('')}</div>
    <div class="guide-intro"><p>Platina personalizada para o remake oficial de Nintendo Switch 2. Uma campanha basta. Separe rúpias para as Grandes Fadas, use as duas idades para completar as coleções e retorne ao Museu dos Mil Monstros depois dos créditos.</p></div>
  </section>
  <section id="ootr-roadmap" tabindex="-1" class="guidebox" lang="pt-BR">
    <h2 class="heading" lang="en">Roadmap</h2>
    ${ootrRoadmap.map(([title,description,ids],stage) => `<section class="guide-stage">
      <h2 lang="en">Stage ${stage+1}: ${esc(title)}</h2>
      <p>${description}</p>
      ${ootrStageCards(ids,earned)}
    </section>`).join('')}
  </section>
  <section id="ootr-strategies" tabindex="-1" class="guidebox" lang="pt-BR">
    <h2 class="heading" lang="en">Tips &amp; Strategies</h2>
    <div class="guide-intro">
      <h3 lang="en">Collecting across both eras</h3>
      <p>Abra Threads of Time para retomar missões e confira os indicadores no mapa. A Echo Gem, prêmio de 20 Gold Skulltulas, ajuda a localizar as aranhas. Com 30 tokens você pode carregar 1.000 rúpias. Guarde pelo menos 500 para a última fada.</p>
      <p>Na infância, plante feijões e resolva as visitas de Castle Town, que muda na era adulta. Depois de Forest Temple, você pode voltar no tempo para concluir as duas pistas de Fairy’s Thoughts, pegar os fragmentos restantes e visitar o museu.</p>
      <p>No museu, as corujas marcam as três primeiras conclusões, uma por prova. Use as pausas para comprar cura. Se os tempos não forem registrados, confira a versão do jogo. A Nintendo corrigiu esse problema na <a href="https://en-americas-support.nintendo.com/app/answers/detail/a_id/71859/" target="_blank" rel="noopener">atualização 1.1.3</a>.</p>
    </div>
    <div class="guide-intro"><h3 lang="en">Walkthrough Video Index</h3></div>
    <div class="guide-intro sh4-endings"><table lang="en">
      <thead><tr><th scope="col">Location</th><th scope="col">Video</th></tr></thead>
      <tbody>${ootrChapterVideos.map(([name,start])=>`<tr><th scope="row">${esc(name)}</th><td><a href="https://www.youtube.com/watch?v=${ootrLongplay}&amp;t=${start}s" target="_blank" rel="noopener" aria-label="Watch ${esc(name)}">Watch</a></td></tr>`).join('')}</tbody>
    </table></div>
    <div class="guide-intro"><p><a href="https://www.nintendo.com/pt-br/store/products/the-legend-of-zelda-ocarina-of-time-switch-2/" target="_blank" rel="noopener">Nintendo</a> · <a href="https://www.rpgsite.net/guide/21671-the-legend-zelda-ocarina-time-remake-minimalist-100-walkthrough-all-items-gold-skulltula-tokens-heart-pieces" target="_blank" rel="noopener">RPG Site</a> · <a href="https://ocarinaoftime.mgn.gg/gold-skulltulas-in-the-remake" target="_blank" rel="noopener">Índice de Skulltulas</a> · <a href="https://hyruleatlas.com/ocarina-of-time-switch-2/heart-pieces/" target="_blank" rel="noopener">Fragmentos e rotas</a> · <a href="https://www.nintendolife.com/guides/zelda-ocarina-of-time-hall-of-fallen-foes-heroes-location-switch-2" target="_blank" rel="noopener">Desbloqueio do museu</a></p></div>
  </section>`;
}

function ootrSidebar(game, earned, completion) {
  const total = game.trophies.length;
  const totalPoints = game.trophies.reduce((sum,[tier]) => sum + tierPoints[tier],0);
  const wide = window.matchMedia?.('(min-width: 821px)').matches;
  return `<aside class="sh4-sidebar guide-side" aria-label="Ocarina of Time remake guide sidebar">
    <section class="guidebox sh4-game-card">
      <div class="sh4-sidebar-art"><img src="${game.coverPath}" alt="${game.name} (Switch 2)"></div>
      <div class="sh4-game-meta">
        <span class="platform">${game.platform}</span>
        <div>${medals(false,game.trophies)}<br><small>${total} Trophies · ${totalPoints.toLocaleString('en-US')} Points</small></div>
      </div>
    </section>
    <section class="guidebox sh4-progress" aria-labelledby="ootr-progress-title">
      <h2 id="ootr-progress-title" class="heading">Progress</h2>
      <div class="guide-options">
        <b>${earned.size} / ${total} earned · ${completion}%</b>
        <div class="progress" role="progressbar" aria-label="Trophies earned" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${earned.size}"><div class="fill" style="width:${completion}%"></div></div>
        <label><input type="checkbox" id="ootr-hide-earned" ${ootrHideEarned?'checked':''}> Hide earned trophies</label>
        <small>Custom trophies · Local progress</small>
      </div>
    </section>
    <details class="guidebox sh4-guide-contents" ${wide?'open':''}>
      <summary class="heading">Guide Contents</summary>
      <div class="guide-index">
        ${ootrGuideSections.map(([id,label]) => `<a href="#${id}">${label}</a>`).join('')}
        ${ootrTrophyOrder.map(i => ootrTrophyLink(i,earned)).join('')}
      </div>
    </details>
  </aside>`;
}

function bindOotrGuide(main) {
  const hide = $('ootr-hide-earned');

  function applyFilters() {
    main.querySelectorAll('[data-ootr-earned="true"]').forEach(item => {
      item.hidden = ootrHideEarned;
    });
    main.querySelectorAll('.guide-tagrow,.guide-cards').forEach(group => {
      group.hidden = !group.querySelector('[data-ootr-earned]:not([hidden])');
    });
  }

  function highlight() {
    main.querySelectorAll('.sh4-guide-contents a').forEach(link => {
      const active = link.hash === '#' + ootrActiveSection;
      link.classList.toggle('active',active);
      if (active) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
  }

  hide.onchange = () => {
    ootrHideEarned = hide.checked;
    applyFilters();
  };

  main.querySelectorAll('[data-ootr-check]').forEach(input => {
    input.onchange = () => {
      const saved = ootrChecklistState();
      const key = input.dataset.ootrCheck;
      if (input.checked) saved[key] = true;
      else delete saved[key];
      localStorage.setItem(ootrChecklistKey,JSON.stringify(saved));
    };
  });

  main.querySelectorAll('a[href^="#ootr-"]').forEach(link => {
    link.onclick = event => {
      const target = $(link.hash.slice(1));
      if (!target || target.hidden) return;
      event.preventDefault();
      ootrActiveSection = target.id;
      highlight();
      target.focus({preventScroll:true});
      target.scrollIntoView({block:'start'});
    };
  });
  applyFilters();
  highlight();
}

function renderOcarinaRemake(main) {
  const guide = page === 'ootr-guide';
  const game = ootRemake;
  const earned = ootrProgress();
  const total = game.trophies.length;
  const completion = Math.floor(earned.size / total * 100);
  const stats = [[1,'Game owners (local)'],['—','Recent players'],[Number(earned.has(0)),'Platinum achievers (local)'],[completion+'%','Your completion'],[earned.size,'Trophies earned (local)'],[Number(earned.has(0)),'100% completed (local)']];
  $('stats').innerHTML = stats.map(([value,label]) => `<div class="stat"><b>${value}</b><small>${label}</small></div>`).join('');
  const rows = ootrTrophyOrder.map(i => {
    const [tier,name,description,walkthrough] = game.trophies[i];
    const complete = earned.has(i);
    const header = `<div class="icon sh4-trophy-icon">${ootrTrophyBadge(i)}</div>
      <div class="entrytext">${guide?`<h3 lang="en">${name}</h3>`:`<b>${name}</b>`}<p lang="pt-BR">${description}</p></div>
      ${guide?'':'<div class="rarity">—<small>No rarity data</small></div>'}
      <button class="tierbutton" data-ootr-i="${i}" ${i===0?'disabled':''} aria-label="${i===0?'Automatic platinum':(complete?'Unmark ':'Mark ')+name}">
        ${cup(tier)}<small>${complete?'Earned':i===0?'Auto':'Mark'}</small>
      </button>`;
    if (!guide) return `<div id="ootr-trophy-${i}" class="trophy ${complete?'earned':''}" data-trophy-tier="${tier}">${header}</div>`;
    return `<article id="ootr-trophy-${i}" class="guide-detail sh4-guide-entry" tabindex="-1" data-ootr-earned="${complete}">
      <div class="trophy sh4-guide-trophy ${complete?'earned':''}">${header}</div>
      <p class="sh4-trophy-walkthrough" lang="pt-BR">${walkthrough}</p>
      ${ootrTrophyVideos[i]?guideVideo(ootrTrophyVideos[i]):''}
      ${ootrChecklist(i)}
    </article>`;
  }).join('');
  main.innerHTML = `<div class="gamebar">
    <div class="crumb">${guide?'<a href="#guide-catalog" data-page="guide-catalog">Guides</a>':'<a href="#games" data-page="games">Games</a>'} ❯ ${game.name}${guide?' ❯ Trophy Guide':''}</div>
    <div class="tabs"><button ${ootrTrophyRoute} class="${guide?'':'active'}">Trophies</button><button ${game.route} class="${guide?'active':''}">Trophy Guide</button></div>
  </div>
  <div class="gamegrid ${guide?'guide-layout sh4-guide-layout':''}">
    <div class="sh4-main">
      ${guide?ootrGuideContent(earned):gameGuideShortcut('ootr')}
      <section class="guidebox">
        <h2 class="heading">${guide?'Trophy Details':game.name+' · Trophies'}</h2>
        ${guide?'':`<div class="tools">
          <input id="ootr-search" type="search" aria-label="Search trophies" placeholder="Search trophies">
          <select id="ootr-filter" aria-label="Filter trophies">${[
            ['all','All trophies'],['earned','Earned'],['locked','Unearned'],['p','Platinum'],['g','Gold'],['s','Silver'],['b','Bronze'],
          ].map(([value,label])=>`<option value="${value}">${label}</option>`).join('')}</select>
        </div>`}
        <div id="${guide?'ootr-guide-list':'ootr-list'}">${rows}</div>
        ${guide?'':'<div id="ootr-trophy-empty" class="empty" role="status" hidden>No trophies found.</div>'}
      </section>
    </div>
    ${guide?ootrSidebar(game,earned,completion):gameSidebar('ootr',earned,game.trophies)}
  </div>`;
  if (guide) bindOotrGuide(main);
}

function toggleOotrTrophy(button) {
  const index = Number(button.dataset.ootrI);
  if (!Number.isInteger(index) || index < 1 || index >= ootRemake.trophies.length) return;
  const earned = ootrProgress();
  if (earned.has(index)) earned.delete(index);
  else earned.add(index);
  localStorage.setItem(ootRemake.storageKey, JSON.stringify([...earned].filter(i => i > 0)));
  const scroll = window.scrollY;
  render();
  const updated = $('main').querySelector(`[data-ootr-i="${index}"]`);
  if (updated?.closest('[hidden]')) $('ootr-hide-earned')?.focus({preventScroll:true});
  else updated?.focus({preventScroll:true});
  window.scrollTo(0,scroll);
}
