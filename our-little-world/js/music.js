(() => {
  const tracks = [
    // МОЙ ПЛЕЙЛИСТ — положи файлы в music/mine/
    { artist:"cupsize", title:"Вирус", src:"music/mine/virus.mp3", owner:"mine" },
    { artist:"gone.fludd", title:"boys dont cry", src:"music/mine/boys-dont-cry.mp3", owner:"mine" },
    { artist:"madk1d", title:"последним летом", src:"music/mine/poslednim-letom.mp3", owner:"mine" },
    { artist:"kai angel", title:"BABYLON", src:"music/mine/babylon.mp3", owner:"mine" },
    { artist:"ooes", title:"вместе", src:"music/mine/vmeste.mp3", owner:"mine" },
    { artist:"пошлая молли", title:"контракт", src:"music/mine/kontrakt.mp3", owner:"mine" },
    { artist:"тёмны принц", title:"after all", src:"music/mine/after-all.mp3", owner:"mine" },
    { artist:"кишлак", title:"холодно", src:"music/mine/holodno.mp3", owner:"mine" },

    // ЕЁ ПЛЕЙЛИСТ — положи файлы в music/hers/
    { artist:"Sandra", title:"In the Heat of the Night", src:"music/hers/in-the-heat-of-the-night.mp3", owner:"hers" },
    { artist:"Oxxximiron & LSP", title:"Безумие", src:"music/hers/bezumie.mp3", owner:"hers" },
    { artist:"СМН", title:"Я не умею улыбаться", src:"music/hers/ya-ne-umeyu-ulybatsya.mp3", owner:"hers" },
    { artist:"Alx Beats", title:"Every Single Time", src:"music/hers/every-single-time.mp3", owner:"hers" },
    { artist:"Elusin", title:"Highway", src:"music/hers/highway.mp3", owner:"hers" },
    { artist:"4n Way", title:"Снова Заново", src:"music/hers/snova-zanovo.mp3", owner:"hers" },
    { artist:"Da Africa Deep, Kali Mija", title:"Personal", src:"music/hers/personal.mp3", owner:"hers" },
    { artist:"nttrl", title:"Металл", src:"music/hers/metall.mp3", owner:"hers" },
    { artist:"TGC, Embody", title:"Dreamers (Embody Remix)", src:"music/hers/dreamers-embody-remix.mp3", owner:"hers" },
    { artist:"BASS MUSIC", title:"DK - Любовь", src:"music/hers/dk-lyubov.mp3", owner:"hers" },
    { artist:"NEMIGA", title:"Рукава", src:"music/hers/rukava.mp3", owner:"hers" }
  ];

  const audio = document.getElementById("musicAudio");
  const list = document.getElementById("musicList");
  const nowPlaying = document.getElementById("musicNowPlaying");
  let mode = "mine";
  let currentIndex = -1;

  function render() {
    const visible = tracks.map((track, index) => ({...track, index}))
      .filter(track => track.owner === mode);

    list.innerHTML = visible.map(track => `
      <div class="music-track ${track.index === currentIndex ? "playing" : ""}">
        <span class="track-number">${String(visible.indexOf(track)+1).padStart(2,"0")}</span>
        <div class="track-info">
          <strong>${escapeHTML(track.title)}</strong>
          <small>${escapeHTML(track.artist)}</small>
        </div>
        <button class="track-play" type="button" data-track="${track.index}" aria-label="Играть ${escapeHTML(track.title)}">▶</button>
      </div>
    `).join("");
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
      "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#039;"
    }[char]));
  }

  function play(index) {
    const track = tracks[index];
    if (!track) return;
    currentIndex = index;
    audio.src = track.src;
    nowPlaying.textContent = `${track.artist} — ${track.title} ♡`;
    render();
    audio.play().catch(() => {
      nowPlaying.textContent = `Не удалось запустить файл: ${track.src}`;
    });
  }

  list.addEventListener("click", event => {
    const button = event.target.closest("[data-track]");
    if (button) play(Number(button.dataset.track));
  });

  function switchPlaylist(nextMode) {
    mode = nextMode;
    currentIndex = -1;
    audio.pause();
    audio.removeAttribute("src");
    audio.load();
    nowPlaying.textContent = mode === "mine" ? "Мой плейлист 🎧" : "Её плейлист 🎀";
    document.getElementById("myMusicTab").classList.toggle("active", mode === "mine");
    document.getElementById("herMusicTab").classList.toggle("active", mode === "hers");
    render();
  }

  document.getElementById("myMusicTab").addEventListener("click", () => switchPlaylist("mine"));
  document.getElementById("herMusicTab").addEventListener("click", () => switchPlaylist("hers"));

  function move(step) {
    const available = tracks.map((track, index) => ({...track, index}))
      .filter(track => track.owner === mode);
    if (!available.length) return;
    let position = available.findIndex(track => track.index === currentIndex);
    position = position < 0 ? 0 : (position + step + available.length) % available.length;
    play(available[position].index);
  }

  audio.addEventListener("ended", () => move(1));
  render();
})();
