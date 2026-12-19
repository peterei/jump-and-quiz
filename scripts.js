const qs = [
  {
    title: "NIVEAU 01 · LES BASES DE L'IA",
    sub: "Le Couloir Toxique",
    hint: "Saut calibré à mi-hauteur ! Le sol est inondé d'acide.\nPrends l'échelle, saute de dalle en dalle et baisse-toi [↓] sous le tuyau.",
    q: "Que signifie le sigle « IA » en français ?",
    a: ["Intelligence Artificielle", "Informatique Automatisée", "Interaction Avancée", "Ingénierie Algorithmique"],
    c: 0,
    ok: "Parfait ! L'Intelligence Artificielle reproduit des fonctions cognitives grâce à des algorithmes.",
    no: "Incorrect ! IA signifie Intelligence Artificielle.",
    obstacles: [
      { type: "hazard_spill", x: 190, y: 284, w: 250, h: 12 },
      { type: "ladder", x: 140, y: 190, w: 26, h: 106 },
      { type: "platform", x: 140, y: 190, w: 75, h: 14 },
      { type: "platform", x: 255, y: 172, w: 60, h: 14 },
      { type: "ladder", x: 350, y: 130, w: 26, h: 140 },
      { type: "platform", x: 350, y: 130, w: 120, h: 14 },
      { type: "blocks", x: 470, y: 130, w: 35, h: 166 },
      { type: "platform", x: 530, y: 210, w: 70, h: 14 },
      { type: "overhead_pipe", x: 650, y: 200, w: 90, h: 62 }
    ]
  },
  {
    title: "NIVEAU 02 · HISTOIRE DE L'INFORMATIQUE",
    sub: "Le Parcours Aérien",
    hint: "Un parcours aérien ! Saute sur la première dalle, traverse le gouffre toxique, grimpe l'échelle, rampe sous le tuyau [↓] et saute de plateforme en plateforme jusqu'à la sortie.",
    q: "Quel mathématicien a imaginé en 1950 un test pour évaluer si une machine est 'intelligente' ?",
    a: ["Ada Lovelace", "Alan Turing", "John von Neumann", "Claude Shannon"],
    c: 1,
    ok: "Brillant ! Le Test de Turing compare les réponses écrites d'une machine à celles d'un humain.",
    no: "Non ! C'est le britannique Alan Turing.",
    obstacles: [
      { type: "blocks", x: 180, y: 110, w: 30, h: 186 },
      { type: "ladder", x: 120, y: 110, w: 26, h: 186 },
      { type: "platform", x: 120, y: 110, w: 90, h: 14 },
      { type: "platform", x: 210, y: 120, w: 130, h: 14 },
      { type: "overhead_banner", x: 230, y: 30, w: 85, h: 52 },
      { type: "hazard_spill", x: 210, y: 284, w: 380, h: 12 },
      { type: "ladder", x: 390, y: 130, w: 26, h: 120 },
      { type: "platform", x: 390, y: 130, w: 70, h: 14 },
      { type: "platform", x: 490, y: 170, w: 60, h: 14 },
      { type: "platform", x: 580, y: 210, w: 60, h: 14 },
      { type: "blocks", x: 690, y: 256, w: 30, h: 40 }
    ]
  },
  {
    title: "NIVEAU 03 · MACHINE LEARNING",
    sub: "Le Grand Gouffre de Données",
    hint: "Toute la partie basse est corrompue. Prends appui sur le bloc,\ngrimpe l'échelle, rampe sous le conduit de données [↓] et rejoins la sortie.",
    q: "Quel sous-domaine de l'IA permet à un programme d'apprendre à partir de données ?",
    a: ["Le Machine Learning (Apprentissage automatique)", "Le Web Scraping", "La Compilation binaire", "La Cryptographie quantique"],
    c: 0,
    ok: "Exactement ! Le Machine Learning entraîne des modèles statistiques à généraliser sur des exemples.",
    no: "Faux ! C'est le Machine Learning (Apprentissage automatique).",
    obstacles: [
      { type: "blocks", x: 120, y: 256, w: 35, h: 40 },
      { type: "hazard_spill", x: 155, y: 284, w: 560, h: 12 },
      { type: "ladder", x: 165, y: 160, w: 26, h: 124 },
      { type: "platform", x: 165, y: 160, w: 65, h: 14 },
      { type: "platform", x: 265, y: 160, w: 55, h: 14 },
      { type: "platform", x: 345, y: 160, w: 90, h: 14 },
      { type: "overhead_pipe", x: 360, y: 70, w: 60, h: 52 },
      { type: "platform", x: 465, y: 160, w: 55, h: 14 },
      { type: "ladder", x: 545, y: 170, w: 26, h: 90 },
      { type: "platform", x: 545, y: 170, w: 65, h: 14 },
      { type: "platform", x: 635, y: 210, w: 60, h: 14 },
      { type: "blocks", x: 725, y: 256, w: 40, h: 40 }
    ]
  },
  {
    title: "NIVEAU 04 · RÉSEAUX PROFONDS",
    sub: "Le Labyrinthe du Neurone",
    hint: "Un seul passage déverrouillé ! Monte tout en haut de l'échelle,\nrampe sous le faisceau synaptique [↓] et amorce la descente par les piliers.",
    q: "De quel organe biologique les 'réseaux de neurones artificiels' s'inspirent-ils ?",
    a: ["Du cœur humain", "Du cerveau biologique", "De l'ADN cellulaire", "Du système musculaire"],
    c: 1,
    ok: "Bravo ! Ils imitent l'organisation synaptique des neurones du cerveau.",
    no: "Erreur ! Ils s'inspirent des neurones du cerveau.",
    obstacles: [
      { type: "blocks", x: 170, y: 110, w: 30, h: 186 },
      { type: "ladder", x: 110, y: 110, w: 26, h: 186 },
      { type: "platform", x: 110, y: 110, w: 90, h: 14 },
      { type: "platform", x: 200, y: 120, w: 120, h: 14 },
      { type: "overhead_banner", x: 220, y: 30, w: 80, h: 52 },
      { type: "hazard_spill", x: 200, y: 284, w: 460, h: 12 },
      { type: "ladder", x: 360, y: 130, w: 26, h: 110 },
      { type: "platform", x: 360, y: 130, w: 65, h: 14 },
      { type: "platform", x: 455, y: 165, w: 55, h: 14 },
      { type: "platform", x: 540, y: 200, w: 55, h: 14 },
      { type: "platform", x: 625, y: 235, w: 55, h: 14 }
    ]
  },
  {
    title: "NIVEAU 05 · MODÈLES LLM",
    sub: "L'Épreuve Finale de l'IA",
    hint: "Le parcours ultime : enchaîne les échelles et paliers étroits,\nglisse sous la dernière banderole [↓] pour atteindre le quiz ultime.",
    q: "Que désigne un 'LLM' comme GPT-4, Claude ou Mistral ?",
    a: ["Un protocole de sécurité réseau", "Un Grand Modèle de Langage (Large Language Model)", "Un format de compression vidéo", "Une carte graphique spéciale"],
    c: 1,
    ok: "Félicitations ! Un Large Language Model est entraîné pour comprendre et générer du texte de manière probabiliste.",
    no: "Dommage ! LLM signifie Large Language Model (Grand Modèle de Langage).",
    obstacles: [
      { type: "blocks", x: 95, y: 256, w: 35, h: 40 },
      { type: "hazard_spill", x: 130, y: 284, w: 610, h: 12 },
      { type: "ladder", x: 140, y: 150, w: 26, h: 124 },
      { type: "platform", x: 140, y: 150, w: 65, h: 14 },
      { type: "platform", x: 235, y: 150, w: 50, h: 14 },
      { type: "ladder", x: 315, y: 110, w: 26, h: 120 },
      { type: "platform", x: 315, y: 110, w: 80, h: 14 },
      { type: "platform", x: 415, y: 110, w: 90, h: 14 },
      { type: "overhead_banner", x: 425, y: 20, w: 70, h: 52 },
      { type: "platform", x: 535, y: 150, w: 55, h: 14 },
      { type: "ladder", x: 615, y: 170, w: 26, h: 80 },
      { type: "platform", x: 615, y: 170, w: 65, h: 14 },
      { type: "platform", x: 700, y: 215, w: 50, h: 14 }
    ]
  }
];

const c = document.getElementById("c"), ctx = c.getContext("2d");
const fxCanvas = document.getElementById("fx"), fxCtx = fxCanvas.getContext("2d");
const $ = id => document.getElementById(id);
const groundY = 296, keys = {};
let idx = 0, score = 0, locked = false, walkTick = 0;
let p = { x: 50, y: groundY - 48, vx: 0, vy: 0, w: 28, h: 48, duck: false, onGround: true, dir: 1, onLadder: false };
let blocks = [];
let fxParticles = [];

function setupLevel() {
  p.x = 50;
  p.y = groundY - 48;
  p.vx = 0;
  p.vy = 0;
  p.duck = false;
  p.onGround = true;
  p.onLadder = false;
  p.dir = 1;

  const lvl = qs[idx];
  blocks = lvl.obstacles;
  $("lvl-sub").textContent = lvl.title;
  $("lvl-title").textContent = lvl.sub;
  $("lvl-hint").innerHTML = lvl.hint.replace(/\n/g, "<br>");
  $("hud-lvl").textContent = `■ IA · PARCOURS ${idx + 1} / ${qs.length}`;
}

onkeydown = e => {
  if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(e.key)) e.preventDefault();
  keys[e.key] = true;
};
onkeyup = e => keys[e.key] = false;

function triggerFireworks() {
  const palette = ["#ffd166", "#06d6a0", "#118ab2", "#ef476f", "#f72585", "#7209b7", "#4cc9f0", "#ffffff"];
  for (let burst = 0; burst < 4; burst++) {
    setTimeout(() => {
      const bx = 160 + Math.random() * 540;
      const by = 60 + Math.random() * 140;
      const col = palette[Math.floor(Math.random() * palette.length)];
      const col2 = palette[Math.floor(Math.random() * palette.length)];
      for (let i = 0; i < 48; i++) {
        const angle = (Math.PI * 2 * i) / 48 + (Math.random() - 0.5) * 0.25;
        const speed = 2.4 + Math.random() * 6.2;
        fxParticles.push({
          x: bx,
          y: by,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          color: Math.random() > 0.4 ? col : col2,
          size: 2.5 + Math.random() * 3,
          alpha: 1,
          decay: 0.014 + Math.random() * 0.012,
          gravity: 0.08
        });
      }
    }, burst * 170);
  }
}

function triggerWrongAnimation() {
  const card = document.querySelector(".card");
  card.classList.remove("shake");
  void card.offsetWidth;
  card.classList.add("shake");

  for (let i = 0; i < 35; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 2 + Math.random() * 4.5;
    fxParticles.push({
      x: (p.x || 430) + (Math.random() - 0.5) * 60,
      y: (p.y || 180) + (Math.random() - 0.5) * 40,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      color: Math.random() > 0.3 ? "#ef233c" : "#d90429",
      size: 3 + Math.random() * 3,
      alpha: 1,
      decay: 0.026 + Math.random() * 0.02,
      gravity: 0.1
    });
  }
}

function drawBg() {
  const skyPalettes = [
    ["#0d1b2a", "#1b263b"],
    ["#14213d", "#22333b"],
    ["#0b2027", "#213e3b"],
    ["#1b1924", "#3c2f41"],
    ["#2b0914", "#4d1927"]
  ];
  const pal = skyPalettes[idx % skyPalettes.length];
  const g = ctx.createLinearGradient(0, 0, 0, groundY);
  g.addColorStop(0, pal[0]);
  g.addColorStop(1, pal[1]);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, c.width, groundY);

  ctx.fillStyle = "rgba(255, 255, 255, 0.04)";
  for (let x = 30; x < c.width; x += 60) {
    ctx.fillRect(x, 40, 2, groundY - 40);
  }

  ctx.fillStyle = idx === 0 ? "#334155" : idx === 3 ? "#3d2836" : "#1f3529";
  ctx.fillRect(0, groundY, c.width, c.height - groundY);
  ctx.strokeStyle = "#0f1912";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, groundY);
  ctx.lineTo(c.width, groundY);
  ctx.stroke();
}

function drawBlocks() {
  ctx.lineWidth = 3;
  ctx.strokeStyle = "#0f1912";

  blocks.forEach(b => {
    if (b.type === "blocks") {
      ctx.fillStyle = "#7d8597";
      ctx.fillRect(b.x, b.y, b.w, b.h);
      ctx.strokeRect(b.x, b.y, b.w, b.h);
      ctx.fillStyle = "#adb5bd";
      for (let by = b.y + 4; by < b.y + b.h - 4; by += 16) {
        ctx.fillRect(b.x + 3, by, b.w - 6, 2);
      }
    } else if (b.type === "ladder") {
      ctx.fillStyle = "#d4a373";
      ctx.fillRect(b.x, b.y, 4, b.h);
      ctx.fillRect(b.x + b.w - 4, b.y, 4, b.h);
      ctx.strokeRect(b.x, b.y, 4, b.h);
      ctx.strokeRect(b.x + b.w - 4, b.y, 4, b.h);
      ctx.fillStyle = "#bc6c25";
      for (let ry = b.y + 8; ry < b.y + b.h - 4; ry += 12) {
        ctx.fillRect(b.x + 2, ry, b.w - 4, 3);
        ctx.strokeRect(b.x + 2, ry, b.w - 4, 3);
      }
    } else if (b.type === "hazard_spill") {
      ctx.fillStyle = "#2dc653";
      ctx.fillRect(b.x, b.y, b.w, b.h);
      ctx.strokeRect(b.x, b.y, b.w, b.h);
      ctx.fillStyle = "#b7efc5";
      for (let px = b.x + 8; px < b.x + b.w - 8; px += 18) {
        ctx.fillRect(px, b.y + 2, 4, 4);
      }
      ctx.fillStyle = "#081c15";
      ctx.font = "bold 9px monospace";
      ctx.fillText("☠ DANGER TOXIQUE - ACCÈS CONDAMNÉ", b.x + 6, b.y - 4);
    } else if (b.type === "overhead_pipe") {
      ctx.fillStyle = "#5c677d";
      ctx.fillRect(b.x + 10, 0, 8, b.y);
      ctx.fillRect(b.x + b.w - 18, 0, 8, b.y);
      ctx.strokeRect(b.x + 10, 0, 8, b.y);
      ctx.strokeRect(b.x + b.w - 18, 0, 8, b.y);
      ctx.fillStyle = "#e76f51";
      ctx.fillRect(b.x, b.y, b.w, b.h);
      ctx.strokeRect(b.x, b.y, b.w, b.h);
      ctx.fillStyle = "#f4f1ea";
      ctx.font = "bold 10px monospace";
      ctx.fillText("RAMPER [↓]", b.x + 8, b.y + 28);
    } else if (b.type === "overhead_banner") {
      ctx.fillStyle = "#0f1912";
      ctx.fillRect(b.x + 8, 0, 4, b.y);
      ctx.fillRect(b.x + b.w - 12, 0, 4, b.y);
      ctx.fillStyle = "#e9c46a";
      ctx.fillRect(b.x, b.y, b.w, b.h);
      ctx.strokeRect(b.x, b.y, b.w, b.h);
      ctx.fillStyle = "#0f1912";
      ctx.font = "bold 10px monospace";
      ctx.fillText("PASSERELLE [↓]", b.x + 4, b.y + 26);
    } else if (b.type === "platform") {
      ctx.fillStyle = "#e76f51";
      ctx.fillRect(b.x, b.y, b.w, b.h);
      ctx.fillStyle = "#264653";
      ctx.fillRect(b.x + 4, b.y + 3, b.w - 8, 3);
      ctx.strokeRect(b.x, b.y, b.w, b.h);
    }
  });

  const gx = 805;
  ctx.fillStyle = "#0f1912";
  ctx.fillRect(gx, groundY - 90, 5, 90);
  ctx.fillStyle = "#f4a261";
  ctx.fillRect(gx + 5, groundY - 88, 34, 24);
  ctx.strokeStyle = "#0f1912";
  ctx.strokeRect(gx + 5, groundY - 88, 34, 24);
  ctx.fillStyle = "#0f1912";
  ctx.font = "bold 14px monospace";
  ctx.fillText("IA?", gx + 11, groundY - 71);
}

function drawPlayer() {
  const h = p.duck ? 32 : 48;
  const y = p.y + (48 - h);
  ctx.lineWidth = 3;
  ctx.strokeStyle = "#0f1912";

  const step = (p.onGround || p.onLadder) && Math.abs(p.vx + p.vy) > 0.2 ? Math.sin(walkTick * 0.35) * 4 : 0;
  ctx.fillStyle = "#2b2d42";
  ctx.fillRect(p.x + 5, y + h - 10 + step, 7, 10 - step);
  ctx.strokeRect(p.x + 5, y + h - 10 + step, 7, 10 - step);
  ctx.fillRect(p.x + 16, y + h - 10 - step, 7, 10 + step);
  ctx.strokeRect(p.x + 16, y + h - 10 - step, 7, 10 + step);

  ctx.fillStyle = "#1d3557";
  ctx.fillRect(p.x + 3, y + 14, 22, h - 24);
  ctx.strokeRect(p.x + 3, y + 14, 22, h - 24);
  ctx.fillStyle = "#f4f1ea";
  ctx.fillRect(p.x + 13, y + 18, 3, 3);

  ctx.fillStyle = "#f2c6a0";
  ctx.fillRect(p.x + 4, y + 2, 20, 14);
  ctx.strokeRect(p.x + 4, y + 2, 20, 14);
  ctx.fillStyle = "#5c3a21";
  ctx.fillRect(p.x + 3, y - 2, 22, 5);
  ctx.strokeRect(p.x + 3, y - 2, 22, 5);

  if (!p.onLadder) {
    const ex = p.dir > 0 ? 11 : 7;
    ctx.fillStyle = "#0f1912";
    ctx.fillRect(p.x + ex, y + 6, 3, 3);
    ctx.fillRect(p.x + ex + 6, y + 6, 3, 3);
  }
}

function renderFX() {
  fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
  for (let i = fxParticles.length - 1; i >= 0; i--) {
    const pt = fxParticles[i];
    pt.x += pt.vx;
    pt.y += pt.vy;
    pt.vy += pt.gravity;
    pt.vx *= 0.98;
    pt.alpha -= pt.decay;

    if (pt.alpha <= 0) {
      fxParticles.splice(i, 1);
      continue;
    }

    fxCtx.save();
    fxCtx.globalAlpha = Math.max(0, pt.alpha);
    fxCtx.fillStyle = pt.color;
    fxCtx.fillRect(Math.floor(pt.x), Math.floor(pt.y), pt.size, pt.size);
    fxCtx.restore();
  }
}

function openQuiz() {
  locked = true;
  const card = document.querySelector(".card");
  card.classList.remove("shake");
  const it = qs[idx];
  $("qtext").textContent = it.q;
  $("opts").innerHTML = "";
  $("fb").textContent = "";
  $("next").style.display = "none";

  it.a.forEach((t, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "opt";
    b.textContent = t;
    b.onclick = () => {
      document.querySelectorAll(".opt").forEach(x => x.disabled = true);
      if (i === it.c) {
        b.classList.add("ok");
        score++;
        $("scr").textContent = `SCORE : ${score} / ${qs.length}`;
        $("fb").textContent = it.ok;
        triggerFireworks();
      } else {
        b.classList.add("no");
        document.querySelectorAll(".opt")[it.c].classList.add("ok");
        $("fb").textContent = it.no;
        triggerWrongAnimation();
      }
      $("next").style.display = "inline-block";
    };
    $("opts").appendChild(b);
  });
  $("modal").style.display = "flex";
}

$("next").onclick = () => {
  $("modal").style.display = "none";
  idx++;
  if (idx < qs.length) {
    setupLevel();
    locked = false;
  } else {
    const note = Math.round((score / qs.length) * 20);
    $("qtext").textContent = `Épreuve terminée ! Tu as obtenu ${score}/${qs.length} (soit ${note}/20).`;
    $("opts").innerHTML = "";
    $("fb").textContent = note >= 10 ? "Félicitations, tu as surmonté tous les obstacles de l'IA !" : "Encore un effort d'entraînement sur les parcours et le quiz IA !";
    if (note >= 10) triggerFireworks(); else triggerWrongAnimation();
    $("next").textContent = "Rejouer ↺";
    $("next").style.display = "inline-block";
    $("modal").style.display = "flex";
    $("next").onclick = () => location.reload();
  }
};

function update() {
  if (!locked) {
    const ladderObj = blocks.find(b => b.type === "ladder" &&
      p.x + p.w > b.x - 4 &&
      p.x < b.x + b.w + 4 &&
      p.y + 48 > b.y &&
      p.y < b.y + b.h
    );

    p.onLadder = !!ladderObj;
    p.duck = !!keys.ArrowDown && !p.onLadder;
    const speed = p.duck ? 2.2 : 4.0;

    if (keys.ArrowLeft) {
      p.vx = -speed;
      p.dir = -1;
    } else if (keys.ArrowRight) {
      p.vx = speed;
      p.dir = 1;
    } else {
      p.vx = 0;
    }

    if (p.onLadder) {
      if (keys.ArrowUp) p.vy = -3.0;
      else if (keys.ArrowDown) p.vy = 3.0;
      else p.vy = 0;
      if (keys.ArrowUp && (keys.ArrowLeft || keys.ArrowRight)) p.vy = -6.5;
    } else {
      if (keys.ArrowUp && p.onGround && !p.duck) {
        p.vy = -8.2;
        p.onGround = false;
      }
      p.vy += 0.6;
    }

    p.x += p.vx;
    p.x = Math.max(10, Math.min(c.width - p.w - 10, p.x));

    const pTop = p.duck ? p.y + 16 : p.y;
    const pBottom = p.y + 48;

    blocks.forEach(b => {
      const isOverhead = b.type && b.type.startsWith("overhead");
      if (b.type === "hazard_spill") {
        if (p.x + p.w > b.x && p.x < b.x + b.w && pBottom > b.y + 2) {
          triggerWrongAnimation();
          p.x = 50;
          p.y = groundY - 48;
          p.vx = 0;
          p.vy = 0;
        }
      } else if (isOverhead) {
        if (!p.duck) { // Only block horizontally if not ducking
          if (pTop < b.y + b.h && pBottom > b.y && p.x + p.w > b.x && p.x < b.x + b.w) {
            if (p.vx > 0) p.x = b.x - p.w;
            if (p.vx < 0) p.x = b.x + b.w;
          }
        }
      } else if (b.type === "platform" || b.type === "ladder") {
        // standard passage
      } else {
        if (p.x + p.w > b.x && p.x < b.x + b.w && pBottom > b.y + 4 && pTop < b.y + b.h) {
          if (p.vx > 0) p.x = b.x - p.w;
          if (p.vx < 0) p.x = b.x + b.w;
        }
      }
    });

    p.y += p.vy;
    p.onGround = false;

    blocks.forEach(b => {
      if (["platform", "blocks"].includes(b.type)) {
        if (
          p.x + p.w > b.x &&
          p.x < b.x + b.w &&
          p.y + 48 >= b.y &&
          p.y + 48 - p.vy <= b.y + Math.max(10, p.vy + 2) &&
          p.vy >= 0
        ) {
          p.y = b.y - 48;
          p.vy = 0;
          p.onGround = true;
        }
      }
    });

    if (p.y + 48 >= groundY) {
      p.y = groundY - 48;
      p.vy = 0;
      p.onGround = true;
    }

    if (Math.abs(p.vx) > 0.2 || (p.onLadder && Math.abs(p.vy) > 0.2)) walkTick++;
    if (p.x >= 785) openQuiz();
  }

  drawBg();
  drawBlocks();
  drawPlayer();
  renderFX();
  requestAnimationFrame(update);
}

setupLevel();
update();