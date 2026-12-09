# Regras do Projeto: Player de Vídeo OOHplei para YouTube

## Visão Geral
Player de vídeo em tela cheia para mídia Out of Home (OOH) baseado na YouTube IFrame Player API, com autoplay mutado, loop contínuo sem controles visíveis e cortina de transição (`#transition-curtain`).

## Arquivos Principais
- `index.html`: Marcação do container `.video-wrapper`, `#yt-player` e `#transition-curtain`.
- `style.css`: Layout fullscreen (`100vw` x `100vh`), escala do `iframe` (`min-width: 130vw`, `min-height: 130vh`, `pointer-events: none`) e transição da cortina (`opacity 0.6s ease`).
- `script.js`: Inicialização do `YT.Player`, descarregamento de legendas (`captions` e `cc`), temporização da cortina (`4000ms` após `PLAYING`) e monitor de loop (`250ms` checando `duration - 3.5`).

## Convenções
- Manter compatibilidade com CodePen (sem build local ou dependências externas além da YouTube IFrame API).
- Registrar toda alteração relevante em `changelog.md` seguindo o padrão de Versionamento Semântico (SemVer).
