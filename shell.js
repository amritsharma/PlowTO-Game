(function () {
  var snowCanvas = document.getElementById("snowfall");
  var muteButton = document.getElementById("mute-toggle");
  var snowCtx = snowCanvas ? snowCanvas.getContext("2d") : null;
  var flakes = [];
  var lastTime = 0;

  function getThemeSnowfall() {
    if (typeof TORONTO_THEME === "object" && TORONTO_THEME && TORONTO_THEME.snowfall) {
      return TORONTO_THEME.snowfall;
    }
    return {
      count: 40,
      minSize: 1.4,
      maxSize: 4.4,
      minSpeed: 0.25,
      maxSpeed: 1,
      drift: 0.45,
      sway: 0.0038,
      opacity: 0.5,
    };
  }

  function resizeSnowCanvas() {
    if (!snowCanvas || !snowCtx) {
      return;
    }

    var ratio = window.devicePixelRatio || 1;
    snowCanvas.width = Math.floor(window.innerWidth * ratio);
    snowCanvas.height = Math.floor(window.innerHeight * ratio);
    snowCanvas.style.width = window.innerWidth + "px";
    snowCanvas.style.height = window.innerHeight + "px";
    snowCtx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function resetFlake(flake, spawnAbove) {
    var config = getThemeSnowfall();
    var width = window.innerWidth;
    var height = window.innerHeight;
    flake.x = Math.random() * width;
    flake.y = spawnAbove ? -Math.random() * height : Math.random() * height;
    flake.size = config.minSize + Math.random() * (config.maxSize - config.minSize);
    flake.speed = config.minSpeed + Math.random() * (config.maxSpeed - config.minSpeed);
    flake.drift = (Math.random() * 2 - 1) * config.drift;
    flake.opacity = 0.18 + Math.random() * config.opacity;
    flake.phase = Math.random() * Math.PI * 2;
  }

  function seedFlakes() {
    var config = getThemeSnowfall();
    flakes = [];
    for (var i = 0; i < config.count; i++) {
      var flake = {};
      resetFlake(flake, false);
      flakes.push(flake);
    }
  }

  function animateSnow(timestamp) {
    if (!snowCtx || !snowCanvas) {
      return;
    }

    if (!lastTime) {
      lastTime = timestamp;
    }
    var dt = Math.min(32, timestamp - lastTime);
    lastTime = timestamp;

    var width = window.innerWidth;
    var height = window.innerHeight;
    var config = getThemeSnowfall();

    snowCtx.clearRect(0, 0, width, height);
    for (var i = 0; i < flakes.length; i++) {
      var flake = flakes[i];
      flake.phase += config.sway * dt * (0.7 + flake.speed);
      flake.x += (flake.drift + Math.sin(flake.phase) * 0.18) * dt * 0.18;
      flake.y += flake.speed * dt * 0.18;

      if (flake.y > height + flake.size * 2 || flake.x < -30 || flake.x > width + 30) {
        resetFlake(flake, true);
      }

      snowCtx.beginPath();
      snowCtx.arc(flake.x, flake.y, flake.size, 0, Math.PI * 2);
      snowCtx.fillStyle = "rgba(235,246,255," + flake.opacity + ")";
      snowCtx.fill();
    }

    window.requestAnimationFrame(animateSnow);
  }

  function updateMuteButton() {
    if (!muteButton || typeof isAudioMuted !== "function") {
      return;
    }

    muteButton.textContent = isAudioMuted() ? "Unmute" : "Mute";
  }

  function setup() {
    resizeSnowCanvas();
    seedFlakes();
    window.requestAnimationFrame(animateSnow);
    window.addEventListener("resize", function () {
      resizeSnowCanvas();
      seedFlakes();
    });

    if (muteButton && typeof toggleAudioMuted === "function") {
      muteButton.addEventListener("click", function (event) {
        event.preventDefault();
        toggleAudioMuted();
        updateMuteButton();
      });
    }

    updateMuteButton();
    window.addEventListener("snowplow-audiochange", updateMuteButton);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setup);
  } else {
    setup();
  }
})();
