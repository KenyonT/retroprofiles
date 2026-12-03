# RetroProfiles

Perfil de troféus para jogos retrô, no estilo PlayStation. Marque as conquistas de cada jogo, acompanhe a platina, siga guias com roadmap e checklists e sincronize o progresso entre dispositivos. Um overlay para OBS mostra um popup de troféu por cima do jogo enquanto você joga pela placa de captura.

**Site:** https://kenyont.github.io/retroprofiles/

## Sumário

- [Estrutura do repositório](#estrutura-do-repositório)
- [Overlay de conquistas para OBS](#overlay-de-conquistas-para-obs)
- [Detecção automática de troféus (beta)](#detecção-automática-de-troféus-beta)
- [Login e sincronização](#login-e-sincronização)
- [Configuração do Firebase](#configuração-do-firebase)
- [Como contribuir](#como-contribuir)
- [Notas dos guias e créditos](docs/jogos.md)

## Estrutura do repositório

```
retroprofiles/
├── index.html              # o site: perfil, lista de jogos, guias e menu da conta
├── overlay.html            # popup de troféu para o OBS (fonte Navegador)
├── detector.html           # detecção automática de troféus pela imagem da captura (beta)
├── js/
│   ├── firebase-config.js  # configuração pública do projeto Firebase
│   ├── account-sync.js     # login e sincronização com o Firestore
│   └── games/              # um arquivo por jogo: troféus, roadmap, checklists, vídeos
├── docs/
│   └── jogos.md            # notas dos guias e créditos das artes
└── assets/
    ├── favicon.svg
    ├── banners/            # banners do perfil
    ├── covers/             # capas dos jogos
    └── <sigla>-trophy-art/ # ícones dos troféus de cada jogo
```

O site é estático e é publicado pelo GitHub Pages a partir da branch `main`. `index.html` e `overlay.html` ficam na raiz porque são as páginas abertas pelo navegador. Os caminhos das artes (`assets/...`) são relativos à página, não ao arquivo JS.

Cada arquivo de jogo define os troféus bilíngues (português e inglês), o roadmap, os checklists e os vídeos do guia. A platina é sempre recalculada sobre a lista de troféus do jogo.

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

## Detecção automática de troféus (beta)

O `detector.html` marca troféus sozinho olhando a imagem da placa de captura. No OBS, clique em **Iniciar câmera virtual**. Depois abra `detector.html` no navegador do PC, entre na conta, escolha **OBS Virtual Camera** e clique em **Start**. A aba pode ficar aberta atrás das outras janelas. Quando a página reconhece uma conquista, ela marca o troféu na conta e o overlay do OBS mostra o popup.

Por enquanto só funciona com Dragon Ball Z: Sagas. Todos os menus e a tela de resultados do jogo são um painel verde escuro emoldurado por duas linhas finas de verde vivo, uma perto do topo e outra perto da base. A página procura essas duas linhas em cada quadro. As fases de grama são tão verdes quanto os menus, mas nunca têm as linhas. Quando o painel aparece, a página lê o texto branco dele com OCR ([tesseract.js](https://github.com/naptha/tesseract.js)).

A tela de resultados do fim de cada fase mostra o nome da fase, o personagem (ou os dois, no cooperativo) e as estatísticas:

- nome da fase → troféu daquela fase (as 19 fases da história);
- dois personagens no resultado → Melhor em Dupla;
- personagem → Broly, Bardock e Velhos Amigos (Kuririn, Tenshinhan e Yamcha, guardados em `rp-detector-dbz-v1`);
- fase 2 ou 4 concluída → Desejo Realizado (as sete Esferas do Dragão são obrigatórias nessas fases);
- **Pendulum** selecionado no menu principal, ou resultado depois de a história estar completa → Sala do Pêndulo.

A tela de resultados só conta se tiver o bloco de estatísticas (Enemies Defeated, Melee Ratio…), porque a seleção de saga também mostra nomes de fases. O modo escolhido no menu fica em `detector-flow`, só neste navegador. Corporação Cápsula continua manual: as Health Capsules e Ki Capsules do resultado são itens de vida e de ki, não cápsulas de melhoria.

As regras foram calibradas com quadros reais de longplays de GameCube (4:3 com faixas pretas) e de PS2 (esticado em 16:9), incluindo o cooperativo. Os outros troféus continuam manuais. O botão **Test with a screenshot…** testa a leitura com um print, sem câmera. Um jogo novo precisa das próprias regras: qual tela indica a conquista e como o texto vira troféu (veja o objeto `DBZ` no `detector.html`).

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
5. Registre as notas do guia e os créditos das artes em [`docs/jogos.md`](docs/jogos.md).

### Vídeos nos guias

Inclua um vídeo quando ele ajudar a encontrar colecionáveis, seguir uma rota difícil, resolver um puzzle ou executar uma luta. Coloque-o na seção do troféu a que se refere e confira se o conteúdo corresponde à versão do jogo. Prefira links com o tempo exato do trecho quando o vídeo cobrir mais de um objetivo.

Use o componente recolhível `guideVideo` do `index.html` para incorporar vídeos do YouTube com crédito e um link alternativo. Mantenha as instruções escritas e identifique spoilers no título do vídeo. O guia de Silent Hill 4 é um exemplo.

### Métricas dos guias

Cadastre dificuldade, número de campanhas e horas estimadas no objeto do jogo. Use `guideOverviewMetrics` no Overview e `guideMetricBadges` nas listas para que as cores sigam as faixas compartilhadas do RetroProfiles.
