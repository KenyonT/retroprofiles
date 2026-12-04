// Stable numeric trophy IDs follow the order displayed in RetroProfiles.
const ootTrophyData = [
  ['p','Legend of Hyrule','Lenda de Hyrule','Earn every other trophy.','Obtenha todos os outros troféus.','triforce.webp','',
    'Marque os outros 44 troféus. O RetroProfiles libera a platina automaticamente quando a lista estiver completa.'],
  ['g','Hero of Time','Herói do Tempo','Defeat Ganon and watch the ending.','Derrote Ganon e assista ao final do jogo.','ganon.png','STORY',
    'Depois da fuga pela torre, Ganon derruba a Master Sword de Link. Acerte a cauda com a Biggoron’s Sword ou o Megaton Hammer até ele cair. Recupere a Master Sword, ataque a cauda novamente e use a espada no golpe final quando Zelda o imobilizar. Assista ao desfecho.'],
  ['g','Skulltula Hunter','Caçador de Skulltulas','Collect all 100 Gold Skulltula Tokens.','Colete os 100 Gold Skulltula Tokens.','gold-skulltula-token.png','COLLECTABLE',
    'Explore por região e idade. Nas áreas externas, volte à noite quando necessário. Derrote a aranha e recolha o token com o Boomerang, Hookshot ou Longshot quando estiver fora do alcance. O mapa mostra um ícone de Skulltula nas regiões e dungeons completas. Confirme 100 na Quest Status e use o vídeo para localizar as que faltam.'],
  ['g','Heart of a Hero','Coração de Herói','Collect all 36 Pieces of Heart and reach 20 hearts.','Colete os 36 Pedaços de Coração e chegue a 20 corações.','heart-container.png','COLLECTABLE',
    'Os 36 fragmentos formam nove corações. Some os três iniciais e recolha os oito Heart Containers deixados pelos chefes das dungeons para chegar a 20. Use o checklist de localidades e o vídeo abaixo.'],
  ['g','The Legendary Blade','A Lâmina Lendária','Finish the adult trading sequence to obtain Biggoron’s Sword.','Complete a sequência de trocas adulta e obtenha a Biggoron’s Sword.','biggoron-sword.png','SIDE QUEST',
    'Comece com o Pocket Egg em Kakariko. Acorde Talon com o Pocket Cucco, troque-o por Cojiro e siga a sequência indicada no checklist. Corra diretamente nas entregas com cronômetro, pois as músicas de teletransporte fazem os itens perecíveis estragarem. Mostre o Claim Check a Biggoron depois de três dias no jogo.'],
  ['s','Glass Quartet','Quarteto de Vidro','Obtain all four bottles.','Obtenha as quatro garrafas.','empty-bottle.png','COLLECTABLE',
    'Junte os sete Cuccos de Kakariko, ganhe o jogo dos Super Cuccos no Lon Lon Ranch e entregue a carta de Ruto a King Zora para liberar a terceira garrafa. Para a quarta, siga o vídeo dos Big Poes: como adulto, monte Epona, use duas flechas por Big Poe e recolha o espírito em uma garrafa vazia. Entregue os dez ao Poe Collector em Castle Town para chegar a 1.000 pontos.'],
  ['s','Ocarina Maestro','Maestro da Ocarina','Learn all 12 songs shown on the Quest Status screen.','Aprenda as 12 músicas da ocarina da tela Quest Status.','fairy-ocarina.png','COLLECTABLE',
    'Aprenda as seis músicas comuns e as seis de teletransporte. Para as opcionais, fale com Malon no rancho, visite a Royal Family’s Tomb e toque a ocarina diante do homem do moinho quando adulto. Use a Quest Status para conferir as doze músicas. A Canção do Espantalho é um troféu separado.'],
  ['s','Blessed by Fairies','Abençoado pelas Fadas','Claim the rewards from all six Great Fairies.','Receba os poderes de todas as Grandes Fadas.','great-fairy.png','COLLECTABLE',
    'Toque Zelda’s Lullaby no símbolo de cada fonte. A de Death Mountain Trail dá o primeiro medidor de magia; as de Hyrule Castle, Zora’s Fountain e Desert Colossus dão Din’s Fire, Farore’s Wind e Nayru’s Love. Use o Megaton Hammer em Death Mountain Crater para dobrar a magia e as Golden Gauntlets perto do castelo de Ganon para reduzir o dano recebido.'],
  ['s','Face of Truth','Olhar da Verdade','Sell all four Happy Mask Shop masks and obtain the Mask of Truth.','Venda as quatro máscaras da Happy Mask Shop e receba a Mask of Truth.','mask-of-truth.png','SIDE QUEST',
    'Como criança, abra o acesso à trilha de Death Mountain com a carta de Zelda. Venda a Keaton Mask ao guarda de Kakariko, a Skull Mask ao Skull Kid em Lost Woods, a Spooky Mask ao garoto do cemitério e a Bunny Hood ao Running Man em Hyrule Field após reunir as três pedras. Volte à loja para acertar cada venda e, no fim, pegar a Mask of Truth.'],
  ['s','The Six Sages','Os Seis Sábios','Awaken the six Sages and collect all six Medallions.','Desperte os seis Sábios e reúna todos os medalhões.','light-medallion.png','STORY',
    'Rauru entrega o Light Medallion na primeira passagem para a fase adulta. Complete Forest, Fire, Water, Shadow e Spirit Temple para receber os outros cinco. Confira os seis espaços preenchidos na Quest Status.'],
  ['s','Fully Equipped','Arsenal Completo','Obtain the Giant’s Wallet, the 50-arrow quiver and the 40-bomb bag.','Tenha a Giant’s Wallet, a aljava de 50 flechas e a bolsa de 40 bombas.','giant-wallet.png','COLLECTABLE',
    'Resgate a Giant’s Wallet na House of Skulltula com 30 tokens. Para a aljava, ganhe a galeria de tiro de Kakariko como adulto e o arco a cavalo de Gerudo. Para a bolsa, ganhe o prêmio do Bombchu Bowling e acerte o Goron que rola em Goron City com uma bomba no túnel correto, como criança. A ordem dos dois upgrades de cada capacidade é livre.'],
  ['s','Frozen Arrow','Flecha Congelante','Obtain the Ice Arrows from Gerudo Training Ground.','Conclua o Gerudo Training Ground e obtenha as Ice Arrows.','ice-arrow.png','SIDE QUEST',
    'Obtenha o Gerudo Membership Card. Pague a entrada do Gerudo Training Ground e leve itens das dungeons, incluindo Silver Gauntlets e Hover Boots. Resolva as salas para juntar Small Keys. No labirinto de grades, siga as portas da esquerda a partir da entrada para chegar ao baú das Ice Arrows.'],
  ['s','Mounted Marksman','Cavaleiro Arqueiro','Score 1,500 points at Gerudo Horseback Archery.','Faça 1.500 pontos no arco e flecha a cavalo em Gerudo’s Fortress.','horseback-archery.png','MINIGAME',
    'Leve Epona e o Fairy Bow à pista de Gerudo. Faça 1.000 pontos primeiro para receber o Pedaço de Coração e liberar a meta seguinte. Na nova tentativa, acerte os vasos nas laterais e mire no centro dos alvos de maior pontuação para alcançar 1.500.'],
  ['s','Bowling King','Rei do Boliche','Win the Bomb Bag and Piece of Heart at Bombchu Bowling.','Ganhe a Bomb Bag e o Pedaço de Coração do Bombchu Bowling.','bombchu.png','MINIGAME',
    'Como criança, volte ao Market depois de obter a Bomb Bag em Dodongo’s Cavern. O prêmio de cada rodada é anunciado antes de jogar. Vença uma rodada com o upgrade da bolsa e outra com o Pedaço de Coração. Observe os Cuccos antes de soltar cada Bombchu e ajuste o ponto de partida para os alvos que não estiverem no centro.'],
  ['s','Golden Scale','Escama Dourada','Weigh in a fish of at least 13 pounds as an adult to earn the Golden Scale.','Pesque um peixe de pelo menos 13 libras como adulto e ganhe a Golden Scale.','golden-scale.png','MINIGAME',
    'Pague a entrada do Fishing Pond como adulto. Procure os peixes grandes perto do tronco no centro, arremesse à frente do peixe e recolha devagar até morder. Apresente ao atendente um peixe de pelo menos 13 libras. Use a isca normal para a tentativa do prêmio.'],
  ['s','Legend of the Lake','A Lenda do Lago','Catch the Hylian Loach at the Fishing Pond.','Pesque o Hylian Loach no Fishing Pond.','hylian-loach.jpg','MINIGAME',
    'Faça como adulto depois de ganhar a Golden Scale. Procure a Sinking Lure nas áreas rasas, perto das pedras e dos troncos. Se o peixe raro não aparecer, saia e entre no lago até avistá-lo no fundo. Lance a isca à frente dele e espere subir ou parar antes de recolher. O troféu é pela captura, independentemente do prêmio.'],
  ['s','Escape from the Ranch','Liberdade no Rancho','Beat Ingo and escape Lon Lon Ranch with Epona.','Vença Ingo e fuja do Lon Lon Ranch com a Epona.','epona.png','SIDE QUEST',
    'Aprenda Epona’s Song com Malon quando criança. Como adulto, alugue um cavalo, toque a música para chamar Epona e fale com Ingo montado. Vença as duas corridas, deixando cenouras para manter o ritmo. Quando Ingo fechar o portão, acelere e salte uma das cercas do rancho.'],
  ['b','Forest Sword','Espada da Floresta','Obtain the Kokiri Sword.','Obtenha a Kokiri Sword.','kokiri-sword.png','STORY',
    'Na área de treino em Kokiri Forest, rasteje pela abertura e espere a pedra passar antes de avançar pelo labirinto. Abra o baú da espada. Para entrar na Great Deku Tree, reúna também 40 rupees para comprar o Deku Shield.'],
  ['b','Curse Lifted','Fim da Maldição','Defeat Queen Gohma and receive Kokiri’s Emerald.','Derrote Queen Gohma e receba a Kokiri’s Emerald.','gohma.png','STORY',
    'Na Great Deku Tree, encontre a Fairy Slingshot. Mire no olho de Gohma quando estiver vermelho, atordoe-a e ataque com a espada. Recolha o Heart Container e passe pela luz para receber a pedra.'],
  ['b','Hungry Goron','Fome de Goron','Defeat King Dodongo and receive Goron’s Ruby.','Derrote King Dodongo e receba a Goron’s Ruby.','king-dodongo.png','STORY',
    'Toque Saria’s Song para Darunia, use a Goron’s Bracelet para abrir Dodongo’s Cavern e pegue a Bomb Bag. Lance uma bomba na boca do chefe quando ele inspirar, ataque o corpo atordoado e desvie da rolagem. Recolha o coração e receba a pedra de Darunia.'],
  ['b','Inside the Belly','Dentro da Barriga','Defeat Barinade and receive Zora’s Sapphire.','Derrote Barinade e receba a Zora’s Sapphire.','barinade.png','STORY',
    'Entregue a carta de Ruto a King Zora e ofereça um peixe a Jabu-Jabu. Encontre o Boomerang, corte as ligações de Barinade, elimine as águas-vivas e atordoe o núcleo para acertá-lo. Recolha o coração antes de sair e receba a pedra de Ruto.'],
  ['b','Royal Promise','Promessa Real','Retrieve the Ocarina of Time from the Castle Town moat.','Recupere a Ocarina of Time no fosso de Hyrule Castle Town.','ocarina-of-time.png','STORY',
    'Com as três pedras espirituais, volte à ponte de Castle Town. Após Zelda jogar a ocarina no fosso, mergulhe para recolhê-la. A lembrança de Zelda ensina a Song of Time.'],
  ['b','Seven Years Later','Sete Anos Depois','Draw the Master Sword from the Pedestal of Time.','Retire a Master Sword do Pedestal do Tempo.','master-sword.png','STORY',
    'Vá ao Temple of Time com as três pedras e a Ocarina of Time. Toque a Song of Time no altar para abrir a Door of Time. Puxe a Master Sword do pedestal para avançar sete anos.'],
  ['b','Silent Forest','Floresta Silenciosa','Defeat Phantom Ganon in the Forest Temple.','Derrote Phantom Ganon no Forest Temple.','phantom-ganon.png','STORY',
    'Use o Hookshot para alcançar o Forest Temple e pegue o Fairy Bow na dungeon. No chefe, dispare contra a aparição verdadeira quando ela sair do quadro. Quando o fantasma descer do cavalo, rebata as esferas de energia com a espada e ataque-o ao cair.'],
  ['b','Mountain Fire','Fogo da Montanha','Defeat Volvagia in the Fire Temple.','Derrote Volvagia no Fire Temple.','volvagia.png','STORY',
    'Pegue a Goron Tunic, entre no Fire Temple, liberte os Gorons e abra o baú do Megaton Hammer. Quando Volvagia levantar a cabeça do buraco, acerte-a com o martelo e ataque enquanto estiver atordoada. Desvie das pedras na fase aérea.'],
  ['b','Deep Waters','Águas Profundas','Defeat Morpha in the Water Temple.','Derrote Morpha no Water Temple.','morpha.png','STORY',
    'Use a Zora Tunic e as Iron Boots. Anote quais salas dependem de cada nível da água e pegue o Longshot depois de Dark Link. Na arena, fique na borda segura, puxe o núcleo para fora do tentáculo com o Longshot e ataque antes que volte à água.'],
  ['b','Dark Reflection','Reflexo Sombrio','Defeat Dark Link in the Water Temple.','Derrote Dark Link no Water Temple.','dark-link.png','STORY',
    'Atravesse a sala de reflexos depois da área do redemoinho. Use o Megaton Hammer ou Din’s Fire para evitar o confronto direto de espadas. Saia pela porta seguinte e abra o baú do Longshot, necessário mais adiante.'],
  ['b','Hands in the Dark','Mãos na Escuridão','Defeat Bongo Bongo in the Shadow Temple.','Derrote Bongo Bongo no Shadow Temple.','bongo-bongo.png','STORY',
    'Use a Lens of Truth nas plataformas falsas e pegue as Hover Boots. Na arena, acerte as duas mãos com flechas. Ligue a Lens para revelar o olho, atordoe-o com outra flecha e ataque com a espada.'],
  ['b','Twin Witches','Bruxas Gêmeas','Defeat Twinrova in the Spirit Temple.','Derrote Twinrova no Spirit Temple.','twinrova.png','STORY',
    'Faça a parte infantil para pegar as Silver Gauntlets. Volte adulto e obtenha o Mirror Shield. Reflita gelo em Koume e fogo em Kotake, usando o elemento oposto ao de cada irmã. Depois da fusão, acumule três ataques do mesmo elemento no escudo, devolva a energia e ataque.'],
  ['b','King of Evil','O Rei do Mal','Defeat Ganondorf at the top of Ganon’s Castle.','Derrote Ganondorf no topo do castelo.','ganondorf.png','STORY',
    'Rompa as barreiras de Ganon’s Castle e suba a torre. Rebata as esferas de Ganondorf até atordoá-lo, use uma Light Arrow e aproveite a abertura para atacá-lo com a espada. Marque esse troféu antes da fuga. A forma bestial é o objetivo de Herói do Tempo.'],
  ['b','Eye of Truth','Olho da Verdade','Obtain the Lens of Truth in the Bottom of the Well.','Obtenha a Lens of Truth no Bottom of the Well.','lens-of-truth.png','STORY',
    'Aprenda a Song of Storms no moinho como adulto. Volte criança, toque-a para esvaziar o poço e desça. Na sala do Dead Hand, deixe uma mão agarrar Link para atrair o inimigo, solte-se e acerte a cabeça quando ela baixar. Abra o baú da Lens.'],
  ['b','Ice and Iron','Gelo e Ferro','Obtain the Iron Boots in the Ice Cavern.','Obtenha as Iron Boots na Ice Cavern.','iron-boots.png','STORY',
    'Atravesse a Ice Cavern levando Blue Fire em uma garrafa para derreter o gelo vermelho. Depois da sala do bloco deslizante, derrote o White Wolfos e abra o baú. Saia com as botas e aprenda Serenade of Water com Sheik.'],
  ['b','Honorary Member','Membro Honorário','Free all four carpenters to earn the Gerudo Membership Card.','Liberte os quatro carpinteiros e receba o Gerudo Membership Card.','gerudo-card.png','STORY',
    'Cruze Gerudo Valley como adulto usando Epona ou o Longshot. Na fortaleza, encontre as quatro celas; fale com cada prisioneiro, derrote a guarda e use a chave que ela deixa. Depois da quarta libertação, aceite o cartão.'],
  ['b','Ghost Race','Corrida Fantasma','Follow Dampé through his race to earn the Hookshot.','Alcance Dampé na corrida e obtenha o Hookshot.','hookshot.png','STORY',
    'Como adulto, puxe a lápide de Dampé no cemitério de Kakariko. Siga o fantasma, evitando as chamas que ele larga pelo chão, e abra o baú no final. A primeira corrida dá o Hookshot; volte para tentar o tempo de Corredor Veloz.'],
  ['b','Light against Darkness','Luz Contra as Trevas','Receive the Light Arrows from Zelda.','Receba as Light Arrows.','light-arrow.png','STORY',
    'Com os seis medalhões, volte ao Temple of Time como adulto. Encontre Sheik e assista à revelação de Zelda. Ela entrega as Light Arrows antes do caminho para Ganon’s Castle.'],
  ['b','Quick Runner','Corredor Veloz','Finish Dampé’s repeat race in under one minute.','Vença a corrida de Dampé em menos de 1 minuto.','dampe.png','MINIGAME',
    'Depois de pegar o Hookshot, entre novamente na tumba. Corra junto das curvas internas, memorize as portas por onde Dampé passa e use o Hookshot nos alvos úteis sem parar à toa. Termine abaixo de 1:00 e recolha o Pedaço de Coração.'],
  ['b','Eagle Eye','Olho de Águia','Hit every target in the Market Shooting Gallery as a child.','Acerte todos os alvos na galeria de tiro de Hyrule Market, ainda criança.','fairy-slingshot.png','MINIGAME',
    'Entre na galeria do Market durante o dia como criança. Use a Fairy Slingshot e acerte as dez rupees, memorizando os padrões. A recompensa é um upgrade da bolsa de sementes; a galeria adulta para a aljava fica em Kakariko.'],
  ['b','Lucky Streak','Sorte Grande','Win the Treasure Chest Game.','Vença o Treasure Chest Game.','treasure-key.png','MINIGAME',
    'Entre à noite em Castle Town como criança. Se quiser evitar adivinhação, volte depois do Bottom of the Well com a Lens of Truth. Em cada sala, olhe os dois baús, abra o que contém a chave e continue até o Pedaço de Coração final.'],
  ['b','Young Angler','Pesca Mirim','Weigh in a fish of at least 10 pounds as a child.','Pesque um peixe de pelo menos 10 libras como criança.','fishing-rod.png','MINIGAME',
    'No Fishing Pond, procure um dos peixes grandes perto do tronco do lago. Lance a isca à frente, recolha com calma e leve ao atendente um peixe de pelo menos 10 libras para receber o Pedaço de Coração.'],
  ['b','Diver','Mergulhador','Win the Zora’s Domain diving game to earn the Silver Scale.','Vença o desafio de mergulho de Zora’s Domain e ganhe a Silver Scale.','silver-scale.png','MINIGAME',
    'Como criança, fale com o Zora no alto da cachoeira. Salte quando ele iniciar o jogo e recolha as rupees no fundo dentro do tempo. Volte a falar com ele para receber a Silver Scale, que permite alcançar a passagem submersa para Lake Hylia.'],
  ['b','Frog Chorus','Coral das Rãs','Earn both Pieces of Heart from the frogs in Zora’s River.','Toque para as rãs de Zora’s River até ganhar os dois Pedaços de Coração.','frog-chorus.jpg','SIDE QUEST',
    'Como criança, toque Song of Storms para ganhar o primeiro fragmento. Toque também as outras cinco músicas comuns para fazer todas as rãs crescerem. Depois complete a sequência do jogo de pegar borboletas para o segundo fragmento.'],
  ['b','Runaway Cuccos','Galinhas Fugitivas','Return all seven Cuccos to Anju in Kakariko.','Devolva os sete Cuccos à Anju em Kakariko.','cucco.png','SIDE QUEST',
    'Como criança, leve os Cuccos ao cercado de Kakariko. Confira a caixa na vila e os pontos altos. Use um Cucco para planar da área elevada até o cercado atrás do Potion Shop. Depois de reunir os sete no mesmo passeio pela vila, fale com Anju para receber uma garrafa.'],
  ['b','Lost Dog','Cão Perdido','Return Richard to his owner in Hyrule Market.','Leve Richard, o cachorro perdido, de volta à dona em Hyrule Market.','richard.png','SIDE QUEST',
    'À noite, como criança, atraia o cachorro branco perto da barraca azul de Castle Town. Leve-o até a dona na casa do beco. Se outro cão estiver seguindo Link, entre e saia de um prédio para tentar de novo. O prêmio é um Pedaço de Coração.'],
  ['b','Scarecrow’s Song','Canção do Espantalho','Teach Bonooru a tune as a child and replay it as an adult.','Toque uma melodia para Bonooru quando criança e repita quando adulto.','scarecrow.png','SIDE QUEST',
    'Na margem de Lake Hylia, toque oito notas para Bonooru enquanto criança e anote a sequência. Volte adulto e repita as mesmas notas para ele. A música invoca Pierre nos pontos em que Navi sinalizar, criando um alvo para Hookshot ou Longshot.'],
  ['b','Full Wardrobe','Guarda-roupa Completo','Collect all three tunics and all three pairs of boots.','Tenha todas as túnicas e botas.','goron-tunic.png','COLLECTABLE',
    'A Kokiri Tunic e as Kokiri Boots são iniciais. Obtenha a Goron Tunic com o jovem Goron em Goron City e a Zora Tunic descongelando King Zora com Blue Fire. As Iron Boots ficam na Ice Cavern, e as Hover Boots no Shadow Temple.'],
].map(([tier,title,portugueseTitle,englishDescription,description,art,tag,tip])=>({
  tier,title,portugueseTitle,englishDescription,description,art,tag,tip,
}));

const ootTrophyListText = {
  en: ootTrophyData.map(t=>t.englishDescription),
  pt: ootTrophyData.map(t=>t.portugueseTitle),
  secrets: [1,26,29],
};

const ootRoadmap = [
  ['Stage 1: The Three Spiritual Stones','Comece como criança. Abra a rota de Death Mountain, obtenha as três pedras e recupere a Ocarina of Time. Aproveite a noite no Market e as visitas a Lake Hylia para adiantar os objetivos infantis. Ensine uma melodia a Bonooru antes de avançar o tempo.',[17,18,42,38,36,41,19,13,39,20,8,21,22]],
  ['Stage 2: Forest, Fire & Water','Já adulto, obtenha Epona e o Hookshot. Pegue o Fairy Bow no Forest Temple, o Megaton Hammer no Fire Temple e o Longshot no Water Temple. As Iron Boots da Ice Cavern abrem a rota de Morpha. Volte à tumba de Dampé para o desafio de tempo.',[16,33,35,23,24,31,26,25]],
  ['Stage 3: Shadow, Spirit & Gerudo','Volte criança para obter a Lens of Truth antes do Shadow Temple. Liberte os carpinteiros, atravesse o deserto e complete o Spirit Temple nas duas idades para conseguir as Silver Gauntlets e o Mirror Shield. Reserve uma visita ao Gerudo Training Ground e duas pontuações no arco a cavalo. Receba as Light Arrows ao reunir os medalhões.',[30,27,32,12,11,28,9,34]],
  ['Stage 4: Collectibles & Side Quests','Use a troca de idade para fechar os corações, Skulltulas, músicas e recompensas das fadas. Complete a troca de Biggoron, zere a lista dos dez Big Poes para a última garrafa e trate o Hylian Loach como uma pescaria separada da Golden Scale. Salve antes da reta final para poder voltar aos objetivos opcionais.',[37,40,43,14,15,5,7,10,6,44,4,3,2]],
  ['Stage 5: Ganondorf & Ganon','Use as Light Arrows no castelo, derrote Ganondorf no topo da torre e fuja com Zelda. Depois recupere a Master Sword e acerte o golpe final em Ganon. Confira os objetivos que faltam antes de marcar a platina.',[29,1,0]],
];

const ootGuideTags = [
  ['STORY','STORY'],['COLLECTABLE','COLLECTABLE'],['SIDE QUEST','SIDE QUEST'],['MINIGAME','MINIGAME'],
].map(([label,tag])=>[label,ootTrophyData.flatMap((t,i)=>t.tag===tag?[i]:[])]);

const ootGuideChecklists = {
  2:['Kokiri Forest / Lost Woods / Sacred Forest Meadow','Hyrule Field / Market / Castle','Kakariko / Graveyard','Death Mountain / Goron City','Zora’s River / Domain / Fountain','Lake Hylia / Lon Lon Ranch','Gerudo Valley / Fortress / Desert','Todas as dungeons'],
  4:['Pocket Egg / Pocket Cucco','Cojiro','Odd Mushroom / Odd Potion','Poacher’s Saw','Broken Goron’s Sword','Prescription / Eyeball Frog','Eye Drops','Claim Check / Biggoron’s Sword'],
  5:['Cuccos de Kakariko','Super Cuccos','Carta de Ruto','10 Big Poes entregues ao Poe Collector'],
  6:['Zelda’s Lullaby','Epona’s Song','Saria’s Song','Sun’s Song','Song of Time','Song of Storms','Minuet of Forest','Bolero of Fire','Serenade of Water','Requiem of Spirit','Nocturne of Shadow','Prelude of Light'],
  7:['Death Mountain Trail','Hyrule Castle','Zora’s Fountain','Death Mountain Crater','Desert Colossus','Ganon’s Castle'],
  8:['Keaton Mask — guarda de Kakariko','Skull Mask — Skull Kid de Lost Woods','Spooky Mask — garoto no cemitério','Bunny Hood — Running Man em Hyrule Field','Pague as vendas e pegue a Mask of Truth'],
  9:['Light Medallion','Forest Medallion','Fire Medallion','Water Medallion','Shadow Medallion','Spirit Medallion'],
  10:['Bombas: 40','Flechas: 50','Carteira: 500'],
  12:['1.000 pontos e Pedaço de Coração','1.500 pontos e upgrade da aljava'],
  13:['Pedaço de Coração','Upgrade da Bomb Bag'],
  40:['Fragmento da Song of Storms','Fragmento do jogo das borboletas'],
  44:['Kokiri Tunic','Goron Tunic','Zora Tunic','Kokiri Boots','Iron Boots','Hover Boots'],
};

const ootGuideVideos = {
  2:{id:'bHJIBUenUdc',title:'Todas as 100 Gold Skulltulas · N64',credit:'Lilly Hyrule'},
  5:{id:'EOgOc5M-Yic',title:'Rota dos dez Big Poes em Hyrule Field',credit:'IGN',start:97},
  15:{id:'m8xgv95cTbM',title:'Como pescar o Hylian Loach no N64',credit:'Official JoeyC'},
};
const ootBigPoeChapters=[97,131,150,170,188,208,225,249,267,286];

const ootProfileKey = 'retroprofiles-oot-v2';
const ootLegacyKey = 'retroprofiles-v1';

function trophyDateKey(game, index) {
  const ids = game === 'dbz' ? dbzTrophyIds : game === 'pfr' ? pfrTrophyIds : null;
  const id = ids?.[index] ?? index;
  return `${game==='oot'?'oot-45':game==='sh4'?'sh4-40':game==='alttp'?'alttp-38':game}:${id}`;
}

function loadOotProfile() {
  const defaults = {name:'ZekkaV',done:[],guideChecks:{}};
  let previous;
  try {
    const current = localStorage.getItem(ootProfileKey);
    if (current) return {...defaults,...JSON.parse(current)};
    const legacy = localStorage.getItem(ootLegacyKey);
    if (!legacy) return defaults;
    previous = JSON.parse(legacy);
  } catch {
    return defaults;
  }
  if (!previous || typeof previous!=='object') return defaults;

  const oldDone = new Set(Array.isArray(previous.done)?previous.done:[]);
  const oldChecks = previous.guideChecks||{};
  const current = {...defaults,...previous,done:[],guideChecks:{}};
  // Carry across completed objectives only when the old trophy covered them.
  const equivalent = {
    1:[11],2:[15],3:[14],4:[13],5:[17],6:[16],7:[19],
    9:[5,6,7,8,9,10],10:[23],11:[21],14:[22],16:[12],
    17:[1],18:[2],19:[3],20:[4],21:[5],22:[5],23:[6],24:[7],25:[8],
    27:[9],28:[10],29:[11],30:[20],31:[24],32:[25],34:[21],38:[22],
  };
  const logKey = 'rp-unlock-times-v1';
  let oldTimes = {};
  try { oldTimes = JSON.parse(localStorage.getItem(logKey)||'{}')||{}; } catch {}
  const dates = {...oldTimes};
  for (const [id,oldIds] of Object.entries(equivalent)) {
    if (!oldIds.every(oldId=>oldDone.has(oldId))) continue;
    current.done.push(Number(id));
    const times = oldIds.map(oldId=>oldTimes['oot:'+oldId]);
    const key = trophyDateKey('oot',id);
    if (!dates[key]&&times.every(time=>typeof time==='number'&&Number.isFinite(time)&&time>0)) {
      dates[key]=Math.max(...times);
    }
  }

  const checklistIds = {13:4,15:2,16:6,17:5,19:7};
  for (const [key,checked] of Object.entries(oldChecks)) {
    if (/^14-[bp][0-9]+$/.test(key)) {
      current.guideChecks[key]=checked;
      continue;
    }
    const [oldId,item] = key.split('-');
    if (Object.hasOwn(checklistIds,oldId)) current.guideChecks[checklistIds[oldId]+'-'+item]=checked;
  }
  for (const [target,original] of [[0,0],[1,1],[2,5]]) {
    if (oldChecks['23-'+original]) current.guideChecks['10-'+target]=true;
  }
  if (oldDone.has(17)||oldChecks['17-3']) {
    current.guideChecks['5-3']=true;
    for (let i=0;i<ootBigPoeChapters.length;i++) current.guideChecks['5-poe'+i]=true;
  }
  for (const [target,original] of [[1,0],[2,1],[4,2]]) {
    if (oldDone.has(18)||oldChecks['18-'+original]) current.guideChecks['7-'+target]=true;
  }

  try {
    localStorage.setItem(logKey,JSON.stringify(dates));
    localStorage.setItem(ootProfileKey,JSON.stringify(current));
  } catch {}
  return current;
}
