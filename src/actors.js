//////////////////////////////////////////////////////////////////////////////////////
// create all the actors

var blinky = new Ghost();
blinky.name = "blinky";
blinky.color = TORONTO_THEME.fleet[0].color;
blinky.pathColor = "rgba(243,247,251,0.85)";
blinky.isVisible = true;

var pinky = new Ghost();
pinky.name = "pinky";
pinky.color = TORONTO_THEME.fleet[1].color;
pinky.pathColor = "rgba(239,90,80,0.85)";
pinky.isVisible = true;

var inky = new Ghost();
inky.name = "inky";
inky.color = TORONTO_THEME.fleet[2].color;
inky.pathColor = "rgba(79,159,255,0.85)";
inky.isVisible = true;

var clyde = new Ghost();
clyde.name = "clyde";
clyde.color = TORONTO_THEME.fleet[3].color;
clyde.pathColor = "rgba(255,156,63,0.85)";
clyde.isVisible = true;

var pacman = new Player();
pacman.name = "pacman";
pacman.color = TORONTO_THEME.colors.body;
pacman.pathColor = "rgba(240,188,45,0.85)";

// order at which they appear in original arcade memory
// (suggests drawing/update order)
var actors = [blinky, pinky, inky, clyde, pacman];
var ghosts = [blinky, pinky, inky, clyde];
