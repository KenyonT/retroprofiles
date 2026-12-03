# RetroProfiles

Perfil de troféus para jogos retrô, no estilo PlayStation. Marque as conquistas de cada jogo, acompanhe a platina, siga guias com roadmap e checklists e sincronize o progresso entre dispositivos. Um overlay para OBS mostra um popup de troféu por cima do jogo enquanto você joga pela placa de captura.

**Site:** https://kenyont.github.io/retroprofiles/

## Sumário

- [Jogos e guias](#jogos-e-guias)
- [Estrutura do repositório](#estrutura-do-repositório)
- [Overlay de conquistas para OBS](#overlay-de-conquistas-para-obs)
- [Login e sincronização](#login-e-sincronização)
- [Configuração do Firebase](#configuração-do-firebase)
- [Como contribuir](#como-contribuir)
- [Notas de cada guia](#notas-de-cada-guia)
- [Créditos das artes](#créditos-das-artes)

## Jogos e guias

| Jogo | Plataforma | Troféus | Arquivo |
| --- | --- | ---: | --- |
| The Legend of Zelda: Ocarina of Time | Nintendo 64 | 45 | `js/games/ocarina-of-time-guide.js` |
| The Legend of Zelda: Ocarina of Time (Remake) | Nintendo Switch 2 | 51 | `js/games/ocarina-of-time-remake.js` |
| The Legend of Zelda: A Link to the Past | Super Nintendo | 38 | `js/games/a-link-to-the-past.js` |
| Donkey Kong Country | Super Nintendo | 36 | `js/games/donkey-kong-country.js` |
| Silent Hill | PlayStation | 29 | `js/games/silent-hill.js` |
| Silent Hill 4: The Room | PlayStation 2 | 40 | `js/games/silent-hill-4.js` |
| Ghost Rider | PlayStation 2 | 30 | `js/games/ghost-rider.js` |
| Dragon Ball Z: Sagas | PlayStation 2 | 28 | `js/games/dragon-ball-z-sagas.js` |
| Pokémon FireRed | Game Boy Advance | 36 | `js/games/pokemon-firered.js` |
| Dragon Ball Z: Buu’s Fury | Game Boy Advance | 35 | `js/games/dragon-ball-z-buus-fury.js` |

Cada arquivo de jogo define os troféus bilíngues (português e inglês), o roadmap, os checklists e os vídeos do guia. A platina é sempre recalculada sobre a lista de troféus do jogo.

## Estrutura do repositório

```
retroprofiles/
├── index.html              # o site: perfil, lista de jogos, guias e menu da conta
├── overlay.html            # popup de troféu para o OBS (fonte Navegador)
├── js/
│   ├── firebase-config.js  # configuração pública do projeto Firebase
│   ├── account-sync.js     # login e sincronização com o Firestore
│   └── games/              # um arquivo por jogo: troféus, roadmap, checklists, vídeos
└── assets/
    ├── favicon.svg
    ├── banners/            # banners do perfil
    ├── covers/             # capas dos jogos
    └── <jogo>-trophy-art/  # ícones dos troféus (alttp, dbf, dbz, dkc, gr, oot, ootr, pfr, sh1, sh4)
```

O site é estático e é publicado pelo GitHub Pages a partir da branch `main`. `index.html` e `overlay.html` ficam na raiz porque são as páginas abertas pelo navegador. Os caminhos das artes (`assets/...`) são relativos à página, não ao arquivo JS.

Os scripts são carregados com `?v=` no fim do endereço (por exemplo, `js/games/ghost-rider.js?v=org1`). Ao alterar um arquivo JS, troque esse valor em `index.html` e em `overlay.html` para que navegadores e o OBS não usem a versão antiga do cache. `js/games/ocarina-of-time-guide.js` precisa ser carregado antes de `js/games/ocarina-of-time-remake.js`, que reaproveita os troféus dele.

## Overlay de conquistas para OBS

O `overlay.html` mostra um popup por cima do jogo sempre que você marca um troféu no RetroProfiles. Ele foi pensado para consoles jogados por placa de captura: você marca o troféu no celular ou no PC e o popup aparece na transmissão ou na gravação.

### Instalação

1. No site, entre na conta e abra **Stream Overlay** no menu do perfil. Escolha posição, tamanho, duração e som e copie o seu link pessoal (`overlay.html?key=…`).
2. No OBS, adicione uma fonte **Navegador** de 1920×1080 com esse link, acima da fonte da placa de captura. Não é preciso fazer login no OBS. O Google bloqueia login dentro de navegadores embutidos como o do OBS, e por isso o overlay usa o link.
3. O botão **Send test pop-up** do site manda um popup de teste para conferir a configuração.
4. Quem tem o link vê os popups. **New link** cria uma chave nova e desativa a antiga.

Se o OBS continuar mostrando uma versão antiga, clique com o botão direito na fonte, abra **Propriedades** e use **Atualizar cache da página atual**.

Enquanto não estiver pronto, o overlay mostra uma faixa no canto inferior esquerdo dizendo o que falta, por exemplo a regra `overlays` do Firestore (veja a [configuração do Firebase](#configuração-do-firebase)).

### Parâmetros de URL

| Parâmetro | Valores | Padrão |
| --- | --- | --- |
| `key` | chave pessoal gerada no site | — |
| `pos` | `tr`, `br`, `bl`, `tl`, `tc`, `bc` | `tr` (canto superior direito) |
| `scale` | multiplicador do tamanho, por exemplo `1.25` | `1` |
| `ms` | duração de cada popup, em milissegundos | `5000` |
| `sound` | `0` para silenciar | som ligado |
| `demo` | `1` mostra três popups de exemplo, sem conta | — |

### Como funciona

Com o link, o `js/account-sync.js` copia para `overlays/{key}` só o que o overlay precisa: as datas de conquista, a marca do popup de teste e o dono do link. Ele refaz essa cópia a cada sincronização. Sem `key`, o overlay ainda aceita login direto com e-mail e senha.

O overlay não guarda progresso próprio. Ele mostra os troféus que aparecem como novos em `rp-unlock-times-v1`. O teste usa a chave `rp-overlay-test-v1`.

O popup segue as medidas de uma notificação de troféu do PS5, tiradas de uma captura em 1080p: card escuro de 667×112 px, a 30 px do topo e 18 px da direita. À esquerda fica a arte do troféu, no mesmo formato dos ícones do site. Ao lado aparecem o trofeuzinho pixelado do site, na cor da categoria, o nome do troféu e, embaixo, “Trophy earned!”. À direita fica o símbolo do RetroProfiles, um R em contorno branco. Os textos do popup ficam sempre em inglês.

Aparece um popup por vez, por 5 segundos. A platina aparece depois do troféu que completou a lista. Bronze, prata e ouro tocam o mesmo som curto. A platina toca um coral sintetizado de cerca de 1,5 s com uma batida leve em 8 bits que passa por 16 e 32 bits. Os sons são gerados com Web Audio, sem arquivos de áudio.

As artes e os nomes dos troféus vêm dos mesmos arquivos de jogo do site. Um jogo novo entra no overlay quando o script dele é adicionado em `overlay.html` e o jogo entra na lista `modules` do mesmo arquivo.

## Login e sincronização

O `js/account-sync.js` adiciona login com conta Google ou com e-mail e senha (Firebase Authentication) e guarda o progresso no Firestore, no documento `users/{uid}`. Ele espelha toda chave do `localStorage` que começa com `retroprofiles-` ou `rp-`: troféus, datas de conquista, checklists dos guias e preferências. Cada alteração sobe para a nuvem em menos de um segundo. Os outros dispositivos conectados recebem a mudança na hora e recarregam a página.

No primeiro login em um dispositivo, o progresso local é mesclado com o da conta. Os troféus são unidos e cada data fica com o valor mais antigo, então nada se perde. Ao sair da conta, o progresso é apagado só daquele dispositivo e continua salvo na conta.

Enquanto `js/firebase-config.js` tiver `null`, o botão de login fica escondido e o site funciona só com o progresso local.

## Configuração do Firebase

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

5. Em **Project settings → Your apps**, registre um app Web (`</>`) e copie o objeto `firebaseConfig` para `js/firebase-config.js`, no lugar de `null`. Esses valores identificam o projeto e não são segredos. Quem protege os dados são as regras acima.

## Como contribuir

### Adicionar um jogo

1. Crie `js/games/<nome-do-jogo>.js` seguindo um dos arquivos existentes: troféus bilíngues, roadmap, checklists e vídeos.
2. Coloque os ícones em `assets/<sigla>-trophy-art/` e a capa em `assets/covers/<nome-do-jogo>-cover.webp`.
3. Carregue o script em `index.html` (junto dos outros jogos) e, para o popup do OBS, em `overlay.html`, adicionando também o jogo à lista `modules`.
4. Use chaves próprias no `localStorage`, começando com `retroprofiles-` (por exemplo, `retroprofiles-<sigla>-v1`), para que o progresso sincronize com a conta.
5. Registre os créditos das artes neste README.

### Vídeos nos guias

Inclua um vídeo quando ele ajudar a encontrar colecionáveis, seguir uma rota difícil, resolver um puzzle ou executar uma luta. Coloque-o na seção do troféu a que se refere e confira se o conteúdo corresponde à versão do jogo. Prefira links com o tempo exato do trecho quando o vídeo cobrir mais de um objetivo.

Use o componente recolhível `guideVideo` do `index.html` para incorporar vídeos do YouTube com crédito e um link alternativo. Mantenha as instruções escritas e identifique spoilers no título do vídeo. O guia de Silent Hill 4 é um exemplo.

### Métricas dos guias

Cadastre dificuldade, número de campanhas e horas estimadas no objeto do jogo. Use `guideOverviewMetrics` no Overview e `guideMetricBadges` nas listas para que as cores sigam as faixas compartilhadas do RetroProfiles.

## Notas de cada guia

### Ocarina of Time (45 troféus)

Define os troféus bilíngues, as cinco etapas do roadmap, os checklists e a migração dos registros da lista antiga. Ao abrir a versão nova, o RetroProfiles copia os objetivos equivalentes e preserva as datas antigas quando elas existem. A lista antiga fica no armazenamento local anterior.

Referências para atividades da versão original de N64: [minigames](https://zelda.mtwildwood.net/ocarina-of-time-n64/minigames/), [melhorias](https://www.zeldadungeon.net/wiki/Ocarina_of_Time_Upgrades), [Máscara da Verdade](https://www.zeldadungeon.net/wiki/Ocarina_of_Time_Masks), [Hylian Loach](https://www.zeldadungeon.net/wiki/Hylian_Loach) e [Canção do Espantalho](https://www.zeldadungeon.net/wiki/Ocarina_of_Time_Scarecrow_Song).

### Ocarina of Time Remake (51 troféus)

Cobre o remake de Nintendo Switch 2, lançado em 5 de novembro de 2026. Os IDs 0–44 reaproveitam os troféus e os textos do guia de N64, porque o remake mantém a história, as regiões e as dungeons. Os IDs 45–50 cobrem os recursos novos: botão de pulo, ocarina pelo microfone, Threads of Time e Hall of Fallen Foes (revanche e maratona de chefes). O progresso fica em `retroprofiles-ootr-v1` e não se mistura com o de N64. As quantidades de colecionáveis seguem a versão original e devem ser conferidas no jogo. O layout usa as classes `sh4-*` do guia de Silent Hill 4, que funcionam como estilos genéricos de guia.

### A Link to the Past (38 troféus)

Define os troféus bilíngues, as quatro etapas do roadmap, os checklists e os vídeos do SNES. Na primeira abertura, o RetroProfiles migra os 26 troféus da lista antiga (`retroprofiles-alttp-v1`) para os IDs novos, copia as datas de conquista para o espaço `alttp-38` e leva junto as marcações dos checklists.

Os doze troféus novos cobrem Ice Rod, Magic Cape, Cane of Byrna, Magical Boomerang, Bug-Catching Net, Zora’s Flippers, a Tempered Sword, o inventário completo e os quatro minigames da Village of Outcasts e de Kakariko.

### Donkey Kong Country (36 troféus)

Roadmap em três etapas para o jogo de Super Nintendo (1994). Os troféus cobrem os sete chefes, as salas bônus de cada mundo, o 101%, as letras KONG, os animais (Rambi, Expresso, Enguarde, Winky e Squawks), as fases bônus de fichas, os serviços da família Kong, fases marcantes, King K. Rool sem levar dano e o código BARRAL. Algumas dicas, como a fase em que Expresso aparece pela primeira vez, foram escritas de forma genérica porque não puderam ser conferidas em fonte confiável. Progresso em `retroprofiles-dkc-v1`, checklists em `retroprofiles-dkc-guide-v1`.

### Silent Hill (29 troféus)

Roadmap em cinco etapas (uma por final) para o jogo original de PlayStation (Team Silent, Konami, 1999). Os troféus cobrem a história e os chefes (Split Head, Twinfeeler, Floatstinger, Cybil e Incubator/Incubus), os cinco finais (Bad, Bad+, Good, Good+ e UFO), as missões perdíveis de Cybil e do Kaufmann, as armas comuns, as armas secretas (Katana, motosserra, Rock Drill e Hyper Blaster), o Next Fear e a dificuldade Hard. As condições de desbloqueio das armas secretas seguem guias da época e estão indicadas como tal no guia. Progresso em `retroprofiles-sh1-v1`, checklists em `retroprofiles-sh1-guide-v1`.

### Silent Hill 4: The Room (40 troféus)

Define a ordem da campanha, os troféus bilíngues, o roadmap e os checklists. A migração preserva os troféus equivalentes e as datas de registro no perfil local.

### Ghost Rider (30 troféus)

Roadmap em quatro etapas para o jogo de PlayStation 2 (Climax, 2K Games, 2007). Os troféus cobrem os chefes dos 30 capítulos (Terrorsmith, Vengeance, os Elementais da Terra e da Água, Lilith, Blackout, Scarecrow, Muck Monster e Blackheart), capítulos marcantes, a loja de almas (golpes, vida, espírito, quadrinhos, artes e vídeos), os visuais desbloqueáveis (Blade, Ghost Rider 2099, Ultimate Ghost Rider, Vengeance e Classic Ghost Rider) e a dificuldade Extreme. A lista de capítulos e chefes segue os títulos da série de vídeos do canal Mirauder's Gaming. As condições de desbloqueio dos visuais seguem guias de truques e estão indicadas como tal no guia. Progresso em `retroprofiles-gr-v1`, checklists em `retroprofiles-gr-guide-v1`.

### Dragon Ball Z: Sagas (28 troféus)

Roadmap em três etapas para o jogo de PlayStation 2 (Avalanche Software, Atari, 2005). Os troféus cobrem as 19 fases da história, da chegada de Raditz até o Cell Perfeito, a Sala do Pêndulo, os personagens secretos (Broly, Bardock, Kuririn, Tenshinhan e Yamcha), o cooperativo, as Esferas do Dragão, as cápsulas e as melhorias. A lista de fases segue os títulos da série de vídeos do canal PlayGamesLK, que também fornece os vídeos de cada fase. As condições de desbloqueio seguem guias e prévias da época e estão indicadas como tal no guia. Progresso em `retroprofiles-dbz-v1`, checklists em `retroprofiles-dbz-guide-v1`.

### Pokémon FireRed (36 troféus)

Roadmap em quatro etapas para o jogo de Game Boy Advance (Game Freak, Nintendo, 2004). Os troféus cobrem as oito insígnias, a Elite Four e o Campeão, a Equipe Rocket (Mt. Moon, esconderijo de Celadon, Pokémon Tower e Silph Co.), os presentes únicos (Lapras, Eevee e o Pokémon do Dojô), os sete HMs, os pássaros lendários e Mewtwo, o pós-jogo nas Sevii Islands (Pokédex Nacional, Lostelle, depósito da Equipe Rocket, Ruby e Sapphire, revanche da Elite Four e Trainer Tower) e a coleção (Diploma de Kanto, 200 espécies e nível 100). Progresso em `retroprofiles-pfr-v1`, checklists em `retroprofiles-pfr-guide-v1`.

### Dragon Ball Z: Buu’s Fury (35 troféus)

Roadmap em quatro etapas para o RPG de ação de Game Boy Advance (Webfoot Technologies, Atari, 2004). Os checklists cobrem os capítulos, as sete Esferas do Dragão, as 15 peças dos Guerreiros Z, as 25 do Mr. Satan e o nível 50 da equipe. Os troféus cobrem os 12 capítulos da história e os chefes Pikkon, Warlord, Dabura, Totenhotep, Broly e Kid Buu. Também cobrem as transformações e fusões (Super Saiyajin, Super Saiyajin 3 do Goku, forma Ultimate do Gohan e Gotenks), a busca pelas esferas e o pós-jogo: portões de personagem, níveis, os vilões antigos do HFIL, os museus (Capsule Corp e Hercule Cafe), Gogeta, a loja dos Kaioshins, a Crystal O-Yoroi do Dabura no Céu e a Armadura das Trevas. Os fatos foram conferidos na StrategyWiki e na Dragon Ball Wiki; o que só aparece em guias de jogadores está marcado como tal no texto. Progresso em `retroprofiles-dbf-v1`, checklists em `retroprofiles-dbf-guide-v1`.

## Créditos das artes

**Ocarina of Time.** Os chefes e os itens usam os modelos e ícones do Nintendo 64 da galeria de [chefes](https://www.zeldadungeon.net/wiki/Gallery:Ocarina_of_Time_Bosses) e de [itens](https://www.zeldadungeon.net/wiki/Gallery:Ocarina_of_Time_Items) da Zelda Dungeon Wiki. A arte de [Link e Epona](https://www.zeldadungeon.net/wiki/Epona) e o modelo da [Great Fairy](https://www.zeldadungeon.net/wiki/Great_Fairy) vêm da mesma wiki. A Triforce da platina é a imagem que já estava no RetroProfiles. A capa `assets/covers/ocarina-of-time-cover.webp` foi fornecida para o RetroProfiles e é um recorte quadrado em volta do logo. The Legend of Zelda é da Nintendo.

**Ocarina of Time Remake.** Os 51 ícones em `assets/ootr-trophy-art` usam renders, ícones de inventário e capturas do remake de Switch 2. As imagens são da Nintendo, catalogadas na [Zelda Wiki](https://zeldawiki.wiki/wiki/Gallery:Ocarina_of_Time_(Nintendo_Switch_2)), com capturas adicionais de [Nintendo Life](https://www.nintendolife.com/guides/zelda-ocarina-of-time-hylian-loach-switch-2), [Nintendo Everything](https://nintendoeverything.com/zelda-ocarina-of-time-trial-hero-time-master-medal-guide/), [Z64Central](https://z64central.com/walkthrough/lake-hylia/) e [VGC](https://www.videogameschronicle.com/guide/zelda-oot-remake-find-richard-the-dog-in-castle-town-market-at-night/). A capa `assets/covers/ocarina-of-time-remake-cover.webp` foi fornecida para o RetroProfiles.

**A Link to the Past.** Os sprites de personagens, chefes e itens do SNES vêm das galerias de [Zelda](https://www.zeldadungeon.net/wiki/Gallery:Zelda), [chefes](https://www.zeldadungeon.net/wiki/Gallery:A_Link_to_the_Past_Bosses) e [itens](https://www.zeldadungeon.net/wiki/Gallery:A_Link_to_the_Past_Items) da Zelda Dungeon Wiki. A captura do segundo confronto com Agahnim vem do [guia da Ganon’s Tower](https://www.zeldadungeon.net/a-link-to-the-past-walkthrough/ganons-tower/). O ícone de Half Magic usa a [barra de magia de A Link to the Past](https://www.zeldadungeon.net/wiki/Magic_Meter). Como a Zelda Dungeon não estava acessível ao montar os doze troféus novos, eles reaproveitam os sprites da pasta `assets/alttp-trophy-art`. A platina (`assets/alttp-trophy-art/platinum-v2.png`) usa uma Triforce em pixel art criada para o RetroProfiles. A capa `assets/covers/a-link-to-the-past-cover.webp` foi fornecida para o RetroProfiles.

**Donkey Kong Country.** Os ícones da pasta `assets/dkc-trophy-art` são arte original simples, feita para o RetroProfiles. A capa `assets/covers/donkey-kong-country-cover.webp` foi fornecida pelo usuário.

**Silent Hill.** Os ícones da pasta `assets/sh1-trophy-art` são arte original simples, feita para o RetroProfiles. A capa `assets/covers/silent-hill-cover.webp` foi fornecida pelo usuário.

**Silent Hill 4: The Room.** As miniaturas dos 40 troféus usam imagens do jogo. Os itens, memorandos e capturas dos modos extras vêm de [Silent Hill Memories](https://www.silenthillmemories.net/sh4/items_en.htm), com referências nas páginas de [armas](https://www.silenthillmemories.net/sh4/weapons_en.htm), [suprimentos](https://www.silenthillmemories.net/sh4/supplies_en.htm), [memorandos](https://www.silenthillmemories.net/sh4/memos_en.htm) e [desbloqueáveis](https://www.silenthillmemories.net/sh4/unlockables_secrets_en.htm). A miniatura de Ten Stars vem da [rota de 10,2 estrelas de RuminInLove](https://www.youtube.com/watch?v=hQXupiLYLVI). As capturas da campanha seguem o [detonado](https://www.silenthillmemories.net/sh4/walkthrough_01_room_302_en.htm). Silent Hill 4: The Room é da Konami.

**Ghost Rider.** Os 30 ícones WebP em `assets/gr-trophy-art` usam a arte da capa, recortes da edição de PS2 e composições próprias para os troféus da loja. As imagens do jogo vêm dos vídeos de [Riptide Longplays](https://www.youtube.com/watch?v=5KQhDJmTvSk), [LongplayArchive](https://www.youtube.com/watch?v=pPYxVtqKMgc), [AcidGlow](https://www.youtube.com/watch?v=HR-iLcKBKpE), [Aubue](https://www.youtube.com/watch?v=mKQatTzRhHI) e [Mirauder’s Gaming](https://www.youtube.com/watch?v=Ju0UYpp4Zsg). A capa `assets/covers/ghost-rider-cover.webp` foi fornecida pelo usuário.

**Dragon Ball Z: Sagas.** Os 28 ícones WebP em `assets/dbz-trophy-art` combinam capturas e telas do jogo, retratos de referência e desenhos próprios para os itens. As capturas e os retratos têm como referência a [Dragon Ball Wiki](https://dragon-ballwiki.com/wiki/dragon-ball-z-sagas/) e os vídeos de PlayGamesLK, LongplayArchive, Longplay Legends, Marcanine e ReaperEvolution. A capa `assets/covers/dragon-ball-z-sagas-cover.webp` foi fornecida pelo usuário e recortada no formato quadrado.

**Pokémon FireRed.** Os ícones da pasta `assets/pfr-trophy-art` são arte original simples, feita para o RetroProfiles. A capa `assets/covers/pokemon-firered-cover.webp` foi fornecida pelo usuário e recortada sem as bordas.

**Dragon Ball Z: Buu’s Fury.** Os ícones WebP da pasta `assets/dbf-trophy-art` combinam retratos do jogo, extraídos por Omega e disponíveis no [Sprite Database](https://spritedatabase.net/file/21488), e desenhos pixel art de itens e locais feitos para o RetroProfiles. A capa `assets/covers/dragon-ball-z-buus-fury-cover.webp` foi fornecida pelo usuário.

Os jogos e personagens pertencem aos seus respectivos donos (Nintendo, Konami, Atari, 2K Games, Game Freak e outros). O RetroProfiles é um projeto de fã sem fins comerciais.
