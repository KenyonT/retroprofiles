# RetroProfiles

## Vídeos nos guias

Inclua um vídeo quando ele ajudar a encontrar colecionáveis, seguir uma rota difícil, resolver um puzzle ou executar uma luta. Coloque-o na seção do troféu a que se refere e confira se o conteúdo corresponde à versão do jogo. Prefira links com o tempo exato do trecho quando o vídeo cobrir mais de um objetivo.

Use o componente recolhível `guideVideo` do `index.html` para incorporar vídeos do YouTube com crédito e um link alternativo. Mantenha as instruções escritas e identifique spoilers no título do vídeo. O guia de Silent Hill 4 é um exemplo.

## Métricas dos guias

Cadastre dificuldade, número de campanhas e horas estimadas no objeto do jogo. Use `guideOverviewMetrics` no Overview e `guideMetricBadges` nas listas para que as cores sigam as faixas compartilhadas do RetroProfiles.

## Arte dos troféus de Silent Hill 4

As miniaturas dos 40 troféus usam imagens do jogo. Os itens, memorandos e capturas dos modos extras vêm de [Silent Hill Memories](https://www.silenthillmemories.net/sh4/items_en.htm), com referências nas páginas de [armas](https://www.silenthillmemories.net/sh4/weapons_en.htm), [suprimentos](https://www.silenthillmemories.net/sh4/supplies_en.htm), [memorandos](https://www.silenthillmemories.net/sh4/memos_en.htm) e [desbloqueáveis](https://www.silenthillmemories.net/sh4/unlockables_secrets_en.htm). A miniatura de Ten Stars vem da [rota de 10,2 estrelas de RuminInLove](https://www.youtube.com/watch?v=hQXupiLYLVI). As capturas da campanha seguem o [detonado](https://www.silenthillmemories.net/sh4/walkthrough_01_room_302_en.htm). Silent Hill 4: The Room é da Konami.

## Arte dos troféus de Ocarina of Time

Os chefes e os itens usam os modelos e ícones do Nintendo 64 da galeria de [chefes](https://www.zeldadungeon.net/wiki/Gallery:Ocarina_of_Time_Bosses) e de [itens](https://www.zeldadungeon.net/wiki/Gallery:Ocarina_of_Time_Items) da Zelda Dungeon Wiki. A arte de [Link e Epona](https://www.zeldadungeon.net/wiki/Epona) e o modelo da [Great Fairy](https://www.zeldadungeon.net/wiki/Great_Fairy) vêm da mesma wiki. A Triforce da platina é a imagem que já estava no RetroProfiles. A capa `assets/covers/ocarina-of-time-cover.webp` foi fornecida para o RetroProfiles e é um recorte quadrado em volta do logo. The Legend of Zelda é da Nintendo.

## Arte dos troféus de A Link to the Past

Os sprites de personagens, chefes e itens do SNES vêm das galerias de [Zelda](https://www.zeldadungeon.net/wiki/Gallery:Zelda), [chefes](https://www.zeldadungeon.net/wiki/Gallery:A_Link_to_the_Past_Bosses) e [itens](https://www.zeldadungeon.net/wiki/Gallery:A_Link_to_the_Past_Items) da Zelda Dungeon Wiki. A captura do segundo confronto com Agahnim vem do [guia da Ganon’s Tower](https://www.zeldadungeon.net/a-link-to-the-past-walkthrough/ganons-tower/). O ícone de Half Magic usa a [barra de magia de A Link to the Past](https://www.zeldadungeon.net/wiki/Magic_Meter). A platina usa a Triforce já disponível no RetroProfiles. A capa `assets/covers/a-link-to-the-past-cover.webp` foi fornecida para o RetroProfiles.

## Guia de 45 troféus de Ocarina of Time

O arquivo `ocarina-of-time-guide.js` define os troféus bilíngues, as cinco etapas do roadmap, os checklists e a migração dos registros da lista antiga. Ao abrir a versão nova, o RetroProfiles copia os objetivos equivalentes e preserva as datas antigas quando elas existem. A lista antiga fica no armazenamento local anterior. A platina é recalculada sobre os 45 troféus.

Referências para atividades da versão original de N64: [minigames](https://zelda.mtwildwood.net/ocarina-of-time-n64/minigames/), [melhorias](https://www.zeldadungeon.net/wiki/Ocarina_of_Time_Upgrades), [Máscara da Verdade](https://www.zeldadungeon.net/wiki/Ocarina_of_Time_Masks), [Hylian Loach](https://www.zeldadungeon.net/wiki/Hylian_Loach) e [Canção do Espantalho](https://www.zeldadungeon.net/wiki/Ocarina_of_Time_Scarecrow_Song).

## Guia de 40 troféus de Silent Hill 4

O arquivo `silent-hill-4.js` define a ordem da campanha, os troféus bilíngues, o roadmap e os checklists. A migração preserva os troféus equivalentes e as datas de registro no perfil local. A platina é recalculada sobre a lista nova.

## Guia de 51 troféus de Ocarina of Time (Remake)

O arquivo `ocarina-of-time-remake.js` define o remake de Nintendo Switch 2, lançado em 5 de novembro de 2026. Os IDs 0–44 reaproveitam os troféus e os textos do guia de N64 (`ocarina-of-time-guide.js`), porque o remake mantém a história, as regiões e as dungeons. Os IDs 45–50 cobrem os recursos novos: botão de pulo, ocarina pelo microfone, Threads of Time e Hall of Fallen Foes (revanche e maratona de chefes). O progresso fica em `retroprofiles-ootr-v1` e não se mistura com o de N64. As quantidades de colecionáveis seguem a versão original e devem ser conferidas no jogo.

Os 51 ícones em `assets/ootr-trophy-art` usam renders, ícones de inventário e capturas do remake de Switch 2. As imagens são da Nintendo, catalogadas na [Zelda Wiki](https://zeldawiki.wiki/wiki/Gallery:Ocarina_of_Time_(Nintendo_Switch_2)), com capturas adicionais de [Nintendo Life](https://www.nintendolife.com/guides/zelda-ocarina-of-time-hylian-loach-switch-2), [Nintendo Everything](https://nintendoeverything.com/zelda-ocarina-of-time-trial-hero-time-master-medal-guide/), [Z64Central](https://z64central.com/walkthrough/lake-hylia/) e [VGC](https://www.videogameschronicle.com/guide/zelda-oot-remake-find-richard-the-dog-in-castle-town-market-at-night/). A capa `assets/covers/ocarina-of-time-remake-cover.webp` foi fornecida para o RetroProfiles. O layout usa as classes `sh4-*` do guia de Silent Hill 4, que funcionam como estilos genéricos de guia.

## Guia de 38 troféus de A Link to the Past

O arquivo `a-link-to-the-past.js` define os troféus bilíngues, as quatro etapas do roadmap, os checklists e os vídeos do SNES. Ele substitui o código antigo que ficava dentro do `index.html`. Na primeira abertura, o RetroProfiles migra os 26 troféus da lista antiga (`retroprofiles-alttp-v1`) para os IDs novos, copia as datas de conquista para o espaço `alttp-38` e leva junto as marcações dos checklists. A platina é recalculada sobre os 38 troféus.

Os doze troféus novos cobrem Ice Rod, Magic Cape, Cane of Byrna, Magical Boomerang, Bug-Catching Net, Zora’s Flippers, a Tempered Sword, o inventário completo e os quatro minigames da Village of Outcasts e de Kakariko. Como a Zelda Dungeon não estava acessível ao montar o guia, esses troféus reaproveitam os sprites da pasta `alttp-trophy-art`. A platina (`assets/alttp-trophy-art/platinum-v2.png`) usa uma Triforce em pixel art criada para o RetroProfiles.

## Guia de 36 troféus de Donkey Kong Country

O arquivo `donkey-kong-country.js` define os troféus bilíngues, o roadmap em três etapas, os checklists e os vídeos do jogo de Super Nintendo (1994). Os troféus cobrem os sete chefes, as salas bônus de cada mundo, o 101%, as letras KONG, os animais (Rambi, Expresso, Enguarde, Winky e Squawks), as fases bônus de fichas, os serviços da família Kong, fases marcantes, King K. Rool sem levar dano e o código BARRAL. O progresso fica em `retroprofiles-dkc-v1` e os checklists em `retroprofiles-dkc-guide-v1`.

Os ícones da pasta `dkc-trophy-art` são arte original simples, feita para o RetroProfiles. A capa (`assets/covers/donkey-kong-country-cover.webp`) foi fornecida pelo usuário. Algumas dicas, como a fase em que Expresso aparece pela primeira vez, foram escritas de forma genérica porque não puderam ser conferidas em fonte confiável.

## Guia de 30 troféus de Ghost Rider

O arquivo `ghost-rider.js` define os troféus bilíngues, o roadmap em quatro etapas, os checklists e os vídeos do jogo de PlayStation 2 (Climax, 2K Games, 2007). Os troféus cobrem os chefes dos 30 capítulos (Terrorsmith, Vengeance, os Elementais da Terra e da Água, Lilith, Blackout, Scarecrow, Muck Monster e Blackheart), capítulos marcantes, a loja de almas (golpes, vida, espírito, quadrinhos, artes e vídeos), os visuais desbloqueáveis (Blade, Ghost Rider 2099, Ultimate Ghost Rider, Vengeance e Classic Ghost Rider) e a dificuldade Extreme. A lista de capítulos e chefes segue os títulos da série de vídeos do canal Mirauder's Gaming. As condições de desbloqueio dos visuais seguem guias de truques e estão indicadas como tal no guia. O progresso fica em `retroprofiles-gr-v1` e os checklists em `retroprofiles-gr-guide-v1`.

Os 30 ícones WebP em `assets/gr-trophy-art` usam a arte da capa, recortes da edição de PS2 e composições próprias para os troféus da loja. As imagens do jogo vêm dos vídeos de [Riptide Longplays](https://www.youtube.com/watch?v=5KQhDJmTvSk), [LongplayArchive](https://www.youtube.com/watch?v=pPYxVtqKMgc), [AcidGlow](https://www.youtube.com/watch?v=HR-iLcKBKpE), [Aubue](https://www.youtube.com/watch?v=mKQatTzRhHI) e [Mirauder’s Gaming](https://www.youtube.com/watch?v=Ju0UYpp4Zsg). A capa `assets/covers/ghost-rider-cover.webp` foi fornecida pelo usuário.

## Guia de 28 troféus de Dragon Ball Z: Sagas

O arquivo `dragon-ball-z-sagas.js` define os troféus bilíngues, o roadmap em três etapas, os checklists e os vídeos do jogo de PlayStation 2 (Avalanche Software, Atari, 2005). Os troféus cobrem as 19 fases da história, da chegada de Raditz até o Cell Perfeito, a Sala do Pêndulo, os personagens secretos (Broly, Bardock, Kuririn, Tenshinhan e Yamcha), o cooperativo, as Esferas do Dragão, as cápsulas e as melhorias. A lista de fases segue os títulos da série de vídeos do canal PlayGamesLK, que também fornece os vídeos de cada fase. As condições de desbloqueio seguem guias e prévias da época e estão indicadas como tal no guia. O progresso fica em `retroprofiles-dbz-v1` e os checklists em `retroprofiles-dbz-guide-v1`.

Os 28 ícones WebP em `assets/dbz-trophy-art` combinam capturas e telas de Dragon Ball Z: Sagas, retratos de referência e desenhos próprios para os itens. As capturas e os retratos têm como referência a [Dragon Ball Wiki](https://dragon-ballwiki.com/wiki/dragon-ball-z-sagas/) e os vídeos de PlayGamesLK, LongplayArchive, Longplay Legends, Marcanine e ReaperEvolution. A capa `assets/covers/dragon-ball-z-sagas-cover.webp` foi fornecida pelo usuário e recortada no formato quadrado.

## Guia de 29 troféus de Silent Hill

O arquivo `silent-hill.js` define os troféus bilíngues, o roadmap em cinco etapas (uma por final), os checklists e os vídeos do jogo original de PlayStation (Team Silent, Konami, 1999). Os troféus cobrem a história e os chefes (Split Head, Twinfeeler, Floatstinger, Cybil e Incubator/Incubus), os cinco finais (Bad, Bad+, Good, Good+ e UFO), as missões perdíveis de Cybil e do Kaufmann, as armas comuns, as armas secretas (Katana, motosserra, Rock Drill e Hyper Blaster), o Next Fear e a dificuldade Hard. As condições de desbloqueio das armas secretas seguem guias da época e estão indicadas como tal no guia. O progresso fica em `retroprofiles-sh1-v1` e os checklists em `retroprofiles-sh1-guide-v1`.

Os ícones da pasta `assets/sh1-trophy-art` são arte original simples, feita para o RetroProfiles. A capa `assets/covers/silent-hill-cover.webp` foi fornecida pelo usuário.

## Guia de 36 troféus de Pokémon FireRed

O arquivo `pokemon-firered.js` define os troféus bilíngues, o roadmap em quatro etapas, os checklists e os vídeos do jogo de Game Boy Advance (Game Freak, Nintendo, 2004). Os troféus cobrem as oito insígnias, a Elite Four e o Campeão, a Equipe Rocket (Mt. Moon, esconderijo de Celadon, Pokémon Tower e Silph Co.), os presentes únicos (Lapras, Eevee e o Pokémon do Dojô), os sete HMs, os pássaros lendários e Mewtwo, o pós-jogo nas Sevii Islands (Pokédex Nacional, Lostelle, depósito da Equipe Rocket, Ruby e Sapphire, revanche da Elite Four e Trainer Tower) e a coleção (Diploma de Kanto, 200 espécies e nível 100). O progresso fica em `retroprofiles-pfr-v1` e os checklists em `retroprofiles-pfr-guide-v1`.

Os ícones da pasta `assets/pfr-trophy-art` são arte original simples, feita para o RetroProfiles. A capa `assets/covers/pokemon-firered-cover.webp` foi fornecida pelo usuário e recortada sem as bordas.

## Guia de 35 troféus de Dragon Ball Z: Buu’s Fury

O arquivo `dragon-ball-z-buus-fury.js` define os troféus bilíngues, o roadmap em quatro etapas, os checklists e os vídeos do RPG de ação de Game Boy Advance (Webfoot Technologies, Atari, 2004). Os checklists cobrem os capítulos, as sete Esferas do Dragão, as 15 peças dos Guerreiros Z, as 25 do Mr. Satan e o nível 50 da equipe. Os troféus cobrem os 12 capítulos da história e os chefes Pikkon, Warlord, Dabura, Totenhotep, Broly e Kid Buu. Também cobrem as transformações e fusões (Super Saiyajin, Super Saiyajin 3 do Goku, forma Ultimate do Gohan e Gotenks), a busca pelas esferas e o pós-jogo: portões de personagem, níveis, os vilões antigos do HFIL, os museus (Capsule Corp e Hercule Cafe), Gogeta, a loja dos Kaioshins, a Crystal O-Yoroi do Dabura no Céu e a Armadura das Trevas. Os fatos foram conferidos na StrategyWiki e na Dragon Ball Wiki; o que só aparece em guias de jogadores está marcado como tal no texto. O progresso fica em `retroprofiles-dbf-v1` e os checklists em `retroprofiles-dbf-guide-v1`.

Os ícones WebP da pasta `assets/dbf-trophy-art` combinam retratos do jogo, extraídos por Omega e disponíveis no [Sprite Database](https://spritedatabase.net/file/21488), e desenhos pixel art de itens e locais feitos para o RetroProfiles. A capa `assets/covers/dragon-ball-z-buus-fury-cover.webp` foi fornecida pelo usuário.

## Login e sincronização entre dispositivos

O arquivo `account-sync.js` adiciona login com conta Google ou com e-mail e senha (Firebase Authentication) e guarda o progresso no Firestore, no documento `users/{uid}`. Ele espelha toda chave do `localStorage` que começa com `retroprofiles-` ou `rp-`: troféus, datas de conquista, checklists dos guias e preferências. Cada alteração sobe para a nuvem em menos de um segundo. Os outros dispositivos conectados recebem a mudança na hora e recarregam a página.

No primeiro login em um dispositivo, o progresso local é mesclado com o da conta. Os troféus são unidos e cada data fica com o valor mais antigo, então nada se perde. Ao sair da conta, o progresso é apagado só daquele dispositivo e continua salvo na conta.

Enquanto `firebase-config.js` tiver `null`, o botão de login fica escondido e o site funciona só com o progresso local.

### Configuração do Firebase

1. Em https://console.firebase.google.com, crie um projeto. O Google Analytics pode ficar desativado.
2. Em **Authentication → Sign-in method**, ative **Google** e **Email/Password**.
3. Em **Authentication → Settings → Authorized domains**, adicione o domínio onde o site está publicado (por exemplo, `kenyont.github.io`).
4. Em **Firestore Database**, crie o banco em modo de produção e publique estas regras:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
    // Overlay do OBS: quem tem o link lê; só o dono grava ou apaga.
    match /overlays/{key} {
      allow get: if true;
      allow create: if request.auth != null && request.resource.data.owner == request.auth.uid;
      allow update: if request.auth != null && resource.data.owner == request.auth.uid
                    && request.resource.data.owner == request.auth.uid;
      allow delete: if request.auth != null && resource.data.owner == request.auth.uid;
    }
  }
}
```

5. Em **Project settings → Your apps**, registre um app Web (`</>`) e copie o objeto `firebaseConfig` para `firebase-config.js`, no lugar de `null`. Esses valores identificam o projeto e não são segredos. Quem protege os dados são as regras acima.

## Overlay de conquistas para OBS

O arquivo `overlay.html` mostra um popup por cima do jogo sempre que você marca um troféu no RetroProfiles. Ele foi pensado para consoles jogados por placa de captura: você marca o troféu no celular ou no PC e o popup aparece na transmissão ou na gravação.

1. No site, entre na conta e abra **Stream Overlay** no menu do perfil. Escolha posição, tamanho, duração e som e copie o seu link pessoal (`overlay.html?key=…`).
2. No OBS, adicione uma fonte **Navegador** de 1920×1080 com esse link, acima da fonte da placa de captura. Não é preciso fazer login no OBS. O Google bloqueia login dentro de navegadores embutidos como o do OBS, e por isso o overlay usa o link.
3. O botão **Send test pop-up** do site manda um popup de teste para conferir a configuração.
4. Quem tem o link vê os popups. **New link** cria uma chave nova e desativa a antiga.

Enquanto não estiver pronto, o overlay mostra uma faixa no canto inferior esquerdo dizendo o que falta, por exemplo a regra `overlays` do Firestore (veja a configuração do Firebase acima).

Com o link, o `account-sync.js` copia para `overlays/{key}` só o que o overlay precisa: as datas de conquista, a marca do popup de teste e o dono do link. Ele refaz essa cópia a cada sincronização. Sem `key`, o overlay ainda aceita login direto com e-mail e senha.

O overlay não guarda progresso próprio. Ele mostra os troféus que aparecem como novos em `rp-unlock-times-v1`. O popup segue as medidas de uma notificação de troféu do PS5, tiradas de uma captura em 1080p: card escuro de 667×112 px, a 30 px do topo e 18 px da direita. À esquerda fica a arte do troféu, no mesmo formato dos ícones do site. Ao lado aparecem o trofeuzinho pixelado do site, na cor da categoria, o nome do troféu e, embaixo, “Trophy earned!”. Aparece um por vez, por 5 segundos. A platina aparece depois do troféu que completou a lista. O teste usa a chave `rp-overlay-test-v1`. Parâmetros de URL: `pos` (`tr` por padrão, ou `br`, `bl`, `tl`, `tc`, `bc`), `scale`, `ms` e `sound=0`. Os textos do popup ficam sempre em inglês. `overlay.html?demo=1` mostra três popups de exemplo sem precisar de conta. As artes e os nomes dos troféus vêm dos mesmos arquivos de jogo do site. Um jogo novo entra no overlay quando é adicionado à lista `modules` dentro de `overlay.html`.
