class Media {
    constructor(title) {
        this.title = title;
    }
    play() {
        return `Playing media: ${this.title}`;
    }
}

class Song extends Media {
    constructor(title, artist) {
        super(title);
        this.artist = artist;
    }
    play() {
        return `♪ Playing "${this.title}" by ${this.artist}`;
    }
}

class Podcast extends Media {
    constructor(title, host) {
        super(title);
        this.host = host;
    }
    play() {
        return `🎙️ Playing podcast "${this.title}" hosted by ${this.host}`;
    }
}

const playlist = [
    new Song("Thriller", "Michael Jackson"),
    new Podcast("CodeNewbie", "Saron Yitbarek"),
    new Media("voice-memo.mp3")
];

playlist.forEach(item => {
    console.log(item.play());
});