# Jogos do RetroProfiles

Notas dos guias e créditos das artes de cada jogo. Ao adicionar um jogo, inclua aqui uma seção com o que o guia cobre, as chaves de progresso no `localStorage` e a origem das imagens.

## Séries do catálogo

O bloco **Game Series** usa os jogos já registrados no catálogo. Zelda, Pokémon e Dragon Ball são reconhecidos pelo nome. Títulos com o mesmo prefixo antes de `:` também formam uma série. Para nomes que fogem desses padrões, informe `series: 'Nome da série'` no objeto do jogo. O cartão aparece quando há dois jogos da série e atualiza as capas e a contagem a partir do catálogo.

Cada estágio agrupa as versões de um mesmo jogo com título igual. Para um remake, port ou edição com título diferente, informe `seriesStage` com o título do jogo original. As versões mantêm linhas e progresso próprios. O recolhimento automático considera o estágio concluído quando todas as versões nele chegam a 100%.

## Tags compartilhadas dos guias

| Cor | Tags |
| --- | --- |
| Âmbar | `STORY`, `SIDE QUEST`, `UNMISSABLE`, `MISSABLE`, `BUGGY`, `ENDINGS` |
| Vermelho | `COLLECTABLE`, `GRIND`, `DIFFICULTY SPECIFIC`, `TIME LIMITED`, `RNG`, `SECRET` |
| Azul | `CO-OP OR SOLO`, `ONLINE CO-OP`, `OFFLINE CO-OP`, `MULTIPLAYER ONLY` |
| Roxo | `NO ROADMAP`, `NEW IN REMAKE`, `MINIGAME`, `UNLOCKABLE` |

Use `STORY` para conclusões de capítulos e marcos narrativos. Reserve `UNMISSABLE` para ações ou itens obrigatórios no caminho e use uma única dessas duas tags por troféu.

Use `RNG` quando a sorte for necessária para cumprir o objetivo, como um drop aleatório. Atribua a tag apenas aos troféus em que a condição se aplica.

## Notas de cada guia

### Ocarina of Time (45 troféus)

Define os troféus bilíngues, as cinco etapas do roadmap, os checklists e a migração dos registros da lista antiga. Ao abrir a versão nova, o RetroProfiles copia os objetivos equivalentes e preserva as datas antigas quando elas existem. A lista antiga fica no armazenamento local anterior.

Referências para atividades da versão original de N64: [minigames](https://zelda.mtwildwood.net/ocarina-of-time-n64/minigames/), [melhorias](https://www.zeldadungeon.net/wiki/Ocarina_of_Time_Upgrades), [Máscara da Verdade](https://www.zeldadungeon.net/wiki/Ocarina_of_Time_Masks), [Hylian Loach](https://www.zeldadungeon.net/wiki/Hylian_Loach) e [Canção do Espantalho](https://www.zeldadungeon.net/wiki/Ocarina_of_Time_Scarecrow_Song).

### Ocarina of Time Remake (33 troféus)

Lista própria do remake oficial de Nintendo Switch 2. O guia cobre uma campanha, cinco garrafas, 13 melodias com a Canção do Espantalho, seis fadas com oferendas, dois enigmas de Fairy’s Thoughts, 100 Gold Skulltulas e 36 Pedaços de Coração. O museu inclui a primeira revanche e as três provas das corujas. O set revisado usa `retroprofiles-ootr-v2` e os checklists usam `retroprofiles-ootr-guide-v2`.

Referências de rota: [Nintendo](https://www.nintendo.com/pt-br/store/products/the-legend-of-zelda-ocarina-of-time-switch-2/), [RPG Site](https://www.rpgsite.net/guide/21671-the-legend-zelda-ocarina-time-remake-minimalist-100-walkthrough-all-items-gold-skulltula-tokens-heart-pieces), [Hyrule Atlas](https://hyruleatlas.com/ocarina-of-time-switch-2/heart-pieces/), [Nintendo Life](https://www.nintendolife.com/guides/zelda-ocarina-of-time-hall-of-fallen-foes-heroes-location-switch-2) e [índice de Skulltulas com os tempos de JSkeleton’s Nintendo World](https://ocarinaoftime.mgn.gg/gold-skulltulas-in-the-remake).

### A Link to the Past (38 troféus)

Define os troféus bilíngues, as quatro etapas do roadmap, os checklists e os vídeos do SNES. Na primeira abertura, o RetroProfiles migra os 26 troféus da lista antiga (`retroprofiles-alttp-v1`) para os IDs novos, copia as datas de conquista para o espaço `alttp-38` e leva junto as marcações dos checklists.

Os doze troféus novos cobrem Ice Rod, Magic Cape, Cane of Byrna, Magical Boomerang, Bug-Catching Net, Zora’s Flippers, a Tempered Sword, o inventário completo e os quatro minigames da Village of Outcasts e de Kakariko.

### Donkey Kong Country (25 troféus)

Lista própria para o SNES em quatro etapas. A rota cobre os sete chefes, as 67 salas bônus da contagem de 101%, as letras KONG em Kongo Jungle, os amigos animais, os quatro minigames de fichas e a luta final sem dano. Cada entrada da lista de salas tem um link com o tempo correspondente no [vídeo de Dark Lord Chaos](https://www.youtube.com/watch?v=EXLsfqxVIh0). A contagem segue o [FAQ de CStassen](https://gamefaqs.gamespot.com/snes/588282-donkey-kong-country/faqs/5450) e distingue as duas passagens extras registradas no [Speed Demos Archive](https://speeddemosarchive.com/DonkeyKongCountry.html). Progresso em `retroprofiles-dkc-v2` e checklists em `retroprofiles-dkc-guide-v2`.

### Silent Hill (29 troféus)

Roadmap em cinco etapas (uma por final) para o jogo original de PlayStation (Team Silent, Konami, 1999). Os troféus cobrem a história e os chefes (Split Head, Twinfeeler, Floatstinger, Cybil e Incubator/Incubus), os cinco finais (Bad, Bad+, Good, Good+ e UFO), as missões perdíveis de Cybil e do Kaufmann, as armas comuns, as armas secretas (Katana, motosserra, Rock Drill e Hyper Blaster), o Next Fear e a dificuldade Hard. As condições de desbloqueio das armas secretas seguem guias da época e estão indicadas como tal no guia. Progresso em `retroprofiles-sh1-v1`, checklists em `retroprofiles-sh1-guide-v1`.

### Silent Hill 4: The Room (40 troféus)

Guia para o PS2 com os quatro finais, duas campanhas de 10 estrelas e uma revisita parcial em All Weapons Mode. Inclui vídeos por capítulo e checklists dos 52 memorandos, das cinco espadas, das assombrações e das 16 leituras de Walter. A revisão mantém os IDs de troféus, as datas e as chaves dos checklists.

### Ghost Rider (30 troféus)

Roadmap em quatro etapas para Ghost Rider de PlayStation 2 (Climax, 2K Games, 2007), com estratégia individual para chefes, compras na primeira campanha e rota para Extreme e os personagens desbloqueáveis. As 30 fases têm links para o minuto correspondente no longplay de [Riptide Longplays](https://www.youtube.com/watch?v=5KQhDJmTvSk). As instruções usam o [manual do PS2](https://www.videogamemanual.com/PS2/Ghost%20Rider%20%28USA%29.pdf) e o [guia de Violet_Shadow](https://gamefaqs.gamespot.com/ps2/929131-ghost-rider/faqs/47403). A lista preserva os 30 IDs de troféus em `retroprofiles-gr-v1` e mantém os checklists em `retroprofiles-gr-guide-v1`.

### Dragon Ball Z: Sagas (23 troféus)

Roadmap em quatro etapas para o jogo de PlayStation 2 (Avalanche Software, Atari, 2005). O guia cobre as 19 fases com objetivos e vídeos, além de checklists para as Esferas do Dragão e os personagens do Pendulum. O cooperativo é local. Full Power inclui as melhorias de combate e as capacidades máximas de vida e ki. Progresso em `retroprofiles-dbz-v1`, checklists em `retroprofiles-dbz-guide-v1`. A revisão conserva os IDs de progresso e datas dos troféus que continuam na lista.

### Pokémon Red (24 troféus)

Versão internacional de Game Boy (Game Freak, Nintendo, 1998). O set cobre as oito insígnias, o Team Rocket, os cinco HMs, os três pássaros lendários, a Liga e Mewtwo em uma campanha solo. Usa a capa norte-americana do [Libretro Thumbnails](https://github.com/libretro-thumbnails/Nintendo_-_Game_Boy/tree/master/Named_Boxarts) e compartilha as miniaturas de espécies e itens de Kanto com FireRed. Progresso em `retroprofiles-pred-v1` e checklist em `retroprofiles-pred-guide-v1`.

### Pokémon FireRed (36 troféus base + 1 extra)

Roadmap em cinco etapas para Game Boy Advance (Game Freak, Nintendo, 2004). A lista inclui a campanha de Kanto, as Sevii Islands, Tanoby Key, a revanche da Liga, o lendário errante e o diploma de 150 espécies, que exige trocas. Os troféus de 200 espécies e nível 100 foram substituídos. Progresso em `retroprofiles-pfr-v1` e checklists em `retroprofiles-pfr-guide-v1`. Os objetivos mantidos conservam os IDs e as datas. O pacote extra National Pokédex exige o diploma de 380 espécies e conta para 100%, enquanto a platina exige os outros 35 troféus do jogo base.

### Dragon Ball Z: Buu’s Fury (24 troféus)

Lista própria para o GBA com os principais marcos da campanha, as sete Esferas do Dragão, as 40 peças de exposição, os quatro portões de coleta, a aeronave de pós-jogo e Gogeta. O guia tem quatro etapas, checklists com a localização de cada peça e vídeos para os 12 capítulos. Referências de rota e colecionáveis: [T_Hayes](https://gamefaqs.gamespot.com/gba/920530-dragon-ball-z-buus-fury/faqs/32494), [lippy2k](https://www.supercheats.com/gameboyadvance/walkthroughs/dragonballzbuusfury-walkthrough01.txt) e [Project Longplay](https://www.youtube.com/watch?v=DiMrC7asjV0). A lista revisada usa `retroprofiles-dbf-v2`; os checklists usam `retroprofiles-dbf-guide-v2`.

**Dragon Ball Z: Budokai (PS2).** A lista parte do set base do RetroAchievements criado por Delmaru ([jogo 20444](https://retroachievements.org/game/20444)), em versão enxuta: os 29 episódios, os três torneios e as coleções de cápsulas ficam como no RA; os 23 Breakthroughs viraram dois troféus (o primeiro desejo e todos) e os três da Legend of Hercule, que saem juntos, viraram um só. São 38 troféus com a platina. Os textos do guia se apoiam na [Wikipedia](https://en.wikipedia.org/wiki/Dragon_Ball_Z:_Budokai_(video_game)), em [AbsolutCheats](https://m.absolutcheats.com/) e em [Cheat Advice](https://cheatadvice.wordpress.com/); valores em zeni e recompensas de episódios vêm de guias de jogadores e podem variar.

**Pokémon Legends: Arceus (Switch).** O jogo não tem set no RetroAchievements, então a lista de 33 troféus é própria do RetroProfiles: história, Nobres, lendários do pós-jogo, Pokédex, ranks do Survey Corps e colecionáveis (107 wisps, 28 Unown). Darkrai e Shaymin ficaram de fora porque exigem save de outros jogos. Missões, pedidos, locais e requisitos foram conferidos no [Serebii](https://www.serebii.net/legendsarceus/legendary.shtml), no [PokémonDB](https://www.pokemondb.net/legends-arceus/missions-requests) e no [Game8](https://game8.co/games/Pokemon-Legends-Arceus); onde as fontes divergem (por exemplo, quais míticos contam para o Shiny Charm), o guia avisa.

## Créditos das artes

**Ocarina of Time.** Os chefes e os itens usam os modelos e ícones do Nintendo 64 da galeria de [chefes](https://www.zeldadungeon.net/wiki/Gallery:Ocarina_of_Time_Bosses) e de [itens](https://www.zeldadungeon.net/wiki/Gallery:Ocarina_of_Time_Items) da Zelda Dungeon Wiki. A arte de [Link e Epona](https://www.zeldadungeon.net/wiki/Epona) e o modelo da [Great Fairy](https://www.zeldadungeon.net/wiki/Great_Fairy) vêm da mesma wiki. A Triforce da platina é a imagem que já estava no RetroProfiles. A capa `assets/covers/ocarina-of-time-cover.webp` foi fornecida para o RetroProfiles e é um recorte quadrado em volta do logo. The Legend of Zelda é da Nintendo.

**Ocarina of Time Remake.** Os 51 ícones em `assets/ootr-trophy-art` usam renders, ícones de inventário e capturas do remake de Switch 2. As imagens são da Nintendo, catalogadas na [Zelda Wiki](https://zeldawiki.wiki/wiki/Gallery:Ocarina_of_Time_(Nintendo_Switch_2)), com capturas adicionais de [Nintendo Life](https://www.nintendolife.com/guides/zelda-ocarina-of-time-hylian-loach-switch-2), [Nintendo Everything](https://nintendoeverything.com/zelda-ocarina-of-time-trial-hero-time-master-medal-guide/), [Z64Central](https://z64central.com/walkthrough/lake-hylia/) e [VGC](https://www.videogameschronicle.com/guide/zelda-oot-remake-find-richard-the-dog-in-castle-town-market-at-night/). A capa `assets/covers/ocarina-of-time-remake-cover.webp` foi fornecida para o RetroProfiles.

**A Link to the Past.** Os sprites de personagens, chefes e itens do SNES vêm das galerias de [Zelda](https://www.zeldadungeon.net/wiki/Gallery:Zelda), [chefes](https://www.zeldadungeon.net/wiki/Gallery:A_Link_to_the_Past_Bosses) e [itens](https://www.zeldadungeon.net/wiki/Gallery:A_Link_to_the_Past_Items) da Zelda Dungeon Wiki. A captura do segundo confronto com Agahnim vem do [guia da Ganon’s Tower](https://www.zeldadungeon.net/a-link-to-the-past-walkthrough/ganons-tower/). O ícone de Half Magic usa a [barra de magia de A Link to the Past](https://www.zeldadungeon.net/wiki/Magic_Meter). Como a Zelda Dungeon não estava acessível ao montar os doze troféus novos, eles reaproveitam os sprites da pasta `assets/alttp-trophy-art`. A platina (`assets/alttp-trophy-art/platinum-v2.png`) usa uma Triforce em pixel art criada para o RetroProfiles. A capa `assets/covers/a-link-to-the-past-cover.webp` foi fornecida para o RetroProfiles.

**Donkey Kong Country.** Os 25 ícones WebP de `assets/dkc-trophy-art` são ilustrações originais inspiradas nos chefes, mundos, animais e desafios da versão de SNES. A capa `assets/covers/donkey-kong-country-cover.webp` foi fornecida pelo usuário.

**Silent Hill.** Os ícones da pasta `assets/sh1-trophy-art` são arte original simples, feita para o RetroProfiles. A capa `assets/covers/silent-hill-cover.webp` foi fornecida pelo usuário.

**Silent Hill 4: The Room.** As miniaturas dos 40 troféus usam imagens do jogo. Os itens, memorandos e capturas dos modos extras vêm de [Silent Hill Memories](https://www.silenthillmemories.net/sh4/items_en.htm), com referências nas páginas de [armas](https://www.silenthillmemories.net/sh4/weapons_en.htm), [suprimentos](https://www.silenthillmemories.net/sh4/supplies_en.htm), [memorandos](https://www.silenthillmemories.net/sh4/memos_en.htm) e [desbloqueáveis](https://www.silenthillmemories.net/sh4/unlockables_secrets_en.htm). A miniatura de Ten Stars vem da [rota de 10,2 estrelas de RuminInLove](https://www.youtube.com/watch?v=hQXupiLYLVI). As capturas da campanha seguem o [detonado](https://www.silenthillmemories.net/sh4/walkthrough_01_room_302_en.htm). Silent Hill 4: The Room é da Konami.

**Ghost Rider.** Os 30 ícones WebP em `assets/gr-trophy-art` usam a arte da capa, recortes da edição de PS2 e composições próprias para os troféus da loja. As imagens do jogo vêm dos vídeos de [Riptide Longplays](https://www.youtube.com/watch?v=5KQhDJmTvSk), [LongplayArchive](https://www.youtube.com/watch?v=pPYxVtqKMgc), [AcidGlow](https://www.youtube.com/watch?v=HR-iLcKBKpE), [Aubue](https://www.youtube.com/watch?v=mKQatTzRhHI) e [Mirauder’s Gaming](https://www.youtube.com/watch?v=Ju0UYpp4Zsg). A capa `assets/covers/ghost-rider-cover.webp` foi fornecida pelo usuário.

**Dragon Ball Z: Sagas.** Os ícones WebP em `assets/dbz-trophy-art/v2` são ilustrações originais para o RetroProfiles, inspiradas nos personagens, fases e objetivos do jogo. A capa `assets/covers/dragon-ball-z-sagas-cover.webp` foi fornecida pelo usuário e recortada no formato quadrado.

**Pokémon FireRed.** As miniaturas usam artes oficiais de Pokémon e itens do [acervo PokéAPI](https://github.com/PokeAPI/sprites), com fundos montados para cada objetivo. Insígnias, cenários e outros itens mantêm as ilustrações originais em `assets/pfr-trophy-art/v2`. A capa `assets/covers/pokemon-firered-cover.webp` foi fornecida pelo usuário e recortada sem as bordas.

**Dragon Ball Z: Buu’s Fury.** Os ícones WebP da pasta `assets/dbf-trophy-art` combinam retratos do jogo, extraídos por Omega e disponíveis no [Sprite Database](https://spritedatabase.net/file/21488), e desenhos pixel art de itens e locais feitos para o RetroProfiles. A capa `assets/covers/dragon-ball-z-buus-fury-cover.webp` foi fornecida pelo usuário.

**Dragon Ball Z: Budokai.** Os ícones SVG da pasta `assets/dbb-trophy-art` são arte original simples, feita para o RetroProfiles. A capa `assets/covers/dragon-ball-z-budokai-cover.webp` foi fornecida pelo usuário.

**Pokémon Legends: Arceus.** Os 33 ícones WebP de `assets/pla-trophy-art` são ilustrações originais para o RetroProfiles, com guache, tinta e textura de caderno de campo. Os Pokémon, os itens e as paisagens de Hisui seguem referências do [site oficial de Pokémon Legends: Arceus](https://legends.arceus.pokemon.com/en-us/pokemon/). A capa `assets/covers/pokemon-legends-arceus-cover.webp` foi fornecida pelo usuário.

**Mega Man X (Super Nintendo).** Lista própria de 22 troféus da versão original, com roteiro para os oito Mavericks, as quatro partes da armadura, todos os Heart Tanks e Sub-Tanks, Hadouken e a Fortaleza de Sigma. O progresso usa `retroprofiles-mmx-v1`. Os ícones combinam sprites da Capcom arquivados no [Sprite Database](https://spritedatabase.net/game/464) e capturas dos vídeos do guia. A [capa norte-americana](https://gamesdb.launchbox-app.com/games/images/138-mega-man-x) é da Capcom.

Os jogos e personagens pertencem aos seus respectivos donos (Nintendo, Konami, Atari, 2K Games, Game Freak e outros). O RetroProfiles é um projeto de fã sem fins comerciais.
