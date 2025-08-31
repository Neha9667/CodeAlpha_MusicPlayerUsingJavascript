document.addEventListener("DOMContentLoaded", () => {
  const audio = document.getElementById("audio");
  const playBtn = document.getElementById("play");
  const prevBtn = document.getElementById("prev");
  const nextBtn = document.getElementById("next");
  const progressContainer = document.querySelector(".progress-container");
  const progress = document.getElementById("progress");
  const title = document.getElementById("title");
  const artist = document.getElementById("artist");
  const cover = document.getElementById("cover");
  const currentTimeEl = document.getElementById("current-time");
  const durationEl = document.getElementById("duration");
  const volumeSlider = document.getElementById("volume-slider");
  const playlistEl = document.getElementById("playlist");
  const autoplayCheckbox = document.getElementById("autoplay");

  // Song data
  const songs = [
    {
      title: "Teri Mitti",
      artist: "B Praak",
      src: "music/song1.mp3",
      cover: "images/coverPage.jpg",
    },
    {
      title: "Maurya Re",
      artist: "Shankar Mahadevan",
      src: "music/song2.mp3",
      cover: "images/coverPage.jpg",
    },
    {
      title: "Kuch Kuch Hota Hai",
      artist: "Udit Narayan, Alka Yagnik",
      src: "music/song3.mp3",
      cover: "images/coverPage.jpg",
    },
  ];

  let songIndex = 0;
  let isPlaying = false;

  // Load song
  function loadSong(song) {
    title.textContent = song.title;
    artist.textContent = song.artist;
    audio.src = song.src;
    cover.src = song.cover;
  }

  // Play song
  function playSong() {
    isPlaying = true;
    audio.play();
    playBtn.querySelector("i.fas").classList.remove("fa-play");
    playBtn.querySelector("i.fas").classList.add("fa-pause");
    cover.classList.add("playing");
  }

  // Pause song
  function pauseSong() {
    isPlaying = false;
    audio.pause();
    playBtn.querySelector("i.fas").classList.remove("fa-pause");
    playBtn.querySelector("i.fas").classList.add("fa-play");
    cover.classList.remove("playing");
  }

  // Previous song
  function prevSong() {
    songIndex = (songIndex - 1 + songs.length) % songs.length;
    loadSong(songs[songIndex]);
    playSong();
    highlightActiveSong();
  }

  // Next song
  function nextSong() {
    songIndex = (songIndex + 1) % songs.length;
    loadSong(songs[songIndex]);
    playSong();
    highlightActiveSong();
  }

  // Update progress bar
  function updateProgress(e) {
    const { duration, currentTime } = e.srcElement;
    const progressPercent = (currentTime / duration) * 100;
    progress.style.width = `${progressPercent}%`;

    // Update time display
    const min = Math.floor(currentTime / 60);
    const sec = Math.floor(currentTime % 60);
    currentTimeEl.textContent = `${min}:${sec < 10 ? "0" : ""}${sec}`;

    const totalMin = Math.floor(duration / 60);
    const totalSec = Math.floor(duration % 60);
    durationEl.textContent = `${totalMin}:${
      totalSec < 10 ? "0" : ""
    }${totalSec}`;
  }

  // Set progress bar
  function setProgress(e) {
    const width = this.clientWidth;
    const clickX = e.offsetX;
    const duration = audio.duration;
    audio.currentTime = (clickX / width) * duration;
  }

  // Set volume
  function setVolume() {
    audio.volume = volumeSlider.value;
  }

  // Populate playlist
  function createPlaylist() {
    songs.forEach((song, index) => {
      const li = document.createElement("li");
      li.textContent = `${song.title} - ${song.artist}`;
      li.setAttribute("data-index", index);
      if (index === songIndex) {
        li.classList.add("active");
      }
      li.addEventListener("click", () => {
        songIndex = index;
        loadSong(songs[songIndex]);
        playSong();
        highlightActiveSong();
      });
      playlistEl.appendChild(li);
    });
  }

  // Highlight active song in playlist
  function highlightActiveSong() {
    const playlistItems = document.querySelectorAll("#playlist li");
    playlistItems.forEach((item) => item.classList.remove("active"));
    playlistItems[songIndex].classList.add("active");
  }

  // Event listeners
  playBtn.addEventListener("click", () => {
    if (isPlaying) {
      pauseSong();
    } else {
      playSong();
    }
  });

  prevBtn.addEventListener("click", prevSong);
  nextBtn.addEventListener("click", nextSong);

  audio.addEventListener("timeupdate", updateProgress);
  audio.addEventListener("ended", () => {
    if (autoplayCheckbox.checked) {
      nextSong();
    } else {
      pauseSong();
    }
  });

  progressContainer.addEventListener("click", setProgress);
  volumeSlider.addEventListener("input", setVolume);

  // Initial load
  loadSong(songs[songIndex]);
  createPlaylist();
});
