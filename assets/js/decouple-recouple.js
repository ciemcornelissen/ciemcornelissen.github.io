(() => {
  const demo = document.querySelector(".teaser-demo");
  const video = demo.querySelector("video");
  const playback = demo.querySelector(".playback");
  const seek = demo.querySelector("input");
  const toggle = demo.querySelector(".paths");
  const phase = demo.querySelector(".teaser-phase");
  const canvas = demo.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  const layer = demo.querySelector("svg");
  const plan = layer.querySelector(".plan");
  const motion = layer.querySelector(".motion");
  const tip = layer.querySelector("circle");
  const intro = 3.5;
  let trace;
  let elapsed = 0;
  let lastFrame = -1;
  let animation;
  let visible = false;
  let loading = false;
  let wantsPlay = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let showPaths = true;

  // Interpolate the 16 recorded checkpoints from droid-sequence in camera coordinates.
  function drawDiffusion() {
    const u = Math.min(1, elapsed / 3);
    const stage = u * u * (3 - 2 * u) * (trace.diffusion.length - 1);
    const index = Math.min(Math.floor(stage), trace.diffusion.length - 2);
    const a = trace.diffusion[index];
    const b = trace.diffusion[index + 1];
    const stride = a.length / trace.plans.length;
    const mix = (i) => a[i] + (b[i] - a[i]) * (stage - index);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "rgba(5, 14, 36, " + 0.5 * (1 - Math.max(0, elapsed - 3) * 2) + ")";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "rgba(176, 220, 255, " + (1 - u) + ")";
    ctx.strokeStyle = "rgba(104, 170, 255, " + (0.045 + 0.4 * u * u) + ")";
    ctx.lineWidth = 1.6;
    for (let start = 0; start < a.length; start += stride) {
      ctx.beginPath();
      for (let i = start; i < start + stride; i += 2) {
        const x = mix(i);
        const y = mix(i + 1);
        ctx.lineTo(x, y);
        ctx.fillRect(x - 2, y - 2, 4, 4);
      }
      ctx.stroke();
    }
  }

  function draw() {
    const planning = elapsed < intro;
    seek.value = planning ? elapsed : intro + video.currentTime;
    canvas.hidden = !planning;
    layer.style.display = !planning && showPaths ? "" : "none";
    if (planning) {
      drawDiffusion();
      return;
    }
    if (!showPaths) return;
    const frame = Math.min(Math.floor(video.currentTime * trace.fps), trace.frames.length - 1);
    if (frame === lastFrame) return;
    lastFrame = frame;
    const choice = trace.selected[Math.floor(frame / trace.step)];
    plan.setAttribute("points", trace.plans[choice]);
    motion.setAttribute("points", trace.frames.slice(Math.max(0, frame - 18), frame + 1).join(" "));
    tip.setAttribute("transform", "translate(" + trace.frames[frame] + ")");
    tip.setAttribute("visibility", "visible");
  }

  // One transport covers the stationary opening and the video. Only the opening
  // uses wall time. During robot motion, follow the decoded film even on slow devices.
  function sync() {
    cancelAnimationFrame(animation);
    const running = visible && wantsPlay;
    phase.textContent = elapsed < intro ? "Diffusion" : "Control";
    phase.classList.toggle("control", elapsed >= intro);
    playback.setAttribute("aria-label", running ? "Pause simulation" : "Play simulation");
    playback.firstElementChild.className = running ? "fa-solid fa-pause" : "fa-solid fa-play";
    if (!running || elapsed < intro) video.pause();
    draw();
    if (!running) return;
    const start = performance.now() - elapsed * 1000;
    function tick(now) {
      if (elapsed < intro) {
        elapsed = Math.min(intro, (now - start) / 1000);
        if (elapsed >= intro) return sync();
      }
      draw();
      animation = requestAnimationFrame(tick);
    }
    if (elapsed >= intro) {
      video.play().catch((error) => {
        if (error.name === "AbortError") return;
        wantsPlay = false;
        sync();
      });
    }
    animation = requestAnimationFrame(tick);
  }

  function restart() {
    // Reset the decoder as well as the clock. Native looping can stall on frame zero.
    video.load();
    elapsed = showPaths ? 0 : intro;
    lastFrame = -1;
    sync();
  }

  video.addEventListener("ended", restart);
  demo.querySelector(".replay").addEventListener("click", () => {
    wantsPlay = true;
    restart();
  });
  playback.addEventListener("click", () => {
    wantsPlay = !wantsPlay;
    sync();
  });
  seek.addEventListener("input", () => {
    const time = Number(seek.value);
    elapsed = showPaths ? Math.min(time, intro) : intro;
    video.currentTime = Math.max(0, time - intro);
    lastFrame = -1;
    sync();
  });
  toggle.addEventListener("click", () => {
    showPaths = !showPaths;
    toggle.setAttribute("aria-pressed", String(showPaths));
    seek.min = showPaths ? 0 : intro;
    if (!showPaths) elapsed = intro;
    sync();
  });

  async function prepare() {
    loading = true;
    // Keep this small clip in memory so replay and scrubbing also work without HTTP range support.
    const [data, film] = await Promise.all([fetch(demo.dataset.trace), fetch(video.src)]);
    if (!data.ok || !film.ok) return;
    const url = URL.createObjectURL(await film.blob());
    trace = await data.json();
    trace.diffusion = trace.diffusion.map((stage) => Float32Array.from(stage.split(/[ ,]/), Number));
    layer.querySelector("path").setAttribute("d", "M" + trace.plans.join("M"));
    video.src = url;
    video.preload = "auto";
    video.controls = false;
    demo.classList.add("interactive");
    seek.max = intro + trace.frames.length / trace.fps;
    seek.disabled = false;
    toggle.hidden = phase.hidden = demo.querySelector(".teaser-controls").hidden = false;
    sync();
  }

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (trace) sync();
    else if (visible && !loading)
      prepare().catch(() => {
        demo.classList.remove("interactive");
        video.controls = true;
      });
  });
  observer.observe(demo);
})();
