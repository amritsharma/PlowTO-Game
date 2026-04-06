/* Sound handlers added by Dr James Freeman who was sad such a great reverse was a silent movie  */

var audioMuted = false;
var AUDIO_MUTE_STORAGE_KEY = "toronto-snow-route-v3-muted";
var getAudioMutedPreference = function() {
    try {
        return window.localStorage.getItem(AUDIO_MUTE_STORAGE_KEY) == "true";
    }
    catch (err) {
        return false;
    }
};
var emitAudioMuteEvent = function() {
    try {
        window.dispatchEvent(new CustomEvent("snowplow-audiochange"));
    }
    catch (err) {}
};
var isAudioMuted = function() {
    return audioMuted;
};
var setAudioMuted = function(muted) {
    audioMuted = !!muted;
    try {
        window.localStorage.setItem(AUDIO_MUTE_STORAGE_KEY, audioMuted ? "true" : "false");
    }
    catch (err) {}
    if (audio) {
        audio.silence(true);
    }
    emitAudioMuteEvent();
    return audioMuted;
};
var toggleAudioMuted = function() {
    return setAudioMuted(!audioMuted);
};

var audio = new preloadAudio();
audioMuted = getAudioMutedPreference();
emitAudioMuteEvent();

function audioTrack(url, volume) {
    var audio = new Audio(url);
    if (volume) audio.volume = volume;
    audio.load();
    var looping = false;
    this.play = function(noResetTime) {
        playSound(noResetTime);
    };
    this.startLoop = function(noResetTime) {
        if (looping) return;
        audio.addEventListener('ended', audioLoop);
        audioLoop(noResetTime);
        looping = true;
    };
    this.stopLoop = function(noResetTime) {
        try{ audio.removeEventListener('ended', audioLoop) } catch (e) {};
        audio.pause();
        if (!noResetTime) audio.currentTime = 0;
        looping = false;
    };
    this.isPlaying = function() {
        return !audio.paused;
    };
    this.isPaused = function() {
        return audio.paused;
    }; 
    this.stop = this.stopLoop;

    function audioLoop(noResetTime) {
        playSound(noResetTime);
    }
    function playSound(noResetTime) {
        if (audioMuted) {
            audio.pause();
            return;
        }
        // for really rapid sound repeat set noResetTime
        if(!audio.paused) {
            audio.pause();
            if (!noResetTime ) audio.currentTime = 0;
        }
        try{
            var playPromise = audio.play();
            if(playPromise) {
                playPromise.then(function(){}).catch(function(err){});
            }
        } 
        catch(err){ console.error(err) }
    }
}


function preloadAudio() {

    this.credit            = new audioTrack('sounds/credit.mp3', 0.16);
    this.coffeeBreakMusic  = new audioTrack('sounds/coffee-break-music.mp3', 0.12);
    this.die               = new audioTrack('sounds/miss.mp3', 0.2);
    this.ghostReturnToHome = new audioTrack('sounds/ghost-return-to-home.mp3', 0.12);
    this.eatingGhost       = new audioTrack('sounds/eating-ghost.mp3', 0.18);
    this.ghostTurnToBlue   = new audioTrack('sounds/ghost-turn-to-blue.mp3', 0.16);
    this.eatingFruit       = new audioTrack('sounds/eating-fruit.mp3', 0.16);
    this.ghostSpurtMove1   = new audioTrack('sounds/ghost-spurt-move-1.mp3', 0.08);
    this.ghostSpurtMove2   = new audioTrack('sounds/ghost-spurt-move-2.mp3', 0.08);
    this.ghostSpurtMove3   = new audioTrack('sounds/ghost-spurt-move-3.mp3', 0.08);
    this.ghostSpurtMove4   = new audioTrack('sounds/ghost-spurt-move-4.mp3', 0.08);
    this.ghostNormalMove   = new audioTrack('sounds/ghost-normal-move.mp3', 0.07);
    this.extend            = new audioTrack('sounds/extend.mp3', 0.16);
    this.eating            = new audioTrack('sounds/eating.mp3', 0.14);
    this.startMusic        = new audioTrack('sounds/start-music.mp3', 0.16);

    this.ghostReset = function(noResetTime) {
        for (var s in this) {
            if (s == 'silence' || s == 'ghostReset' ) return;
            if (s.match(/^ghost/)) this[s].stopLoop(noResetTime);
        }
    };

    this.silence = function(noResetTime) {
        for (var s in this) {
            if (s == 'silence' || s == 'ghostReset' ) return;
            this[s].stopLoop(noResetTime);
        }
    }
}
