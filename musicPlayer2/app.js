class Music {
    constructor(name, author, audio, musicLength, photo) {
        this.name = name;
        this.author = author;
        this.audio = audio;
        this.musicLength = musicLength;
        this.photo = photo;
    }
}
const exitButton = document.getElementById("exitButton");
const musicName = document.getElementById("musicName");
const musicPhoto = document.getElementById("musicPhoto");
const musicAuthor = document.getElementById("musicAuthor");
const musicLength = document.getElementById("musicLength");
const shuffleButton = document.getElementById("shuffleButton");
const previousButton = document.getElementById("previousButton");
const playButton = document.getElementById("playButton");
const pauseButton = document.getElementById("pauseButton");
const nextButton = document.getElementById("nextButton");
const repeatButton = document.getElementById("repeatButton");
const musicButtons = document.querySelectorAll(".music");
var slider = document.getElementById("myRange");
var output = document.getElementById("musicTime");

let actualSongId = 0;

const music1 = new Music("Oblivion Soundtrack", "- M83 - Oblivion (ft - Susanne Sundflor)", "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", 425, "https://images.unsplash.com/photo-1516864351034-bf734fd2c77e?q=80&w=841&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D");
const music2 = new Music("Supercell", "- Istvan Marik", "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", 344, "https://images.unsplash.com/photo-1620307813776-d11c11723100?q=80&w=912&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D");
const music3 = new Music("The Libery", "- Manuel", "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3", 302, "https://images.unsplash.com/photo-1730728923653-c86d644d5268?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D");
const music4 = new Music("Horatius", "- Lady Gaga", "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3", 353, "https://images.unsplash.com/photo-1581337204868-112ee221e61b?q=80&w=887&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D");
const music5 = new Music("Drug is fine", "- Masculini", "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3", 425, "https://images.unsplash.com/photo-1516864351034-bf734fd2c77e?q=80&w=841&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D");
const music6 = new Music("Crocodino", "- Istvan Marik", "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3", 344, "https://images.unsplash.com/photo-1620307813776-d11c11723100?q=80&w=912&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D");
const music7 = new Music("The milk", "- Cow", "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3", 302, "https://images.unsplash.com/photo-1730728923653-c86d644d5268?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D");
const music8 = new Music("Hand", "- Fingers", "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3", 353, "https://images.unsplash.com/photo-1581337204868-112ee221e61b?q=80&w=887&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D");

let audio = new Audio();

const musicArray = [music1, music2, music3, music4, music5, music6, music7];

musicName.innerHTML = musicArray[actualSongId].name;
musicPhoto.setAttribute("src", musicArray[actualSongId].photo);
audio.src = musicArray[actualSongId].audio;
musicAuthor.innerHTML = musicArray[actualSongId].author;
musicLength.innerHTML = formatTime(musicArray[actualSongId].musicLength);

playButton.addEventListener("click", () => {
    playButton.classList.add("hidden");
    pauseButton.classList.remove("hidden");
    musicPhoto.classList.add("bounce-animation");
    musicPhoto.classList.add("bounce");
    audio.play();
});

pauseButton.addEventListener("click", () => {
    playButton.classList.remove("hidden");
    pauseButton.classList.add("hidden");
    musicPhoto.classList.remove("bounce-animation");
    audio.pause();
});

nextButton.addEventListener("click", () => {
    nextMusic();
})

previousButton.addEventListener("click", () => {
    previousMusic();
})

exitButton.addEventListener("click", () => {
    alert("You can't go there!");
})

audio.addEventListener('timeupdate', () => {
    if (playButton.classList.contains('hidden')) {
        const progress = (audio.currentTime / audio.duration) * 100;
        output.textContent = `${formatTime(audio.currentTime)}`;
        musicLength.textContent = `${formatTime(musicArray[actualSongId].musicLength)}`;
        slider.value = progress;
    }
});

function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
}

function selectMusic(id) {
    audio.pause();
    actualSongId = id;
    setActualMusic();
}

function nextMusic() {
    audio.pause();
    if (actualSongId + 1 < musicArray.length) {
        actualSongId += 1;
    } else {
        actualSongId = 0;
    }
    setActualMusic();
}

function previousMusic() {
    audio.pause();
    if (actualSongId - 1 > -1) {
        actualSongId -= 1;
    } else {
        actualSongId = musicArray.length - 1;
    }
    setActualMusic();
}

function setActualMusic() {
    audio.src = musicArray[actualSongId].audio;
    if (playButton.classList.contains("hidden")) {
        audio.play();
    }
    musicName.innerHTML = musicArray[actualSongId].name;
    musicPhoto.setAttribute("src", musicArray[actualSongId].photo);
    musicAuthor.innerHTML = musicArray[actualSongId].author;
    musicLength.innerHTML = formatTime(audio.duration);
}

let html = "";
for (let i = 0; i < musicArray.length; i++) {
    html += `
        <li class="border-b border-black">
            <button class="w-[100%] flex justify-between music" id="${i}">
            <div class="mb-2">${musicArray[i].name}</div>
            <div class="mb-2">${formatTime(musicArray[i].musicLength)}</div>
            </button>
        </li>
    `;
}
document.getElementById("music-list").innerHTML = html;

document.getElementById("music-list").addEventListener("click", (e) => {
    if (e.target.closest(".music")) {
        const id = e.target.closest(".music").id;
        selectMusic(id);
    }
});