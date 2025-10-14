// Lista de músicas
const songs = [
    {
        title: "Dom Casmurro - Capítulo 1",
        author: "Machado de Assis",
        cover: "./imagens/dom-casmurro.jpeg",
        audio: "./audios/1.mp3"
    },
    {
        title: "Dom Casmurro - Capítulo 2",
        author: "Machado de Assis",
        cover: "./imagens/dom-casmurro.jpeg",
        audio: "./audios/2.mp3"
    },
    {
        title: "Dom Casmurro - Capítulo 3",
        author: "Machado de Assis",
        cover: "./imagens/dom-casmurro.jpeg",
        audio: "./audios/3.mp3"
    }
];

let currentSong = 0;

const audio = document.getElementById('audio');
const cover = document.getElementById('cover');
const title = document.getElementById('title');
const author = document.getElementById('author');
const playBtn = document.getElementById('play');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');

function loadSong(songIndex) {
    const song = songs[songIndex];
    title.textContent = song.title;
    author.textContent = song.author;
    cover.src = song.cover;
    audio.src = song.audio;
}

function playPauseSong() {
    if (audio.paused) {
        audio.play();
        playBtn.classList.replace('fa-play', 'fa-pause');
    } else {
        audio.pause();
        playBtn.classList.replace('fa-pause', 'fa-play');
    }
}

function nextSong() {
    currentSong = (currentSong + 1) % songs.length;
    loadSong(currentSong);
    audio.play();
    playBtn.classList.replace('fa-play', 'fa-pause');
}

function prevSong() {
    currentSong = (currentSong - 1 + songs.length) % songs.length;
    loadSong(currentSong);
    audio.play();
    playBtn.classList.replace('fa-play', 'fa-pause');
}

playBtn.addEventListener('click', playPauseSong);
nextBtn.addEventListener('click', nextSong);
prevBtn.addEventListener('click', prevSong);

loadSong(currentSong);
