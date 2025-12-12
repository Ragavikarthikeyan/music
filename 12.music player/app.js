// ---------- Songs ----------
const songs = [
    { title: "Pop Vibes", src: "rock.mp3", img: "pop.jpg" },
    { title: "Rock Anthem", src: "pop.mp3", img: "rock.png" },
    { title: "Jazz Night", src: "jazz.mp3", img: "jazz.png" }
];

let currentIndex = 0;
let isPlaying = false;
let shuffle = false;

// ---------- DOM Elements ----------
const audio = document.querySelector("#audio");
const playBtn = document.querySelector("#play");
const nextBtn = document.querySelector("#next");
const prevBtn = document.querySelector("#prev");
const trackTitle = document.querySelector("#track-title");
const trackImg = document.querySelector("#track-img");
const seekBar = document.querySelector(".seek-bar");
const progress = document.querySelector(".progress");
const volumeControl = document.querySelector("#volume");
const shuffleBtn = document.querySelector("#shuffle");
const playlistDiv = document.querySelector(".playlist");

// ---------- Load Track ----------
function loadTrack(index){
    if(!audio) return;
    const track = songs[index];
    audio.src = track.src;
    if(trackTitle) trackTitle.textContent = track.title;
    if(trackImg) trackImg.src = track.img;
}

// ---------- Play / Pause ----------
function playPause(){
    if(!audio) return;
    if(isPlaying){
        audio.pause();
    }else{
        audio.play();
    }
}
if(audio){
    audio.onplay = () => { isPlaying = true; if(playBtn) playBtn.textContent = "⏸"; }
    audio.onpause = () => { isPlaying = false; if(playBtn) playBtn.textContent = "▶"; }

    audio.ontimeupdate = () => {
        if(!progress) return;
        const percent = (audio.currentTime / audio.duration) * 100;
        progress.style.width = percent + "%";
    }
}

// ---------- Next / Previous ----------
function nextTrack(){
    if(shuffle){
        currentIndex = Math.floor(Math.random() * songs.length);
    }else{
        currentIndex = (currentIndex + 1) % songs.length;
    }
    loadTrack(currentIndex);
    if(audio) audio.play();
}

function prevTrack(){
    currentIndex = (currentIndex - 1 + songs.length) % songs.length;
    loadTrack(currentIndex);
    if(audio) audio.play();
}

// ---------- Seek Bar ----------
if(seekBar && audio){
    seekBar.onclick = (e) => {
        const width = seekBar.clientWidth;
        const offsetX = e.offsetX;
        const duration = audio.duration;
        audio.currentTime = (offsetX / width) * duration;
    }
}

// ---------- Volume ----------
if(volumeControl && audio){
    volumeControl.oninput = (e) => { audio.volume = e.target.value; }
}

// ---------- Shuffle ----------
if(shuffleBtn){
    shuffleBtn.onclick = () => { 
        shuffle = !shuffle; 
        shuffleBtn.style.background = shuffle ? "#009fd3" : "#00c3ff";
    }
}

// ---------- Playlist ----------
if(playlistDiv){
    songs.forEach((song,index)=>{
        const div = document.createElement("div");
        div.innerHTML = `<img src="${song.img}"><span>${song.title}</span>`;
        div.onclick = () => { currentIndex = index; loadTrack(currentIndex); if(audio) audio.play(); }
        playlistDiv.appendChild(div);
    })
}

// ---------- Initial Load ----------
loadTrack(currentIndex);

// ---------- Bind Controls ----------
if(playBtn) playBtn.onclick = playPause;
if(nextBtn) nextBtn.onclick = nextTrack;
if(prevBtn) prevBtn.onclick = prevTrack;
