# Player de Vídeo OOHplei para YouTube

Player de vídeo em tela cheia desenvolvido para mídia Out of Home (OOH) utilizando a YouTube IFrame Player API, com reprodução automática, loop contínuo sem interrupções visuais e cortina de transição para mascarar os controles nativos do YouTube.

## Funcionalidades

- **Tela cheia responsiva (cover)**: O `iframe` do YouTube é dimensionado para cobrir 100% da viewport (`130vw` / `130vh` mínimos) sem barras pretas e sem interação do usuário (`pointer-events: none`).
- **Autoplay silencioso**: Inicia automaticamente com áudio mutado (`autoplay: 1`, `mute: 1`, `playsinline: 1`) e sem controles, legendas ou anotações (`controls: 0`, `cc_load_policy: 0`, `iv_load_policy: 3`, `disablekb: 1`, `fs: 0`, `rel: 0`).
- **Cortina de transição (`#transition-curtain`)**: Sobreposição preta com o logotipo da OOHplei (`opacity` com transição de `0.6s ease`) que oculta o carregamento inicial e o desaparecimento dos controles do YouTube (aguarda `4000ms` após `PLAYING` antes de revelar o vídeo).
- **Loop contínuo monitorado**: Um intervalo de `250ms` verifica o tempo atual do vídeo; `3.5s` antes do término, a cortina é fechada, o vídeo retorna para `0s` (`seekTo(0)`) após `600ms` e volta a reproduzir automaticamente.
- **Remoção de legendas**: Descarrega explicitamente os módulos `captions` e `cc` nos eventos `onReady`, `onApiChange` e `onStateChange`.

## Estrutura do Projeto

- [`index.html`](index.html): Estrutura HTML com o container `.video-wrapper`, o elemento `#yt-player`, a cortina `#transition-curtain` e o carregamento da YouTube IFrame API.
- [`style.css`](style.css): Estilos de tela cheia, centralização/escala do `iframe` e animação de opacidade da cortina.
- [`script.js`](script.js): Inicialização do `YT.Player`, controle da cortina de transição, remoção de legendas e monitoramento de loop.

## Configuração

Para alterar o vídeo exibido, edite o parâmetro `videoId` em [`script.js`](script.js):

```js
player = new YT.Player('yt-player', {
  videoId: 'b8PUpLsGSN8',
  ...
});
```

Para substituir o logotipo da cortina de transição, altere o atributo `src` da tag `<img>` dentro de `#transition-curtain` em [`index.html`](index.html).
