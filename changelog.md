# Changelog

Todas as alterações notáveis neste projeto serão documentadas neste arquivo.

O formato é baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/) e este projeto adere ao [Versionamento Semântico (SemVer)](https://semver.org/lang/pt-BR/).

## [1.0.0] - 2026-12-09

### Adicionado
- Estrutura inicial do player OOH em tela cheia em `index.html` com container `#yt-player` e cortina de transição `#transition-curtain`.
- Estilização em `style.css` para cobertura total da viewport, bloqueio de eventos de ponteiro no `iframe` e transição suave de opacidade (`0.6s ease`) na cortina.
- Integração com a YouTube IFrame Player API em `script.js` com autoplay mutado, desativação de controles/legendas (`captions` e `cc`) e monitoramento de loop contínuo (`3.5s` antes do fim do vídeo).
- Documentação inicial em `readme.md` e regras do projeto para assistentes de IA em `.agents`, `.claude`, `.cursor` e `.windsurf`.
