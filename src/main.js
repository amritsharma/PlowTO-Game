//////////////////////////////////////////////////////////////////////////////////////
// Entry Point

window.addEventListener("load", function() {
    loadHighScores();
    initRenderer();
    atlas.create();
    initSwipe();
    gameMode = GAME_COOKIE;
    practiceMode = false;
    turboMode = false;
    newGameState.setStartLevel(1);
    switchState(newGameState);
    executive.init();
});
