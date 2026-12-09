let player;
let loopMonitor;
let isResetting = false;
const curtain = document.getElementById('transition-curtain');

function hideCaptions(target) {
  if (target && typeof target.unloadModule === 'function') {
    target.unloadModule('captions');
    target.unloadModule('cc');
  }
}

function showCurtain() {
  curtain.classList.remove('hidden');
}

function hideCurtain(delay = 3200) {
  setTimeout(() => {
    curtain.classList.add('hidden');
  }, delay);
}

function startLoopMonitor() {
  clearInterval(loopMonitor);
  loopMonitor = setInterval(() => {
    if (!player || typeof player.getDuration !== 'function' || isResetting) return;

    const duration = player.getDuration();
    const currentTime = player.getCurrentTime();

    // Fecha a cortina 3.5s antes do fim e reinicia o vídeo
    if (duration > 0 && currentTime >= duration - 3.5) {
      isResetting = true;
      showCurtain();
      setTimeout(() => {
        player.seekTo(0);
        player.playVideo();
        isResetting = false;
      }, 600);
    }
  }, 250);
}

function initPlayer() {
  player = new YT.Player('yt-player', {
    videoId: 'b8PUpLsGSN8',
    playerVars: {
      autoplay: 1,
      mute: 1,
      controls: 0,
      cc_load_policy: 0,
      disablekb: 1,
      fs: 0,
      rel: 0,
      iv_load_policy: 3,
      playsinline: 1
    },
    events: {
      onReady: (e) => {
        hideCaptions(e.target);
        e.target.playVideo();
      },
      onApiChange: (e) => {
        hideCaptions(e.target);
      },
      onStateChange: (e) => {
        if (e.data === YT.PlayerState.PLAYING) {
          hideCaptions(e.target);
          hideCurtain(4000); // Aguarda 3.5s para os controles do YouTube sumirem totalmente
          startLoopMonitor();
        }
      }
    }
  });
}

window.onYouTubeIframeAPIReady = initPlayer;
if (window.YT && window.YT.Player) {
  initPlayer();
}