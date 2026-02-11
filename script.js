// criando as váriaveis
const play = document.getElementById('play');
const song = document.getElementById('musica');
const songName = document.getElementById('song-name');
const bandName = document.getElementById('band-name');
const capa = document.getElementById('capa');
const previous = document.getElementById('previous');
const next = document.getElementById('next');
const barra = document.getElementById("current-progress");
const progressContainer = document.getElementById("progress-container");
const shuffleButton = document.getElementById("shuffle");
const repeatButton = document.getElementById("repeat");
const likeButton = document.getElementById("like");
const volumeup = document.getElementById("volumeup");
const volumedown = document.getElementById("volumedown");


// "objetos" das músicas
const NovemberRain = {
    songName: 'November Rain',
    bandName: 'Guns N\' Roses',
    file: 'november'
};


const WonderWall = {
    songName: 'Wonderwall',
    bandName: 'Oasis',
    file: 'wonderwall'
};

const NeverStay = {
    songName: 'Never Stay',
    bandName: 'Ghost//Signal',
    file: 'neverstay'
};

const Iris = {
    songName: 'Iris',
    bandName: 'The Goo Goo Dolls',
    file: 'iris'
};

// criando a playlist
const playlist = [NovemberRain, WonderWall, NeverStay, Iris];
let playlistSorteada = [...playlist];
let index = 0;


song.volume = 0.1; //musica inicando com volume baixo

// variáveis dos botões iniciando como false e podendo ser alteradas para true quando clicados
let isPlaying = false;
let isShuffle = false;
let isRepeat = false;
let isLiked = false;


// funções dos botões
function playSong(){
    play.querySelector('.bi').classList.remove('bi-play-circle-fill');
    play.querySelector('.bi').classList.add('bi-pause-circle-fill');
    song.play();
    isPlaying = true;
}

function pauseSong(){
    play.querySelector('.bi').classList.remove('bi-pause-circle-fill');
    play.querySelector('.bi').classList.add('bi-play-circle-fill');
    song.pause();
    isPlaying = false;
}

function PlayOrPause(){
    if(isPlaying){
        pauseSong();
    } else {
        playSong();
    }
}

function IniciarMusica(){
    capa.src = `images/${playlistSorteada[index].file}.jpg`;
    song.src = `songs/${playlistSorteada[index].file}.mp3`;
    songName.innerText = playlistSorteada[index].songName;
    bandName.innerText = playlistSorteada[index].bandName;
}

function VoltarMusica(){
    if(index === 0){
        index = playlistSorteada.length - 1;
    }
    else{
        index--;
    }
    IniciarMusica();
    playSong();
}

function ProximaMusica(){
    if(index === playlistSorteada.length -1){
        index = 0;
    }
    else{
        index++;
    }
    IniciarMusica();
    playSong();
}

function BarraDeProgresso(){
    const barWidth = (song.currentTime / song.duration) * 100;
    barra.style.setProperty('--progress', `${barWidth}%`);
}

function timeEdit(event){
    const width = progressContainer.clientWidth;
    const clickPosition = event.offsetX;
    const timeEdit = (clickPosition / width) * song.duration;
    song.currentTime = timeEdit;
}

function embaralharMusica(preShuffleArray){
    const size = preShuffleArray.length;
    let currentIndex = size - 1;
    while(currentIndex > 0){
        let randomIndex = Math.floor(Math.random() * size);
        let aux = preShuffleArray[currentIndex];
        preShuffleArray[currentIndex] = preShuffleArray[randomIndex];
        preShuffleArray[randomIndex] = aux;
        currentIndex--;
    }
}

function embaralharMusicaTrue(){
    if(isShuffle === false){
        isShuffle = true;
        embaralharMusica(playlistSorteada);
        shuffleButton.classList.add('button-active');
    }
    else{
        isShuffle = false;
        playlistSorteada = [...playlist];
        shuffleButton.classList.remove('button-active');
    }
}

function repetirMusica(){
    if(isRepeat === false){
        isRepeat = true;
        repeatButton.classList.add('button-active');
    }
    else{
        isRepeat = false;
        repeatButton.classList.remove('button-active');
    }
}

function nextOrRepeat(){
    if(isRepeat === false){
        ProximaMusica();
    }
    else{
        playSong();
    }
}

function likeSong(){
    if(isLiked == false){
    likeButton.querySelector('.bi').classList.remove('bi-heart');
    likeButton.querySelector('.bi').classList.add('bi-heart-fill');
    likeButton.classList.add('likebutton-active');
    }
}

function aumentarVolume(){
    if(song.volume < 0.2){
        song.volume += 0.1;
    }
}

function diminuirVolume(){
    song.volume -= 0.045;
}

IniciarMusica();

// eventos dos botões (fazendo eles funcionarem)
play.addEventListener('click', PlayOrPause);
previous.addEventListener('click', VoltarMusica);
next.addEventListener('click', ProximaMusica);
song.addEventListener('timeupdate', BarraDeProgresso);
song.addEventListener('ended', nextOrRepeat);
progressContainer.addEventListener('click', timeEdit);
shuffleButton.addEventListener('click', embaralharMusicaTrue);
repeatButton.addEventListener('click', repetirMusica);
likeButton.addEventListener('click', likeSong);
volumeup.addEventListener('click', aumentarVolume);
volumedown.addEventListener('click', diminuirVolume);