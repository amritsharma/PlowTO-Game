//////////////////////////////////////////////////////////////////////////////////////
// Toronto Theme

var TORONTO_THEME = {
    title: "PLOWTO",
    subtitle: "TORONTO WHITEOUT",
    gameName: "PLOWTO",
    homeMenuTitle: "",
    startRouteLabel: "START PLOWING",
    scoresLabel: "BEST ROUTES",
    creditsLabel: "CREDITS",
    scoreHeading: "HIGH SCORE",
    scorePlayerLabel: "PLOWED",
    readyLabel: "",
    playerBanner: "CITY PLOW",
    gameOverLabel: "SHIFT OVER",
    pauseTitle: "PLOWTO PAUSED",
    pauseButton: "PAUSE",
    muteStorageKey: "toronto-snow-route-v3-muted",
    aboutLines: [
        "TORONTO SNOWPLOW V3",
        "MODIFIED FROM",
        "ALEX313031/WEB-PACMAN",
        "",
        "COOKIE-MAN MODE",
        "PROCEDURAL SNOW ROUTES",
        "",
        "UPSTREAM LICENSE",
        "GPL-3.0",
    ],
    fleet: [
        { name: "COP CAR", type: "police", color: "#f3f7fb", accent: "#111827", signalA: "#ff5a57", signalB: "#69b8ff" },
        { name: "RED CAR", type: "car", color: "#ef5a50", accent: "#fff4f2" },
        { name: "BLUE CAR", type: "car", color: "#4f9fff", accent: "#eef7ff" },
        { name: "ORANGE CAR", type: "car", color: "#ff9c3f", accent: "#fff4e8" },
    ],
    colors: {
        wallStroke: "#8fd8ff",
        wallFill: "#153247",
        pellet: "#e7f6ff",
        accent: "#ff9f3d",
        snow: "#edf8ff",
        body: "#f0bc2d",
        cab: "#d9f0ff",
        blade: "#d8e7f2",
        wheel: "#ffd24a",
        paused: "#e8f6ff",
    },
    neighborhoods: [
        { name: "LESLIEVILLE", shortLabel: "LESLIE" },
        { name: "THE ANNEX", shortLabel: "ANNEX" },
        { name: "DISTILLERY", shortLabel: "DISTILL" },
        { name: "HIGH PARK", shortLabel: "HIGHPARK" },
        { name: "LIBERTY VILLAGE", shortLabel: "LIB VIL" },
        { name: "CABBAGETOWN", shortLabel: "CABBAGE" },
        { name: "RONCESVALLES", shortLabel: "RONCY" },
        { name: "KENSINGTON", shortLabel: "KENSING" },
        { name: "PARKDALE", shortLabel: "PARKDALE" },
        { name: "RIVERDALE", shortLabel: "RIVERDAL" },
        { name: "YORKVILLE", shortLabel: "YORKVLLE" },
        { name: "THE JUNCTION", shortLabel: "JUNCTN" },
        { name: "DANFORTH", shortLabel: "DANFORTH" },
        { name: "ST. LAWRENCE", shortLabel: "ST LAW" },
        { name: "THE BEACHES", shortLabel: "BEACHES" },
        { name: "BLOORDALE", shortLabel: "BLOORDAL" },
    ],
    snowfall: {
        count: 42,
        minSize: 1.4,
        maxSize: 4.6,
        minSpeed: 0.25,
        maxSpeed: 1.1,
        drift: 0.45,
        sway: 0.0038,
        opacity: 0.5,
    },
};

TORONTO_THEME.ghostNames = TORONTO_THEME.fleet.map(function(vehicle) {
    return vehicle.name;
});

var getFleetVehicleByColor = function(color) {
    var i;
    for (i = 0; i < TORONTO_THEME.fleet.length; i++) {
        if (TORONTO_THEME.fleet[i].color == color) {
            return TORONTO_THEME.fleet[i];
        }
    }
};

var getNeighborhoodForLevel = function(levelNumber) {
    var neighborhoods = TORONTO_THEME.neighborhoods;
    if (!neighborhoods || neighborhoods.length == 0) {
        return {
            name: "TORONTO",
            shortLabel: "TORONTO",
        };
    }
    var index = Math.max(0, levelNumber - 1) % neighborhoods.length;
    return neighborhoods[index];
};

var drawSnowflakeGlyph = function(ctx, x, y, size, color) {
    var arm = size / 2;
    var diag = arm * 0.72;
    var nub = Math.max(1, size * 0.12);

    ctx.save();
    ctx.strokeStyle = color || TORONTO_THEME.colors.pellet;
    ctx.lineWidth = Math.max(1, size * 0.1);
    ctx.lineCap = "round";

    var drawBranch = function(x1, y1, x2, y2) {
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
    };

    drawBranch(x - arm, y, x + arm, y);
    drawBranch(x, y - arm, x, y + arm);
    drawBranch(x - diag, y - diag, x + diag, y + diag);
    drawBranch(x - diag, y + diag, x + diag, y - diag);

    drawBranch(x + arm * 0.15, y - arm * 0.55, x + arm * 0.4, y - arm * 0.8);
    drawBranch(x - arm * 0.15, y - arm * 0.55, x - arm * 0.4, y - arm * 0.8);
    drawBranch(x + arm * 0.15, y + arm * 0.55, x + arm * 0.4, y + arm * 0.8);
    drawBranch(x - arm * 0.15, y + arm * 0.55, x - arm * 0.4, y + arm * 0.8);
    drawBranch(x - arm * 0.55, y - arm * 0.15, x - arm * 0.8, y - arm * 0.4);
    drawBranch(x - arm * 0.55, y + arm * 0.15, x - arm * 0.8, y + arm * 0.4);
    drawBranch(x + arm * 0.55, y - arm * 0.15, x + arm * 0.8, y - arm * 0.4);
    drawBranch(x + arm * 0.55, y + arm * 0.15, x + arm * 0.8, y + arm * 0.4);

    ctx.fillStyle = color || TORONTO_THEME.colors.pellet;
    ctx.beginPath();
    ctx.arc(x, y, nub, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
};
