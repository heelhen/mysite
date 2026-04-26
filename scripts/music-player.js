let player

function onYouTubeIframeAPIReady() {
  initMusicPlayer();
}

function initMusicPlayer() {
    player = new YT.Player('player', {
        height: '360',
        width: '640',
        playerVars: {

            autoplay: 0,
            controls: 0,
            modestbranding: 1,
            rel: 0,
            disablekb: 1
        },
        events: {
            'onReady': onPlayerReady,
            'onStateChange': onPlayerStateChange
        }
    });
}

function onPlayerReady(event) {
    
    // Cue the playlist
    player.cuePlaylist({
        listType: 'playlist',
        list: 'PLBYOZ8ItqOCVQF4xhBhomH0EeRkiR5-gR',
        index: 0,
        suggestedQuality: 'large'
    });
    
    // Stop auto-play
    player.stopVideo();
    
    setupPlayerControls();
    
    // Update title/artist after playlist loads
    setTimeout(() => {
        updateTitleAndArtist();
    }, 500);
}

function onPlayerStateChange(event) {
    // Update title when video changes (state 1 = playing)
    if (event.data === 1) {
        updateTitleAndArtist();
        // Start updating playtime when playing
        startPlaytimeUpdate();
    } else if (event.data === 2) {
        // Paused
        stopPlaytimeUpdate();
    } else if (event.data === 0) {
        // Video ended
        stopPlaytimeUpdate();
    }
}

function updateTitleAndArtist() {
    const videoData = player.getVideoData();
    const titleElement = document.getElementById('music-title');
    const artistElement = document.getElementById('music-artist');
    
    if (videoData && videoData.title) {
        const titleText = videoData.title;
        const parts = titleText.split(' - ');
        
        if (parts.length > 1) {
            // Assume format: "Artist - Song Name"
            artistElement.textContent = parts[0].trim();
            titleElement.textContent = parts[1].trim();
        } else {
            // No dash found, use full title as song name
            titleElement.textContent = titleText;
            artistElement.textContent = 'Unknown Artist';
        }
    }
}

let playtimeInterval;

function updatePlaytime() {
    if (!player) return;
    
    const currentTime = player.getCurrentTime();
    const duration = player.getDuration();
    
    const currentElement = document.getElementById('current-time');
    const durationElement = document.getElementById('total-duration');
    
    if (currentElement) {
        currentElement.textContent = formatTime(currentTime);
    }
    if (durationElement) {
        durationElement.textContent = formatTime(duration);
    }
    
    // Update progress bar
    const progressElement = document.getElementById('progress');
    if (progressElement && duration > 0) {
        const percentage = (currentTime / duration) * 100;
        progressElement.style.width = percentage + '%';
    }
}

function startPlaytimeUpdate() {
    stopPlaytimeUpdate();
    playtimeInterval = setInterval(updatePlaytime, 100);
}

function stopPlaytimeUpdate() {
    if (playtimeInterval) {
        clearInterval(playtimeInterval);
        playtimeInterval = null;
    }
}

function formatTime(seconds) {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}


function setupPlayerControls() {
    console.log('[Music Player] Setting up controls...');
    const playButton = document.getElementById('play');
    const pauseButton = document.getElementById('pause');
    const prevButton = document.getElementById('prev');
    const nextButton = document.getElementById('next');

    console.log('[Music Player] Button elements found:', {
        play: playButton,
        pause: pauseButton,
        prev: prevButton,
        next: nextButton
    });

    playButton?.addEventListener('click', () => {

        if (player) {
            const currentIndex = player.getPlaylistIndex() || 0;

            player.playVideoAt(currentIndex);
            
            // For playlists, need to call playVideo() after playVideoAt()
            setTimeout(() => {
                player.playVideo();
                updateTitleAndArtist();
                updatePlaytime();
                startPlaytimeUpdate();
            }, 100);
        } else {
            console.error('[Music Player] Player not available');
        }
    });

    pauseButton?.addEventListener('click', () => {
        if (player && typeof player.pauseVideo === 'function') {
            player.pauseVideo();
            stopPlaytimeUpdate();
        } else {
            console.error('[Music Player] Cannot call pauseVideo - player not ready');
        }
    });

    prevButton?.addEventListener('click', () => {
        if (player && typeof player.previousVideo === 'function') {
            player.previousVideo();
        } else {
            console.error('[Music Player] Cannot call previousVideo - not available');
        }
    });

    nextButton?.addEventListener('click', () => {
        if (player && typeof player.nextVideo === 'function') {
            player.nextVideo();
        } else {
            setTimeout(() => {
                updateTitleAndArtist();
            }, 100);
            console.error('[Music Player] Cannot call nextVideo - not available');
        }
    });

    console.log('[Music Player] Controls set up complete');
}

function loadPlaylist(id) {
    if (player && typeof player.cuePlaylist === 'function') {
        player.cuePlaylist({
            listType: 'playlist',
            list: id,
            index: 0,
            startSeconds: 0,
            suggestedQuality: 'large'
        });
    }
}

