/* ========================================================================
   FOR SAFAA — Script
   Pure vanilla JS. No dependencies.
   ======================================================================== */

(() => {
  "use strict";

  // JS is running — remove the no-js fallback class set in <head>.
  document.documentElement.classList.remove("no-js");

  /* ----------------------------------------------------------------------
     DATA
     ---------------------------------------------------------------------- */
  const QUIZ_QUESTIONS = [
    { q: "Who loves you the most?", options: ["Adam", "Adam", "Adam", "Adam"] },
    { q: "What is Safaa's cutest habit?", options: ["Existing", "Smiling", "Being adorable", "All of the above"] },
    { q: "What should Adam do when Safaa is sad?", options: ["Hug her", "Make her laugh", "Remind her she's loved", "All of the above"] },
    { q: "Who is Adam's favorite person?", options: ["Safaa", "Safaa", "Safaa", "Safaa"] },
    { q: "What happens when Safaa smiles?", options: ["Adam melts", "The day gets better", "The world becomes cuter", "All of the above"] },
    { q: "What is the correct answer to every love question?", options: ["Safaa", "Safaa", "Safaa", "Safaa"] },
    { q: "How much does Adam love Safaa?", options: ["A lot", "Too much", "More than yesterday", "Impossible to measure"] },
    { q: "What is Safaa's superpower?", options: ["Making Adam happy", "Being cute without trying", "Making everything feel better", "All of the above"] },
    { q: "What should Safaa remember every day?", options: ["She is loved", "She is beautiful", "She matters so much", "All of the above"] },
    { q: "Who won Adam's heart?", options: ["Safaa", "Definitely Safaa", "Obviously Safaa", "Still Safaa"] },
  ];

  const RESPONSE_MESSAGES = [
    "Correct, obviously. You're dating a genius.",
    "Wrong? Impossible. Every answer was secretly right.",
    "Adam approves this answer.",
    "Safaa detected. Heart melting in progress.",
    "This answer increased Adam's love by 999%.",
    "Congratulations, you unlocked one more reason Adam adores you.",
    "Certified Safaa answer.",
    "Adam.exe has stopped working because Safaa is too cute.",
  ];

  const RESPONSE_EMOJIS = ["💗", "😳", "✅", "🥹", "📈", "🎁", "💌", "🫠"];

  const REASONS = [
    "I love the way you make my day better just by being in it.",
    "I love your smile because it makes everything feel lighter.",
    "I love how cute you are, even when you are not trying.",
    "I love the way you make ordinary moments feel special.",
    "I love how talking to you can fix my mood so quickly.",
    "I love your heart and the softness you carry inside you.",
    "I love how you make me feel lucky to know you.",
    "I love the little things you do that stay in my mind all day.",
    "I love your laugh because it feels like my favorite sound.",
    "I love how being with you feels peaceful and exciting at the same time.",
    "I love how you make me want to become better.",
    "I love your eyes and how they make me forget what I was going to say.",
    "I love how you can make me smile without even trying.",
    "I love how you are my favorite thought during the day.",
    "I love how safe and happy you make my heart feel.",
    "I love your personality, your energy, and the way you are just you.",
    "I love how every memory with you becomes important to me.",
    "I love how I never get tired of you.",
    "I love how you make love feel simple, sweet, and real.",
    "I love you because you are Safaa, and that is already more than enough.",
  ];

  const REASON_ICONS = ["💗","✨","🌸","☁️","🎀","🫶","🍯","🌙","🎶","🦋","🌟","🍓","🕊️","☀️","🧸","🌺","💌","🍀","🌈","👑"];

  const TOAST_MESSAGES = [
    "a7san dria f l malki",
    "naaari w nchdk a safaa",
    "naaari makand7kch",
  ];

  /* ----------------------------------------------------------------------
     STATE
     ---------------------------------------------------------------------- */
  let currentQuestionIndex = 0;
  let answeredCount = 0;

  /* ----------------------------------------------------------------------
     UTILITIES
     ---------------------------------------------------------------------- */
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));
  const rand = (min, max) => Math.random() * (max - min) + min;
  const randInt = (min, max) => Math.floor(rand(min, max + 1));
  const pick = (arr) => arr[randInt(0, arr.length - 1)];

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ----------------------------------------------------------------------
     CUSTOM CURSOR (desktop, progressively enhanced)
     ---------------------------------------------------------------------- */
  function initCustomCursor() {
    if (window.matchMedia("(hover: none)").matches) return; // skip on touch devices

    const cursor = $("#customCursor");
    let ready = false;

    window.addEventListener("mousemove", (e) => {
      if (!ready) {
        document.body.classList.add("cursor-ready");
        ready = true;
      }
      cursor.style.left = `${e.clientX}px`;
      cursor.style.top = `${e.clientY}px`;
    });

    window.addEventListener("mousedown", () => cursor.classList.add("cursor-active"));
    window.addEventListener("mouseup", () => cursor.classList.remove("cursor-active"));
  }

  /* ----------------------------------------------------------------------
     BACKGROUND PARTICLES (floating hearts + sparkles) — canvas based
     ---------------------------------------------------------------------- */
  function initParticles() {
    const canvas = $("#particle-canvas");
    const ctx = canvas.getContext("2d");
    let width, height;
    let particles = [];

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    const SYMBOLS = ["❤", "♡", "✦", "✧", "💗"];
    const COUNT = prefersReducedMotion ? 0 : (window.innerWidth < 600 ? 14 : 24);

    function makeParticle() {
      return {
        x: rand(0, width),
        y: rand(height, height + 200),
        size: rand(10, 22),
        speed: rand(0.25, 0.7),
        drift: rand(-0.3, 0.3),
        opacity: rand(0.15, 0.5),
        symbol: pick(SYMBOLS),
        sway: rand(0, Math.PI * 2),
        swaySpeed: rand(0.005, 0.02),
      };
    }

    for (let i = 0; i < COUNT; i++) {
      const p = makeParticle();
      p.y = rand(0, height); // distribute initially across screen
      particles.push(p);
    }

    function tick() {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((p) => {
        p.y -= p.speed;
        p.sway += p.swaySpeed;
        p.x += Math.sin(p.sway) * 0.3 + p.drift * 0.1;

        if (p.y < -30) {
          Object.assign(p, makeParticle());
          p.y = height + 20;
        }

        ctx.save();
        ctx.globalAlpha = p.opacity;
        ctx.font = `${p.size}px serif`;
        ctx.fillStyle = "#e8b4b8";
        ctx.fillText(p.symbol, p.x, p.y);
        ctx.restore();
      });
      requestAnimationFrame(tick);
    }
    if (!prefersReducedMotion) requestAnimationFrame(tick);
  }

  /* ----------------------------------------------------------------------
     HERO SPARKLES (lightweight DOM-based twinkles)
     ---------------------------------------------------------------------- */
  function initHeroSparkles() {
    const container = $(".hero-sparkles");
    if (!container || prefersReducedMotion) return;
    const count = window.innerWidth < 600 ? 10 : 18;

    for (let i = 0; i < count; i++) {
      const s = document.createElement("span");
      s.textContent = "✦";
      s.style.position = "absolute";
      s.style.left = `${rand(0, 100)}%`;
      s.style.top = `${rand(0, 100)}%`;
      s.style.fontSize = `${rand(8, 16)}px`;
      s.style.color = "#fff";
      s.style.opacity = rand(0.3, 0.8);
      s.style.animation = `twinkle ${rand(2, 5)}s ease-in-out ${rand(0, 3)}s infinite`;
      container.appendChild(s);
    }

    // Inject twinkle keyframes once
    const style = document.createElement("style");
    style.textContent = `
      @keyframes twinkle {
        0%, 100% { opacity: 0.2; transform: scale(0.8); }
        50% { opacity: 0.9; transform: scale(1.2); }
      }`;
    document.head.appendChild(style);
  }

  /* ----------------------------------------------------------------------
     FINALE STARFIELD
     ---------------------------------------------------------------------- */
  function initFinaleStars() {
    const container = $("#finaleStars");
    if (!container) return;
    const count = window.innerWidth < 600 ? 40 : 80;

    for (let i = 0; i < count; i++) {
      const s = document.createElement("span");
      s.style.position = "absolute";
      s.style.left = `${rand(0, 100)}%`;
      s.style.top = `${rand(0, 100)}%`;
      const size = rand(1, 3);
      s.style.width = `${size}px`;
      s.style.height = `${size}px`;
      s.style.borderRadius = "50%";
      s.style.background = "#fff";
      s.style.opacity = rand(0.2, 0.9);
      if (!prefersReducedMotion) {
        s.style.animation = `twinkle ${rand(2, 6)}s ease-in-out ${rand(0, 4)}s infinite`;
      }
      container.appendChild(s);
    }

    // A few floating hearts drifting up through the night sky
    if (!prefersReducedMotion) {
      const heartCount = window.innerWidth < 600 ? 6 : 10;
      for (let i = 0; i < heartCount; i++) {
        const h = document.createElement("span");
        h.textContent = "♡";
        h.style.position = "absolute";
        h.style.left = `${rand(0, 100)}%`;
        h.style.bottom = `-20px`;
        h.style.fontSize = `${rand(12, 22)}px`;
        h.style.color = "rgba(255, 217, 232, 0.5)";
        h.style.animation = `floatUp ${rand(8, 16)}s linear ${rand(0, 8)}s infinite`;
        container.appendChild(h);
      }
      const style = document.createElement("style");
      style.textContent = `
        @keyframes floatUp {
          0%   { transform: translateY(0) translateX(0); opacity: 0; }
          10%  { opacity: 1; }
          90%  { opacity: 1; }
          100% { transform: translateY(-110vh) translateX(20px); opacity: 0; }
        }`;
      document.head.appendChild(style);
    }
  }

  /* ----------------------------------------------------------------------
     CONFETTI BURST (canvas-free, lightweight DOM confetti)
     ---------------------------------------------------------------------- */
  function confettiBurst(originEl, options = {}) {
    if (prefersReducedMotion) return;
    const colors = ["#ffd9e8", "#e8b4b8", "#e5d4ff", "#fff8f0", "#ffb8d6"];
    const count = options.count || 28;
    const rect = originEl
      ? originEl.getBoundingClientRect()
      : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 0, height: 0 };
    const originX = rect.left + rect.width / 2;
    const originY = rect.top + rect.height / 2;

    for (let i = 0; i < count; i++) {
      const piece = document.createElement("div");
      const isHeart = Math.random() < 0.3;
      piece.textContent = isHeart ? "♡" : "";
      piece.style.position = "fixed";
      piece.style.left = `${originX}px`;
      piece.style.top = `${originY}px`;
      piece.style.width = isHeart ? "auto" : `${rand(6, 10)}px`;
      piece.style.height = isHeart ? "auto" : `${rand(6, 10)}px`;
      piece.style.fontSize = isHeart ? `${rand(10, 16)}px` : "";
      piece.style.background = isHeart ? "transparent" : pick(colors);
      piece.style.color = pick(colors);
      piece.style.borderRadius = Math.random() < 0.5 ? "50%" : "3px";
      piece.style.pointerEvents = "none";
      piece.style.zIndex = "700";
      piece.style.opacity = "1";

      const angle = rand(0, Math.PI * 2);
      const distance = rand(60, 160);
      const dx = Math.cos(angle) * distance;
      const dy = Math.sin(angle) * distance - rand(40, 90); // bias upward
      const rotation = rand(-360, 360);

      piece.animate(
        [
          { transform: "translate(0, 0) rotate(0deg)", opacity: 1 },
          { transform: `translate(${dx}px, ${dy}px) rotate(${rotation}deg)`, opacity: 1, offset: 0.7 },
          { transform: `translate(${dx * 1.15}px, ${dy + 120}px) rotate(${rotation * 1.4}deg)`, opacity: 0 },
        ],
        { duration: rand(900, 1500), easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
      );

      document.body.appendChild(piece);
      setTimeout(() => piece.remove(), 1600);
    }
  }

  /* ----------------------------------------------------------------------
     TOAST NOTIFICATIONS (cute floating message bubbles)
     ---------------------------------------------------------------------- */
  function showToast() {
    const container = $("#toastContainer");
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `<span>💗</span><span>${pick(TOAST_MESSAGES)}</span>`;

    // Random corner position
    const corners = ["top-left", "top-right", "bottom-left", "bottom-right"];
    const corner = pick(corners);
    const margin = window.innerWidth < 600 ? 14 : 28;
    const topOffset = rand(80, 160);

    if (corner.includes("top")) {
      toast.style.top = `${topOffset}px`;
    } else {
      toast.style.bottom = `${rand(40, 120)}px`;
    }
    if (corner.includes("left")) {
      toast.style.left = `${margin}px`;
    } else {
      toast.style.right = `${margin}px`;
    }

    container.appendChild(toast);
    setTimeout(() => toast.remove(), 5200);
  }

  function startToastLoop() {
    // First toast after a gentle delay, then repeat at randomized intervals
    const schedule = () => {
      const delay = rand(14000, 26000); // not annoying — every 14-26s
      setTimeout(() => {
        showToast();
        schedule();
      }, delay);
    };
    schedule();
  }

  /* ----------------------------------------------------------------------
     SCROLL REVEAL
     ---------------------------------------------------------------------- */
  // Shared IntersectionObserver instance + a registration function so any
  // element created later (e.g. the 20 reason cards, which are built by
  // initReasonsGrid AFTER this runs) can still be hooked into scroll
  // reveal instead of being silently skipped and stuck at opacity: 0.
  let revealObserver = null;
  let revealFallbackMode = false; // true if IntersectionObserver unsupported or reduced motion is on

  function registerReveal(el) {
    if (!el) return;
    if (revealFallbackMode) {
      el.classList.add("is-visible");
      return;
    }
    if (revealObserver) {
      revealObserver.observe(el);
    } else {
      // Observer not ready for some reason — fail safe to visible rather
      // than risk a permanently invisible element.
      el.classList.add("is-visible");
    }
  }

  function initScrollReveal() {
    if (!("IntersectionObserver" in window) || prefersReducedMotion) {
      revealFallbackMode = true;
      $$(".reveal").forEach((el) => el.classList.add("is-visible"));
      return;
    }
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    $$(".reveal").forEach((el) => registerReveal(el));
  }

  /* ----------------------------------------------------------------------
     QUIZ LOGIC
     ---------------------------------------------------------------------- */
  function initHeartTrail() {
    const trail = $("#heartTrail");
    trail.innerHTML = "";
    QUIZ_QUESTIONS.forEach((_, i) => {
      const span = document.createElement("span");
      span.className = "trail-heart";
      span.textContent = "♡";
      span.dataset.index = i;
      trail.appendChild(span);
    });
    updateHeartTrail(0);
  }

  function updateHeartTrail(activeIndex) {
    const hearts = $$(".trail-heart");
    hearts.forEach((h, i) => {
      h.classList.toggle("filled", i < activeIndex);
      h.classList.toggle("current", i === activeIndex);
    });
    $("#heartTrail").setAttribute("aria-valuenow", String(activeIndex));
  }

  function renderQuestion(index, direction = "in") {
    const stage = $("#quizCardStage");
    stage.innerHTML = "";

    const data = QUIZ_QUESTIONS[index];
    const card = document.createElement("div");
    card.className = "quiz-card glass-card entering";

    const numEl = document.createElement("p");
    numEl.className = "quiz-question-num";
    numEl.textContent = `Question ${index + 1} of ${QUIZ_QUESTIONS.length}`;

    const qEl = document.createElement("h3");
    qEl.className = "quiz-question";
    qEl.textContent = data.q;

    const optionsEl = document.createElement("div");
    optionsEl.className = "quiz-options";
    const letters = ["A", "B", "C", "D"];

    data.options.forEach((opt, i) => {
      const btn = document.createElement("button");
      btn.className = "quiz-option";
      btn.innerHTML = `<span class="quiz-option-letter">${letters[i]}</span><span>${opt}</span>`;
      btn.addEventListener("click", () => handleAnswer(btn, optionsEl));
      optionsEl.appendChild(btn);
    });

    card.appendChild(numEl);
    card.appendChild(qEl);
    card.appendChild(optionsEl);
    stage.appendChild(card);

    updateHeartTrail(index);
  }

  function handleAnswer(selectedBtn, optionsEl) {
    // Disable all options, mark selection
    $$(".quiz-option", optionsEl).forEach((b) => (b.disabled = true));
    selectedBtn.classList.add("selected");

    confettiBurst(selectedBtn, { count: 22 });
    answeredCount++;

    setTimeout(() => {
      showResponseCard();
    }, 480);
  }

  function showResponseCard() {
    const stage = $("#quizCardStage");
    const card = stage.querySelector(".quiz-card");
    if (card) {
      card.classList.remove("entering");
      card.classList.add("leaving");
    }

    setTimeout(() => {
      stage.innerHTML = "";
      const response = document.createElement("div");
      response.className = "quiz-card glass-card entering quiz-response";

      const isLast = currentQuestionIndex === QUIZ_QUESTIONS.length - 1;

      response.innerHTML = `
        <p class="quiz-response-emoji">${pick(RESPONSE_EMOJIS)}</p>
        <p class="quiz-response-text">${pick(RESPONSE_MESSAGES)}</p>
        <button class="btn btn-primary quiz-next-btn">${isLast ? "See my result" : "Next question"} <span class="btn-icon">${isLast ? "💗" : "→"}</span></button>
      `;

      stage.appendChild(response);
      updateHeartTrail(currentQuestionIndex + 1);

      response.querySelector(".quiz-next-btn").addEventListener("click", () => {
        if (isLast) {
          showResultCard();
        } else {
          currentQuestionIndex++;
          const outgoing = response;
          outgoing.classList.remove("entering");
          outgoing.classList.add("leaving");
          setTimeout(() => renderQuestion(currentQuestionIndex), 350);
        }
      });
    }, 350);
  }

  function showResultCard() {
    $("#quizWrap").hidden = true;
    const resultCard = $("#resultCard");
    resultCard.hidden = false;
    resultCard.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "center" });
    confettiBurst(resultCard, { count: 60 });
    setTimeout(() => confettiBurst(resultCard, { count: 40 }), 300);
  }

  function initQuiz() {
    initHeartTrail();

    $("#beginQuizBtn").addEventListener("click", () => {
      $("#quizIntro").hidden = true;
      $("#quizWrap").hidden = false;
      currentQuestionIndex = 0;
      renderQuestion(0);
    });

    $("#startQuizBtn").addEventListener("click", () => {
      $("#quiz-section").scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
    });

    $("#unlockReasonsBtn").addEventListener("click", () => {
      $("#reasons-section").scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
  }

  /* ----------------------------------------------------------------------
     REASONS GRID
     ---------------------------------------------------------------------- */
  function initReasonsGrid() {
    const grid = $("#reasonsGrid");
    REASONS.forEach((reason, i) => {
      const card = document.createElement("div");
      card.className = "reason-card reveal";
      card.style.transitionDelay = `${(i % 10) * 0.04}s`;

      card.innerHTML = `
        <div class="reason-card-inner">
          <div class="reason-face reason-front">
            <p class="reason-num">#${i + 1}</p>
            <p class="reason-label">Reason</p>
            <p class="reason-front-icon">${REASON_ICONS[i]}</p>
          </div>
          <div class="reason-face reason-back">
            <p>${reason}</p>
          </div>
        </div>
      `;

      const isTouch = window.matchMedia("(hover: none)").matches;

      card.addEventListener("click", () => {
        if (isTouch) {
          // On touch devices, open a modal instead of relying on hover/flip for readability
          openReasonModal(i + 1, reason);
        } else {
          card.classList.toggle("flipped");
        }
      });

      // Keyboard accessibility
      card.setAttribute("tabindex", "0");
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", `Reason number ${i + 1}`);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          card.click();
        }
      });

      grid.appendChild(card);
      registerReveal(card);
    });

    // Safety net: if for any reason a reveal element (including these
    // cards) never gets its is-visible class — observer failure, a card
    // sitting fully in view with no scroll event to trigger it on some
    // browsers, etc. — force it visible after a short delay so content
    // can never be stuck invisible.
    setTimeout(() => {
      $$(".reason-card.reveal:not(.is-visible)").forEach((el) => el.classList.add("is-visible"));
    }, 1200);
  }

  function openReasonModal(num, text) {
    const titleEl = $("#reasonModalTitle");
    const textEl = $("#reasonModalText");
    const overlay = $("#reasonModalOverlay");
    if (!titleEl || !textEl || !overlay) {
      console.error("[modal] Reason modal elements missing — cannot open.", { titleEl, textEl, overlay });
      return;
    }
    titleEl.textContent = `Reason #${num}`;
    textEl.textContent = text;
    openModal(overlay);
  }

  /* ----------------------------------------------------------------------
     MODALS (generic open/close, defensive against missing/null elements)
     ---------------------------------------------------------------------- */

  // Registry of every overlay currently known to the modal system.
  // Used by the global Escape failsafe so it never depends on a single
  // closure variable that might be stale or unset.
  const ALL_MODAL_OVERLAY_IDS = ["secretModalOverlay", "reasonModalOverlay"];

  function openModal(overlay) {
    if (!overlay) {
      console.error("[modal] openModal called with a null/undefined overlay.");
      return;
    }
    overlay.hidden = false;
    overlay.classList.add("is-open");
    document.body.style.overflow = "hidden";
    document.body.classList.add("modal-open");

    requestAnimationFrame(() => {
      const closeBtn = overlay.querySelector(".modal-close");
      if (closeBtn) {
        closeBtn.focus();
      } else {
        console.warn("[modal] No .modal-close button found inside overlay:", overlay.id || overlay);
      }
    });
  }

  function closeModal(overlay) {
    if (!overlay) {
      console.error("[modal] closeModal called with a null/undefined overlay.");
      return;
    }
    overlay.hidden = true;
    overlay.classList.remove("is-open");
    restoreScrollIfNoModalsOpen();
  }

  // Restores page scroll only if no other modal overlay is still open,
  // so closing one modal never re-enables scroll behind another that's
  // still showing.
  function restoreScrollIfNoModalsOpen() {
    const anyOpen = ALL_MODAL_OVERLAY_IDS.some((id) => {
      const el = document.getElementById(id);
      return el && !el.hidden;
    });
    if (!anyOpen) {
      document.body.style.overflow = "";
      document.body.classList.remove("modal-open");
    }
  }

  // Failsafe: force-close every known modal overlay and fully restore
  // the page, regardless of internal state. Safe to call any time.
  function forceCloseAllModals() {
    let closedAny = false;
    ALL_MODAL_OVERLAY_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el && !el.hidden) {
        el.hidden = true;
        el.classList.remove("is-open");
        closedAny = true;
      }
    });
    document.body.style.overflow = "";
    document.body.classList.remove("modal-open");
    if (closedAny) {
      console.info("[modal] Failsafe triggered — all overlays force-closed and scroll restored.");
    }
  }

  function wireModalCloseBehaviors(overlay, closeButtonId) {
    if (!overlay) {
      console.error(`[modal] Cannot wire close behaviors — overlay element not found (expected for #${closeButtonId}'s modal).`);
      return;
    }

    // Defensive: make sure this overlay starts hidden unless explicitly
    // intended otherwise. Prevents any accidental "open on load" state
    // caused by stray markup, cached DOM state, or a missing `hidden` attr.
    if (!overlay.hasAttribute("data-modal-intentionally-open")) {
      overlay.hidden = true;
      overlay.classList.remove("is-open");
    }

    const closeBtn = closeButtonId ? document.getElementById(closeButtonId) : overlay.querySelector(".modal-close");
    if (closeBtn) {
      closeBtn.addEventListener("click", () => closeModal(overlay));
    } else {
      console.error(`[modal] Close button #${closeButtonId} not found — X button will not work for this modal.`);
    }

    // Click outside the modal content closes it.
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) closeModal(overlay);
    });
  }

  function initModals() {
    const secretOverlay = $("#secretModalOverlay");
    const secretHeartBtn = $("#secretHeart");

    if (secretHeartBtn && secretOverlay) {
      secretHeartBtn.addEventListener("click", () => {
        openModal(secretOverlay);
        const secretModal = $("#secretModal");
        if (secretModal) confettiBurst(secretModal, { count: 36 });
      });
    } else {
      console.error("[modal] Secret heart button or its overlay is missing from the DOM.", {
        secretHeartBtn,
        secretOverlay,
      });
    }
    wireModalCloseBehaviors(secretOverlay, "secretModalClose");

    const reasonOverlay = $("#reasonModalOverlay");
    wireModalCloseBehaviors(reasonOverlay, "reasonModalClose");

    // Global Escape failsafe: always closes every open modal, no matter
    // what else on the page may have broken. This listener is independent
    // of any specific overlay reference above.
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" || e.key === "Esc") {
        forceCloseAllModals();
      }
    });
  }

  /* ----------------------------------------------------------------------
     MISC INTERACTIONS: scroll hint, back to top, background click hearts
     ---------------------------------------------------------------------- */
  function initMiscInteractions() {
    $("#scrollHint").addEventListener("click", () => {
      $("#quiz-section").scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
    });

    $("#backToTopBtn").addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });

    // Tiny hidden interaction: hearts pop when clicking empty background areas
    document.addEventListener("click", (e) => {
      const isInteractive = e.target.closest(
        "button, a, .quiz-option, .reason-card, .modal, input, textarea"
      );
      if (isInteractive) return;
      spawnClickHeart(e.clientX, e.clientY);
    });
  }

  function spawnClickHeart(x, y) {
    if (prefersReducedMotion) return;
    const heart = document.createElement("span");
    heart.className = "click-heart";
    heart.textContent = pick(["♡", "❤", "✦"]);
    heart.style.left = `${x - 8}px`;
    heart.style.top = `${y - 8}px`;
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 1000);
  }

  /* ----------------------------------------------------------------------
     INIT
     ---------------------------------------------------------------------- */
  // Each init runs in isolation: if one throws (e.g. a missing element on
  // an unexpected page variant), it's logged and the rest still run. This
  // guarantees modal wiring and the Escape failsafe always get a chance to
  // execute even if something earlier in the list is broken.
  function safeInit(name, fn) {
    try {
      fn();
    } catch (err) {
      console.error(`[init] "${name}" failed and was skipped:`, err);
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    safeInit("initCustomCursor", initCustomCursor);
    safeInit("initParticles", initParticles);
    safeInit("initHeroSparkles", initHeroSparkles);
    safeInit("initFinaleStars", initFinaleStars);
    safeInit("initScrollReveal", initScrollReveal);
    safeInit("initQuiz", initQuiz);
    safeInit("initReasonsGrid", initReasonsGrid);
    safeInit("initModals", initModals);
    safeInit("initMiscInteractions", initMiscInteractions);
    safeInit("startToastLoop", startToastLoop);

    // Absolute last line of defense: confirm no modal overlay is left in
    // an open state at the end of initial page load.
    forceCloseAllModals();
  });
})();
