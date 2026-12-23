/* ==========================================================================
   Interactive Birthday Experience for Nhi Yen Kieu (Nikki)
   ========================================================================== */

(() => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ------------------------------------------------------------------------
     Photo Data (matches all 7 curated photos in assets/photos/)
     ------------------------------------------------------------------------ */
  const PHOTOS = [
    {
      src: "assets/photos/zion-couple.webp",
      title: "Zion Canyon Road",
      caption: "Red rock mesas behind us and the kind of getaway smile we never want to pack away.",
      date: "April 25, 2025",
      alt: "Nikki and Vinay smiling together in front of layered red sandstone cliffs"
    },
    {
      src: "assets/photos/black-canyon-kayak.webp",
      title: "Black Canyon Kayak",
      caption: "Two paddles, deep blue water, and my favorite co-captain in the front seat.",
      date: "May 24, 2025",
      alt: "Nikki and Vinay paddling a bright red tandem kayak across blue canyon water"
    },
    {
      src: "assets/photos/zion-overlook.webp",
      title: "Virgin River Overlook",
      caption: "Towering canyon walls stretched for miles, and somehow you still stole the whole frame.",
      date: "April 25, 2025",
      alt: "Nikki smiling on a sandstone trail above the green Virgin River valley in Zion National Park"
    },
    {
      src: "assets/photos/split-rock-lighthouse.webp",
      title: "Split Rock Lighthouse",
      caption: "Crisp North Shore breeze, Lake Superior waves, and a lighthouse framing your smile.",
      date: "October 4, 2025",
      alt: "Nikki in a burgundy jacket standing along the Lake Superior rocks below Split Rock Lighthouse"
    },
    {
      src: "assets/photos/zion-trail-smile.webp",
      title: "Red Rock Trailhead",
      caption: "Halfway up the carved sandstone steps and still bringing all the sunshine.",
      date: "April 25, 2025",
      alt: "Nikki smiling with hands on her hips along a carved sandstone trail in Zion"
    },
    {
      src: "assets/photos/vegas-palms.webp",
      title: "Palms and Cobalt Skies",
      caption: "Pure weekend getaway energy under tall desert palms and bright blue skies.",
      date: "April 26, 2025",
      alt: "Nikki walking under a tall palm tree with a cobalt blue glass tower behind her"
    },
    {
      src: "assets/photos/zion-valley.webp",
      title: "Sunlit Canyon Canopy",
      caption: "Every scenic detour turns into my favorite story when you are walking beside me.",
      date: "April 25, 2025",
      alt: "Nikki smiling along the sandstone cliffside overlooking sunlit green canyon trees"
    }
  ];

  /* ------------------------------------------------------------------------
     Synced Lyrics extracted directly from Nhi_Yen_Kieu_That_s_You.mp4
     ------------------------------------------------------------------------ */
  const LYRICS = [
    { time: 0.0, text: "¡Eso! This is for my beautiful Nhi Yen Kieu! ¡Ándale!" },
    { time: 16.0, text: "Triple certified Apple Valley baddie, that's you." },
    { time: 24.0, text: "Methodist nuclear medicine hottie, through and through." },
    { time: 32.0, text: "My heart goes boom boom when you walk in the room." },
    { time: 40.0, text: "Nhi Yen Kieu, what am I gonna do?" },
    { time: 48.0, text: "Nhi Yen Kieu, yeah, that is you." },
    { time: 53.33, text: "Darling Vietnamese lady, cutie pie, too." },
    { time: 58.67, text: "Everything you do is a beauty." },
    { time: 64.0, text: "Nhi Yen Kieu, yeah, that is you." },
    { time: 69.33, text: "Darling Vietnamese lady, cutie pie, too." },
    { time: 74.67, text: "Everything you do is a beauty." },
    { time: 80.0, text: "♪ Trumpet solo ♪", instrumental: true },
    { time: 96.0, text: "Your name, it sings a melody so sweet." },
    { time: 100.0, text: "Every single time our eyes meet." },
    { time: 104.0, text: "A spark, a fire, a total treat." },
    { time: 108.0, text: "Nhi Yen Kieu, you can't be beat." },
    { time: 112.0, text: "Nhi Yen Kieu, yeah, that is you." },
    { time: 117.33, text: "Darling Vietnamese lady, cutie pie, too." },
    { time: 122.67, text: "Everything you do is a beauty." },
    { time: 128.0, text: "Nhi Yen Kieu, yeah, that is you." },
    { time: 133.33, text: "Darling Vietnamese lady, cutie pie, too." },
    { time: 138.67, text: "Everything you do is a beauty." },
    { time: 144.0, text: "No other girl can even compare." },
    { time: 148.0, text: "You got that magic, that special flair." },
    { time: 152.0, text: "In every way, beyond rare." },
    { time: 156.0, text: "Nhi Yen Kieu, I swear." },
    { time: 160.0, text: "Nhi Yen Kieu, yeah, that is you." },
    { time: 166.67, text: "Darling Vietnamese lady, cutie pie, too." },
    { time: 173.33, text: "Everything you do is a beauty." }
  ];

  /* ------------------------------------------------------------------------
     Playful "Cutie Patootie" Intro Gate (unclickable dodging "No" button)
     ------------------------------------------------------------------------ */
  const introGate = document.getElementById("intro-gate");
  const pageWrapper = document.getElementById("page-wrapper");
  const introYesBtn = document.getElementById("intro-yes-btn");
  const introNoBtn = document.getElementById("intro-no-btn");
  const introSubtitle = document.getElementById("intro-subtitle");
  const introMascot = document.getElementById("intro-mascot");
  const introActions = document.getElementById("intro-actions");
  const introLoader = document.getElementById("intro-loader");
  const introLoaderTrack = document.getElementById("intro-loader-track");
  const introLoaderFill = document.getElementById("intro-loader-fill");
  const introLoaderPct = document.getElementById("intro-loader-pct");

  // The No button pleads a little more each time she chases it
  const NO_LABELS = [
    "Are you sure?",
    "Really sure?",
    "Pretty please?",
    "Think again!",
    "You'd break my heart",
    "ok fine"
  ];

  // Mascot moods: pout when No runs away, light up when Yes is near
  let poutTimer = 0;
  const setMascotPout = () => {
    introMascot.classList.add("is-pouting");
    window.clearTimeout(poutTimer);
    poutTimer = window.setTimeout(() => introMascot.classList.remove("is-pouting"), 900);
  };
  const setMascotExcited = (on) => introMascot.classList.toggle("is-excited", on);
  introYesBtn.addEventListener("pointerenter", () => setMascotExcited(true));
  introYesBtn.addEventListener("pointerleave", () => setMascotExcited(false));
  introYesBtn.addEventListener("focus", () => setMascotExcited(true));
  introYesBtn.addEventListener("blur", () => setMascotExcited(false));

  const TEASE_LINES = [
    "Nice try, Nikki.",
    "Hmm, that button seems a little shy.",
    "Apple Valley baddies are not allowed to click Noo doo.",
    "Nope, try the pink button instead!",
    "Come on, you know the real answer.",
    "That Noo doo button is officially unclickable."
  ];

  let dodgeCount = 0;

  const dodgeNoButton = (event) => {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const btnRect = introNoBtn.getBoundingClientRect();
    const yesRect = introYesBtn.getBoundingClientRect();
    const pad = 20;

    // Move the button to fixed viewport coordinates on first dodge
    if (!introNoBtn.classList.contains("is-dodging")) {
      introNoBtn.style.left = `${btnRect.left}px`;
      introNoBtn.style.top = `${btnRect.top}px`;
      introNoBtn.classList.add("is-dodging");
      // Force layout before moving to the new spot so CSS transition glides cleanly
      void introNoBtn.offsetWidth;
    }

    const maxX = Math.max(pad, vw - btnRect.width - pad);
    const maxY = Math.max(pad, vh - btnRect.height - pad);

    let nextX = pad;
    let nextY = pad;

    for (let attempt = 0; attempt < 24; attempt++) {
      const candX = pad + Math.random() * (maxX - pad);
      const candY = pad + Math.random() * (maxY - pad);

      const farFromCurrent =
        Math.hypot(candX - btnRect.left, candY - btnRect.top) > Math.min(140, vw * 0.25);

      const overlapsYes =
        candX < yesRect.right + 20 &&
        candX + btnRect.width > yesRect.left - 20 &&
        candY < yesRect.bottom + 20 &&
        candY + btnRect.height > yesRect.top - 20;

      if (farFromCurrent && !overlapsYes) {
        nextX = candX;
        nextY = candY;
        break;
      }

      nextX = candX;
      nextY = candY;
    }

    introNoBtn.style.left = `${Math.round(nextX)}px`;
    introNoBtn.style.top = `${Math.round(nextY)}px`;

    introSubtitle.textContent = TEASE_LINES[dodgeCount % TEASE_LINES.length];
    introNoBtn.textContent = NO_LABELS[Math.min(dodgeCount, NO_LABELS.length - 1)];
    dodgeCount += 1;

    // Shrink the No button a little each time, down to a tiny "ok fine"
    const noScale = Math.max(0.6, 1 - dodgeCount * 0.07);
    introNoBtn.style.transform = `scale(${noScale.toFixed(3)})`;
    setMascotPout();

    // Gently grow the Yes button with each dodge up to a tasteful cap
    const yesScale = Math.min(1.24, 1 + dodgeCount * 0.045);
    introYesBtn.style.transform = `scale(${yesScale.toFixed(3)})`;
  };

  introNoBtn.addEventListener("pointerenter", (e) => {
    if (e.pointerType !== "touch") dodgeNoButton(e);
  });
  introNoBtn.addEventListener("pointerdown", dodgeNoButton);
  introNoBtn.addEventListener("click", dodgeNoButton);
  introNoBtn.addEventListener("focus", () => {
    dodgeNoButton();
    introYesBtn.focus();
  });

  window.addEventListener("resize", () => {
    if (!introGate.hidden && introNoBtn.classList.contains("is-dodging")) {
      const r = introNoBtn.getBoundingClientRect();
      const clampedX = Math.min(Math.max(16, r.left), Math.max(16, window.innerWidth - r.width - 16));
      const clampedY = Math.min(Math.max(16, r.top), Math.max(16, window.innerHeight - r.height - 16));
      introNoBtn.style.left = `${Math.round(clampedX)}px`;
      introNoBtn.style.top = `${Math.round(clampedY)}px`;
    }
  });

  const openSurprise = () => {
    pageWrapper.removeAttribute("inert");
    introGate.classList.add("is-leaving");
    window.setTimeout(() => {
      introGate.hidden = true;
      window.scrollTo({ top: 0, behavior: "auto" });
    }, prefersReducedMotion.matches ? 0 : 420);
  };

  // Fill the "Loading 100 years of love" bar, then open the site
  const runLoveLoader = (onDone) => {
    introActions.hidden = true;
    introLoader.hidden = false;
    const duration = prefersReducedMotion.matches ? 300 : 1900;
    const start = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 2.2);
      const pct = Math.round(eased * 100);
      introLoaderFill.style.width = `${pct}%`;
      introLoaderPct.textContent = pct;
      introLoaderTrack.setAttribute("aria-valuenow", pct);
      if (t < 1) {
        window.requestAnimationFrame(step);
      } else {
        window.setTimeout(onDone, prefersReducedMotion.matches ? 100 : 380);
      }
    };
    window.requestAnimationFrame(step);
  };

  introYesBtn.addEventListener("click", () => {
    introYesBtn.disabled = true;
    introNoBtn.hidden = true;
    introSubtitle.textContent = "Correct answer! Opening your birthday surprise...";
    introMascot.classList.remove("is-pouting");
    introMascot.classList.add("is-excited", "is-cheering");
    launchPetals(0.45, 72);
    playTrack(false);

    window.setTimeout(() => runLoveLoader(openSurprise), prefersReducedMotion.matches ? 0 : 450);
  });

  /* ------------------------------------------------------------------------
     Header Scroll Surface Separation
     ------------------------------------------------------------------------ */
  const header = document.getElementById("site-header");
  const updateHeaderState = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  };
  updateHeaderState();
  window.addEventListener("scroll", updateHeaderState, { passive: true });

  /* ------------------------------------------------------------------------
     Petal Confetti Celebration Canvas (respects prefers-reduced-motion)
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById("confetti-canvas");
  const ctx = canvas.getContext("2d");
  let particles = [];
  let confettiRaf = null;

  const resizeCanvas = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  const launchPetals = (originYRatio = 0.35, count = 64) => {
    if (prefersReducedMotion.matches) return;

    const palette = ["#f7a8c4", "#d63b6c", "#ffd2e3", "#f28cb1", "#e4a246", "#ffffff"];
    const originX = window.innerWidth * 0.5;
    const originY = window.innerHeight * originYRatio;

    for (let i = 0; i < count; i++) {
      const angle = (Math.random() * Math.PI * 1.4) - Math.PI * 1.2;
      const speed = 3.2 + Math.random() * 6.5;
      particles.push({
        x: originX + (Math.random() - 0.5) * 180,
        y: originY + (Math.random() - 0.5) * 40,
        vx: Math.cos(angle) * speed + (Math.random() - 0.5) * 2.5,
        vy: Math.sin(angle) * speed - 1.5,
        gravity: 0.12 + Math.random() * 0.06,
        drag: 0.985,
        size: 6 + Math.random() * 7,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.14,
        color: palette[i % palette.length],
        alpha: 1,
        shape: i % 4 === 0 ? "circle" : "petal"
      });
    }

    if (!confettiRaf) {
      confettiRaf = requestAnimationFrame(stepPetals);
    }
  };

  const stepPetals = () => {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.vx *= p.drag;
      p.vy = p.vy * p.drag + p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vRot;
      p.alpha -= 0.0085;

      if (p.alpha <= 0 || p.y > window.innerHeight + 30) {
        particles.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;

      if (p.shape === "circle") {
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.42, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size * 0.72, p.size * 0.42, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    if (particles.length > 0) {
      confettiRaf = requestAnimationFrame(stepPetals);
    } else {
      confettiRaf = null;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
  };

  /* ------------------------------------------------------------------------
     Custom Song Audio Player & Live Synced Lyrics
     ------------------------------------------------------------------------ */
  const audio = document.getElementById("birthday-audio");
  const navAudioBtn = document.getElementById("nav-audio-btn");
  const navAudioLabel = navAudioBtn.querySelector(".nav-audio-label");
  const heroPlayBtn = document.getElementById("hero-play-btn");
  const heroPlayLabel = document.getElementById("hero-play-label");
  const mainPlayBtn = document.getElementById("main-play-btn");
  const mainPlayText = document.getElementById("main-play-text");
  const muteBtn = document.getElementById("mute-btn");
  const seekSlider = document.getElementById("seek-slider");
  const currentTimeEl = document.getElementById("current-time");
  const totalTimeEl = document.getElementById("total-time");
  const lyricsViewport = document.getElementById("lyrics-viewport");
  const lyricsList = document.getElementById("lyrics-list");
  const miniPlayer = document.getElementById("mini-player");
  const miniPlayBtn = document.getElementById("mini-play-btn");
  const miniLyric = document.getElementById("mini-lyric");
  const songSection = document.getElementById("song");

  let activeLyricIndex = -1;
  let hasStartedOnce = false;
  let isSongInView = false;

  const formatTime = (sec) => {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const mins = Math.floor(sec / 60);
    const secs = Math.floor(sec % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const lyricButtons = LYRICS.map((line, index) => {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `lyric-line${line.instrumental ? " is-instrumental" : ""}`;
    btn.textContent = line.text;
    btn.addEventListener("click", () => {
      audio.currentTime = line.time;
      if (audio.paused) {
        playTrack(false);
      }
      syncLyrics();
    });
    li.appendChild(btn);
    lyricsList.appendChild(li);
    return btn;
  });

  const updateMiniPlayerVisibility = () => {
    const shouldShow = hasStartedOnce && !isSongInView;
    miniPlayer.hidden = !shouldShow;
  };

  const songObserver = new IntersectionObserver(
    (entries) => {
      isSongInView = entries[0]?.isIntersecting ?? false;
      updateMiniPlayerVisibility();
    },
    { threshold: 0.2 }
  );
  songObserver.observe(songSection);

  const setPlayingUI = (playing) => {
    document.body.classList.toggle("is-playing", playing);
    navAudioLabel.textContent = playing ? "Pause song" : "Play song";
    navAudioBtn.setAttribute("aria-label", playing ? "Pause Nhi Yen Kieu, That's You" : "Play Nhi Yen Kieu, That's You");
    heroPlayLabel.textContent = playing ? "Pause your song" : "Play your song";
    mainPlayText.textContent = playing ? "Pause track" : "Play track";
    mainPlayBtn.setAttribute("aria-label", playing ? "Pause song" : "Play song");
    miniPlayBtn.setAttribute("aria-label", playing ? "Pause song" : "Play song");
  };

  const playTrack = async (celebrate = false) => {
    try {
      await audio.play();
      hasStartedOnce = true;
      setPlayingUI(true);
      updateMiniPlayerVisibility();
      if (celebrate) {
        launchPetals(0.32, 56);
      }
    } catch {
      setPlayingUI(false);
    }
  };

  const togglePlayback = (celebrateOnStart = false) => {
    if (audio.paused) {
      playTrack(celebrateOnStart);
    } else {
      audio.pause();
      setPlayingUI(false);
    }
  };

  heroPlayBtn.addEventListener("click", () => {
    const wasPaused = audio.paused;
    togglePlayback(true);
    if (wasPaused) {
      songSection.scrollIntoView({ behavior: prefersReducedMotion.matches ? "auto" : "smooth", block: "start" });
    }
  });

  navAudioBtn.addEventListener("click", () => togglePlayback(!hasStartedOnce));
  mainPlayBtn.addEventListener("click", () => togglePlayback(!hasStartedOnce));
  miniPlayBtn.addEventListener("click", () => togglePlayback(false));

  muteBtn.addEventListener("click", () => {
    audio.muted = !audio.muted;
    muteBtn.classList.toggle("is-muted", audio.muted);
    muteBtn.setAttribute("aria-label", audio.muted ? "Unmute audio" : "Mute audio");
  });

  const syncTimeline = () => {
    const duration = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 181.66;
    seekSlider.max = duration;
    seekSlider.value = audio.currentTime;
    const pct = (audio.currentTime / duration) * 100;
    seekSlider.style.setProperty("--progress", `${pct}%`);
    currentTimeEl.textContent = formatTime(audio.currentTime);
    totalTimeEl.textContent = formatTime(duration);
  };

  const syncLyrics = () => {
    const t = audio.currentTime;
    let nextIdx = 0;
    for (let i = LYRICS.length - 1; i >= 0; i--) {
      if (t >= LYRICS[i].time) {
        nextIdx = i;
        break;
      }
    }

    if (nextIdx !== activeLyricIndex) {
      if (activeLyricIndex >= 0) {
        lyricButtons[activeLyricIndex].classList.remove("is-active");
      }
      activeLyricIndex = nextIdx;
      const activeBtn = lyricButtons[activeLyricIndex];
      activeBtn.classList.add("is-active");
      miniLyric.textContent = LYRICS[activeLyricIndex].text;

      // Keep active lyric centered within its own scroll container without scrolling the page
      const containerHalf = lyricsViewport.clientHeight / 2;
      const targetTop = activeBtn.offsetTop - containerHalf + activeBtn.offsetHeight / 2;
      lyricsViewport.scrollTo({
        top: Math.max(0, targetTop),
        behavior: prefersReducedMotion.matches ? "auto" : "smooth"
      });
    }
  };

  audio.addEventListener("loadedmetadata", syncTimeline);
  audio.addEventListener("timeupdate", () => {
    syncTimeline();
    syncLyrics();
  });
  audio.addEventListener("ended", () => {
    setPlayingUI(false);
    activeLyricIndex = -1;
    lyricButtons.forEach((b) => b.classList.remove("is-active"));
    miniLyric.textContent = "Play again for Nikki";
  });

  seekSlider.addEventListener("input", () => {
    audio.currentTime = Number(seekSlider.value);
    syncTimeline();
    syncLyrics();
  });

  /* ------------------------------------------------------------------------
     Native Modal Photo Lightbox (<dialog closedby="any"> + Safari fallback)
     ------------------------------------------------------------------------ */
  const lightbox = document.getElementById("photo-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxDate = document.getElementById("lightbox-date");
  const lightboxCounter = document.getElementById("lightbox-counter");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");

  let currentPhotoIndex = 0;

  const renderLightboxPhoto = (index) => {
    currentPhotoIndex = (index + PHOTOS.length) % PHOTOS.length;
    const item = PHOTOS[currentPhotoIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
    lightboxTitle.textContent = item.title;
    lightboxCaption.textContent = item.caption;
    lightboxDate.textContent = item.date;
    lightboxCounter.textContent = `${currentPhotoIndex + 1} / ${PHOTOS.length}`;
  };

  document.querySelectorAll("[data-photo-index]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const idx = Number(trigger.getAttribute("data-photo-index")) || 0;
      renderLightboxPhoto(idx);
      lightbox.showModal();
    });
  });

  lightboxPrev.addEventListener("click", () => renderLightboxPhoto(currentPhotoIndex - 1));
  lightboxNext.addEventListener("click", () => renderLightboxPhoto(currentPhotoIndex + 1));

  lightbox.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      renderLightboxPhoto(currentPhotoIndex - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      renderLightboxPhoto(currentPhotoIndex + 1);
    }
  });

  lightbox.addEventListener("close", () => {
    lightbox.returnValue = "";
  });

  // Fallback for browsers without native <dialog closedby="any"> support (e.g. Safari)
  if (!("closedBy" in HTMLDialogElement.prototype)) {
    const isOutsideDialog = (event, dialogEl) => {
      const r = dialogEl.getBoundingClientRect();
      return (
        event.clientX < r.left ||
        event.clientX > r.right ||
        event.clientY < r.top ||
        event.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    lightbox.addEventListener("pointerdown", (event) => {
      pressedOutside = isOutsideDialog(event, lightbox);
    });
    lightbox.addEventListener("pointerup", (event) => {
      if (pressedOutside && isOutsideDialog(event, lightbox)) {
        lightbox.close();
      }
      pressedOutside = false;
    });
  }

  /* ------------------------------------------------------------------------
     Interactive Birthday Cake Candles
     ------------------------------------------------------------------------ */
  const candles = Array.from(document.querySelectorAll(".candle"));
  const wishBtn = document.getElementById("wish-btn");
  const wishResult = document.getElementById("wish-result");
  const wishInstruction = document.getElementById("wish-instruction");

  const checkAllCandles = () => {
    const allOut = candles.every((c) => c.classList.contains("is-out"));
    if (allOut) {
      wishBtn.textContent = "Relight the candles";
      wishInstruction.textContent = "All five candles are out. Happy Birthday, Nikki!";
      wishResult.hidden = false;
      launchPetals(0.55, 84);
    } else {
      wishBtn.textContent = "Blow out the candles";
      wishInstruction.textContent = "Tap any candle flame or press the button below to blow out all five candles and lock in your wish.";
      wishResult.hidden = true;
    }
  };

  const extinguishCandle = (candleEl) => {
    if (candleEl.classList.contains("is-out")) return;
    candleEl.classList.add("is-out");
    candleEl.setAttribute("aria-label", `Candle ${Number(candleEl.dataset.candle) + 1} blown out`);
    checkAllCandles();
  };

  candles.forEach((candle) => {
    candle.addEventListener("click", () => extinguishCandle(candle));
    candle.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        extinguishCandle(candle);
      }
    });
  });

  wishBtn.addEventListener("click", () => {
    const allOut = candles.every((c) => c.classList.contains("is-out"));
    if (allOut) {
      candles.forEach((c, idx) => {
        c.classList.remove("is-out");
        c.setAttribute("aria-label", `Blow out candle ${idx + 1}`);
      });
      checkAllCandles();
      return;
    }

    const lit = candles.filter((c) => !c.classList.contains("is-out"));
    if (prefersReducedMotion.matches) {
      lit.forEach((c) => extinguishCandle(c));
      return;
    }

    lit.forEach((c, idx) => {
      window.setTimeout(() => extinguishCandle(c), idx * 120);
    });
  });
})();
