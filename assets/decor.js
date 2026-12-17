/* Hand-drawn SVG artwork for the invitation: coloured ceremony icons,
   temple toran with bells, pink flower corners, elephants and lotus. */
(function () {
  const G = `<linearGradient id="gGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6e3a6"/><stop offset=".5" stop-color="#d4a94a"/><stop offset="1" stop-color="#a87b2c"/></linearGradient>`;
  let uid = 0;
  const id = p => p + (++uid);

  /* ---------------- ceremony icons (48×48, full colour) ---------------- */
  const ICON = {
    kalash() {
      const c = id("cu");
      return `<defs><radialGradient id="${c}" cx=".35" cy=".35" r=".8"><stop offset="0" stop-color="#f1a65b"/><stop offset=".6" stop-color="#c8702a"/><stop offset="1" stop-color="#8a4515"/></radialGradient></defs>
      <g fill="#4f8a3a"><ellipse cx="17" cy="13" rx="2.6" ry="7" transform="rotate(-50 17 13)"/><ellipse cx="31" cy="13" rx="2.6" ry="7" transform="rotate(50 31 13)"/><ellipse cx="20" cy="10" rx="2.4" ry="7" transform="rotate(-22 20 10)" fill="#5fa046"/><ellipse cx="28" cy="10" rx="2.4" ry="7" transform="rotate(22 28 10)" fill="#5fa046"/></g>
      <circle cx="24" cy="10" r="5.2" fill="#8b5a2b"/><path d="M21 6 q3 -4 6 0" stroke="#5c3a17" stroke-width="1.2" fill="none"/>
      <path d="M17 16 h14 v4 h-14z" fill="#b7652a"/><ellipse cx="24" cy="16" rx="8.5" ry="2" fill="#e8c36a"/>
      <path d="M11 28 C11 38 17 43 24 43 C31 43 37 38 37 28 C37 22 32 20 24 20 C16 20 11 22 11 28Z" fill="url(#${c})"/>
      <path d="M12.5 27 Q24 31 35.5 27" stroke="#c0392b" stroke-width="2.2" fill="none"/>
      <g fill="#ffd36b"><circle cx="17" cy="28.4" r=".9"/><circle cx="24" cy="29.6" r=".9"/><circle cx="31" cy="28.4" r=".9"/></g>
      <path d="M22 33 h4 M24 31 v4" stroke="#c0392b" stroke-width="1.3"/>
      <ellipse cx="20" cy="25" rx="2" ry="4" fill="#fff" opacity=".25" transform="rotate(30 20 25)"/>`;
    },
    mandap() {
      return `<path d="M5 17 Q24 1 43 17 Z" fill="#c0392b"/><path d="M5 17 Q24 1 43 17" fill="none" stroke="#e8c36a" stroke-width="1.4"/>
      <circle cx="24" cy="5" r="2" fill="#e8c36a"/><path d="M24 7 v-6" stroke="#e8c36a" stroke-width="1"/>
      <path d="M6 17 q2.5 4 5 0 q2.5 4 5 0 q2.5 4 5 0 q2.5 4 5 0 q2.5 4 5 0 q2.5 4 5 0 q2.5 4 6 0" fill="#e8c36a"/>
      <g fill="url(#gGold)"><rect x="8" y="19" width="3" height="21" rx="1"/><rect x="37" y="19" width="3" height="21" rx="1"/><rect x="5" y="40" width="38" height="3.5" rx="1"/></g>
      <g fill="#f28c28"><circle cx="9.5" cy="23" r="1.4"/><circle cx="9.5" cy="27" r="1.4" fill="#e74c3c"/><circle cx="9.5" cy="31" r="1.4"/><circle cx="38.5" cy="23" r="1.4"/><circle cx="38.5" cy="27" r="1.4" fill="#e74c3c"/><circle cx="38.5" cy="31" r="1.4"/></g>
      <path d="M20 40 l2-6 h4 l2 6z" fill="#a0522d"/><path d="M24 34 q-3 -3 0 -7 q3 4 0 7z" fill="#f39c12"/><path d="M24 33 q-1.5 -2 0 -4 q1.5 2 0 4z" fill="#ffe08a"/>`;
    },
    gift() {
      return `<rect x="9" y="20" width="30" height="21" rx="2" fill="#b71c3a"/><rect x="7" y="15" width="34" height="7" rx="2" fill="#d32f4f"/>
      <rect x="21.5" y="15" width="5" height="26" fill="url(#gGold)"/><rect x="9" y="27" width="30" height="3" fill="url(#gGold)" opacity=".85"/>
      <path d="M24 15 C18 6 11 9 14 13 C16 15 20 15 24 15 C28 15 32 15 34 13 C37 9 30 6 24 15Z" fill="url(#gGold)"/>
      <circle cx="24" cy="15" r="2.2" fill="#e8c36a"/>
      <g fill="#ffd36b" opacity=".9"><circle cx="13" cy="35" r=".9"/><circle cx="33" cy="35" r=".9"/><circle cx="15" cy="24" r=".7"/><circle cx="34" cy="24" r=".7"/></g>`;
    },
    thali() {
      return `<ellipse cx="24" cy="30" rx="20" ry="9" fill="url(#gGold)"/><ellipse cx="24" cy="29" rx="16.5" ry="7" fill="#f3dc95"/>
      <ellipse cx="15" cy="27" rx="5" ry="2.6" fill="#b8892e"/><ellipse cx="15" cy="26.4" rx="4" ry="1.9" fill="#f4b400"/>
      <ellipse cx="24" cy="24.5" rx="5" ry="2.6" fill="#b8892e"/><ellipse cx="24" cy="23.9" rx="4" ry="1.9" fill="#6aa84f"/>
      <ellipse cx="33" cy="27" rx="5" ry="2.6" fill="#b8892e"/><ellipse cx="33" cy="26.4" rx="4" ry="1.9" fill="#d35400"/>
      <ellipse cx="24" cy="32" rx="6" ry="2.4" fill="#e8c27a"/><ellipse cx="24" cy="31.4" rx="6" ry="2.2" fill="#f2d39a" stroke="#c99a52" stroke-width=".5"/>
      <path d="M19 14 q2 -3 0 -6 M24 13 q2 -3 0 -6 M29 14 q2 -3 0 -6" stroke="#c9a24a" stroke-width="1.2" fill="none" stroke-linecap="round"/>`;
    },
    haldi() {
      return `<path d="M7 24 h34 C40 35 33 41 24 41 C15 41 8 35 7 24Z" fill="url(#gGold)"/><ellipse cx="24" cy="24" rx="17" ry="4" fill="#f4b400"/>
      <ellipse cx="24" cy="23.4" rx="14" ry="2.6" fill="#ffd54f"/><path d="M10 29 Q24 34 38 29" stroke="#a87b2c" stroke-width=".8" fill="none"/>
      <path d="M30 18 c3 -2 7 -2 9 0 c-1 2 -4 3 -6 2 c-1 1 -2 1 -3 0z" fill="#e67e22"/><path d="M33 17 c1 -2 3 -3 5 -3" stroke="#e67e22" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M14 21 C10 12 16 5 22 6 C22 13 18 18 14 21Z" fill="#5fa046"/><path d="M14 21 C16 15 18 10 22 6" stroke="#3d7a2b" stroke-width=".8" fill="none"/>`;
    },
    music() {
      return `<ellipse cx="17" cy="20" rx="9" ry="3" fill="#7b4a22"/><path d="M8 20 v15 c0 3 18 3 18 0 v-15" fill="#a0612f"/><ellipse cx="17" cy="20" rx="9" ry="3" fill="#f3e2c0"/><ellipse cx="17" cy="20" rx="3.5" ry="1.2" fill="#222"/>
      <path d="M8.5 24 l17 6 M25.5 24 l-17 6" stroke="#5a3417" stroke-width=".7"/>
      <ellipse cx="33" cy="26" rx="8" ry="2.8" fill="#9aa0a6"/><path d="M25 26 c-1 6 1 12 8 13 c7 -1 9 -7 8 -13" fill="url(#gGold)"/><ellipse cx="33" cy="26" rx="8" ry="2.8" fill="#f3e2c0"/><ellipse cx="33" cy="26" rx="3.2" ry="1.1" fill="#222"/>
      <g fill="#8c1d2c"><path d="M36 6 v9" stroke="#8c1d2c" stroke-width="1.4"/><ellipse cx="34.3" cy="15.3" rx="2.2" ry="1.6"/><path d="M36 6 q4 1 4 4" stroke="#8c1d2c" stroke-width="1.4" fill="none"/>
      <path d="M12 4 v8" stroke="#8c1d2c" stroke-width="1.3"/><ellipse cx="10.5" cy="12.2" rx="2" ry="1.5"/></g>`;
    },
    horse() {
      return `<path d="M13 44 L15 29 C12 23 14 14 21 10 L23 3 L26.5 8.5 C34 10 41 17 41 26 C41 29.5 38 30.5 35.5 28.5 L30 24.5 C27.5 30 28 37 31 44 Z" fill="#fffaf0" stroke="#b9975b" stroke-width="1"/>
      <path d="M21 10 C17 14 15 20 16 27 C14 22 14 15 18 11Z" fill="#e8c36a"/><path d="M23 3 l-1 8" stroke="#b9975b" stroke-width=".8"/>
      <circle cx="30" cy="16" r="1.3" fill="#3b2a1a"/><path d="M38 26 q1.5 .5 2 -1" stroke="#b9975b" stroke-width=".8" fill="none"/>
      <path d="M21.5 12.5 Q26 11.5 29.5 9.5 M27 11 L33 25 M32.5 24 Q36.5 27.5 40.5 25.5" stroke="#c0392b" stroke-width="1.7" fill="none" stroke-linecap="round"/>
      <g fill="#e8c36a"><circle cx="25" cy="12" r="1.1"/><circle cx="30" cy="17.5" r="1.1"/><circle cx="33" cy="25" r="1.4"/><circle cx="37" cy="27" r="1"/></g>
      <path d="M24 4 C22 -1 28 -1 27 3" fill="#c0392b"/><circle cx="25.3" cy="4.5" r="1.4" fill="#e8c36a"/>
      <path d="M15 38 h15" stroke="#c0392b" stroke-width="3"/><path d="M15 38 h15" stroke="#e8c36a" stroke-width="1" stroke-dasharray="1.5 1.5"/>`;
    },
    fire() {
      return `<path d="M8 33 h32 l-4 10 h-24z" fill="#b5651d"/><path d="M8 33 h32" stroke="url(#gGold)" stroke-width="2.4"/>
      <path d="M10 37 h28 M12 40.5 h24" stroke="#8a4515" stroke-width=".7"/><path d="M16 33 v10 M24 33 v10 M32 33 v10" stroke="#8a4515" stroke-width=".6"/>
      <path d="M24 4 C31 12 33 18 31 23 C34 21 35 18 34 15 C39 21 38 29 32 32 H16 C10 29 9 22 13 17 C13 21 15 23 17 23 C14 16 18 9 24 4Z" fill="#e8501c"/>
      <path d="M24 12 C28 17 29 22 27 26 C29 25 30 23 30 21 C32 25 31 30 27 32 H21 C17 30 16 26 18 22 C18 25 20 26 21 26 C19 21 21 16 24 12Z" fill="#f7a21b"/>
      <path d="M24 20 C26 23 26.5 27 25 30 C24 31 22 31 21.5 29.5 C21 27 22.5 24 24 20Z" fill="#ffe27a"/>`;
    },
    namaste() {
      return `<path d="M23.5 42 L23.5 15 C23.5 10 22 6 20 4 C17.5 6 16.5 10 16.5 15 L13 26 C12 29 12.5 31 14 33 L19 40 Z" fill="#f1c27d"/>
      <path d="M24.5 42 L24.5 15 C24.5 10 26 6 28 4 C30.5 6 31.5 10 31.5 15 L35 26 C36 29 35.5 31 34 33 L29 40 Z" fill="#e8b06a"/>
      <path d="M20 4 C21 9 22 13 23.5 15 M28 4 C27 9 26 13 24.5 15" stroke="#c98d4a" stroke-width=".7" fill="none"/>
      <path d="M14 33 l5 7 M34 33 l-5 7" stroke="#c98d4a" stroke-width=".6"/><path d="M19.5 9 L21.5 19 M17.5 13 L19.5 22 M28.5 9 L26.5 19 M30.5 13 L28.5 22" stroke="#c98d4a" stroke-width=".6" fill="none"/><path d="M16 26 q3 -3 6 1 M32 26 q-3 -3 -6 1" stroke="#c98d4a" stroke-width=".8" fill="none"/>
      <rect x="13" y="40" width="22" height="3" rx="1.5" fill="#c0392b"/><rect x="13" y="43.5" width="22" height="2.2" rx="1.1" fill="url(#gGold)"/>
      <g fill="#c0392b" opacity=".55"><circle cx="20" cy="22" r="1.2"/><circle cx="28" cy="22" r="1.2"/><path d="M19 27 q1 2 2 0 M27 27 q1 2 2 0" stroke="#c0392b" stroke-width=".7" fill="none"/></g>`;
    },
  };
  const icon = name => `<svg viewBox="0 0 48 48" aria-hidden="true"><defs>${G}</defs>${(ICON[name] || ICON.fire)()}</svg>`;

  /* ---------------- bells ---------------- */
  const bell = (x, y, len, delay) => `<g class="bell" style="animation-delay:${delay}s">
    <path d="M${x} ${y} v${len}" stroke="#b68b3c" stroke-width="1"/>
    <circle cx="${x}" cy="${y + len * .35}" r="2.2" fill="#e74c3c"/><circle cx="${x}" cy="${y + len * .62}" r="2" fill="#f28c28"/>
    <path d="M${x - 7} ${y + len + 13} C${x - 7} ${y + len + 3} ${x - 4} ${y + len} ${x} ${y + len} C${x + 4} ${y + len} ${x + 7} ${y + len + 3} ${x + 7} ${y + len + 13} l2 2.5 h-18z" fill="url(#gGold)" stroke="#9a7330" stroke-width=".6"/>
    <circle cx="${x}" cy="${y + len + 17.5}" r="2" fill="#b68b3c"/></g>`;

  /* ---------------- temple toran (arch header) ---------------- */
  function toran() {
    const arch = "M14 132 V66 C14 46 32 36 54 36 C64 22 82 17 98 24 C112 9 138 6 152 17 C166 5 188 2 200 10 C212 2 234 5 248 17 C262 6 288 9 302 24 C318 17 336 22 346 36 C368 36 386 46 386 66 V132";
    const marigold = x => Array.from({length: 9}, (_, i) => `<circle cx="${x}" cy="${44 + i * 9}" r="3.6" fill="${i % 3 === 1 ? "#e74c3c" : "#f28c28"}"/>`).join("") + `<circle cx="${x}" cy="${44 + 9 * 9}" r="2" fill="#5fa046"/>`;
    return `<svg viewBox="0 0 400 150" preserveAspectRatio="xMidYMin meet" aria-hidden="true"><defs>${G}</defs>
      <path class="draw" pathLength="1" d="${arch}" fill="none" stroke="url(#gGold)" stroke-width="2.4"/>
      <path class="draw d2" pathLength="1" d="${arch}" fill="none" stroke="#c9a24a" stroke-width=".9" transform="translate(10 10) scale(.95 .93)"/>
      <path class="draw d3" pathLength="1" d="M60 46 q140 -36 280 0" fill="none" stroke="#c9a24a" stroke-width=".6" stroke-dasharray="2 4"/>
      <g class="garland">${marigold(28)}${marigold(372)}</g>
      ${bell(78, 30, 22, 0)}${bell(140, 14, 30, .5)}${bell(260, 14, 30, .25)}${bell(322, 30, 22, .75)}
      <g fill="url(#gGold)"><circle cx="200" cy="10" r="4"/><path d="M200 -2 q5 7 0 11 q-5 -4 0 -11z"/></g>
    </svg>`;
  }

  /* ---------------- pink flower corner ---------------- */
  function flower(cx, cy, r, c1, c2, rot = 0) {
    let p = "";
    for (let i = 0; i < 5; i++) p += `<ellipse cx="${cx}" cy="${cy - r * .55}" rx="${r * .42}" ry="${r * .58}" transform="rotate(${rot + i * 72} ${cx} ${cy})" fill="${c1}"/>`;
    for (let i = 0; i < 5; i++) p += `<ellipse cx="${cx}" cy="${cy - r * .32}" rx="${r * .25}" ry="${r * .35}" transform="rotate(${rot + 36 + i * 72} ${cx} ${cy})" fill="${c2}"/>`;
    return p + `<circle cx="${cx}" cy="${cy}" r="${r * .18}" fill="#e8b83a"/>`;
  }
  const leaf = (x, y, l, a, c = "#6f9a4f") => `<path d="M${x} ${y} q${l * .35} ${-l * .28} ${l} 0 q${-l * .65} ${l * .28} ${-l} 0z" transform="rotate(${a} ${x} ${y})" fill="${c}"/>`;
  function corner() {
    return `<svg viewBox="0 0 140 140" aria-hidden="true">
      <path d="M2 138 C20 100 40 80 80 66 M2 138 C30 120 60 112 104 116" stroke="#6f9a4f" stroke-width="1.6" fill="none"/>
      ${leaf(24, 112, 30, -62)}${leaf(40, 90, 28, -30, "#86ad62")}${leaf(58, 78, 26, -10)}${leaf(52, 124, 30, -8, "#86ad62")}${leaf(78, 116, 26, 12)}${leaf(14, 96, 24, -96, "#86ad62")}
      ${flower(34, 104, 22, "#f2a7b5", "#e47b92", 10)}${flower(70, 92, 15, "#f7c3cd", "#ec97a8", 30)}${flower(16, 70, 13, "#f7c3cd", "#ec97a8", 0)}
      ${flower(92, 122, 10, "#f2a7b5", "#e47b92", 20)}
      <g fill="#e8b83a"><circle cx="86" cy="64" r="2.4"/><circle cx="104" cy="112" r="2"/><circle cx="8" cy="52" r="2"/><circle cx="96" cy="76" r="1.6"/></g>
    </svg>`;
  }

  /* ---------------- elephants + lotus ---------------- */
  function elephant(flip) {
    const t = flip ? `transform="translate(360 0) scale(-1 1)"` : "";
    return `<g ${t}><g class="ele" style="transform-origin:70px 110px">
      <path d="M22 60 C20 40 40 30 62 31 C72 31 79 34 84 39 C90 31 106 32 111 45 C114 53 113 60 110 65 C108 74 110 86 116 90 C119 92 118 97 113 96 C104 92 102 80 101 72 C99 72 97 72 95 74 L95 104 L85 104 L84 80 C74 84 58 84 50 81 L50 104 L40 104 L39 79 C30 76 24 69 22 60Z" fill="#f4e7cc" stroke="#b68b3c" stroke-width="1.2"/>
      <path d="M82 42 C72 42 70 58 78 66 C84 70 90 62 88 50 Z" fill="#ecdab6" stroke="#b68b3c" stroke-width="1"/>
      <circle cx="98" cy="49" r="1.6" fill="#4a2c16"/>
      <path d="M104 70 q8 3 11 -2" stroke="#fffdf6" stroke-width="3" stroke-linecap="round" fill="none"/>
      <path d="M22 60 q-7 6 -5 18" stroke="#b68b3c" stroke-width="1.4" fill="none"/>
      <path d="M44 33 C54 30 68 30 77 35 L75 66 C64 71 52 71 42 66 Z" fill="#8c1d2c" stroke="url(#gGold)" stroke-width="2"/>
      <path d="M45 62 C55 66 64 66 74 62" stroke="#e8c36a" stroke-width="1" stroke-dasharray="2 2" fill="none"/>
      <g fill="#e8c36a"><circle cx="60" cy="48" r="4"/><circle cx="52" cy="40" r="1.4"/><circle cx="68" cy="40" r="1.4"/><circle cx="52" cy="58" r="1.4"/><circle cx="68" cy="58" r="1.4"/></g>
      <path d="M99 36 q6 -2 10 4 l-3 6 q-4 -5 -9 -4z" fill="url(#gGold)"/>
      <path d="M86 104 h9 M41 104 h9" stroke="#e8c36a" stroke-width="2"/>
    </g></g>`;
  }
  function lotus() {
    const pet = (a, c, s = 1) => `<path d="M180 112 C${180 - 9 * s} ${96} ${180 - 6 * s} ${80} 180 ${72 + (1 - s) * 14} C${180 + 6 * s} ${80} ${180 + 9 * s} ${96} 180 112Z" fill="${c}" transform="rotate(${a} 180 112)"/>`;
    return `<g class="lotus" style="transform-origin:180px 112px">
      <path d="M148 116 q32 -10 64 0 q-32 8 -64 0z" fill="#6f9a4f"/>
      ${pet(-62, "#f7c3cd", .8)}${pet(62, "#f7c3cd", .8)}${pet(-36, "#f2a7b5", .9)}${pet(36, "#f2a7b5", .9)}${pet(-14, "#ec8fa3")}${pet(14, "#ec8fa3")}${pet(0, "#e47b92")}
      <circle cx="180" cy="104" r="2.5" fill="#e8b83a"/>
    </g>`;
  }
  function elephants() {
    return `<svg viewBox="0 0 360 120" aria-hidden="true"><defs>${G}</defs>${elephant(false)}${elephant(true)}${lotus()}</svg>`;
  }

  /* ---------------- save-the-date parchment scroll ---------------- */
  function scroll() {
    const blooms = (y, flip) => `<g transform="${flip ? `translate(0 ${2 * y}) scale(1 -1)` : ""}">
      ${leaf(128, y + 2, 26, -160, "#86ad62")}${leaf(272, y + 2, 26, -20, "#86ad62")}${leaf(150, y - 2, 22, -120)}${leaf(250, y - 2, 22, -60)}
      ${flower(160, y, 11, "#f2a7b5", "#e47b92", 10)}${flower(200, y - 3, 14, "#cdbbe6", "#a98fd1", 0)}${flower(240, y, 11, "#f7c3cd", "#ec97a8", 20)}
      ${flower(132, y + 3, 7, "#cdbbe6", "#a98fd1")}${flower(268, y + 3, 7, "#f2a7b5", "#e47b92")}
      <g fill="#e8b83a"><circle cx="182" cy="${y + 10}" r="2"/><circle cx="220" cy="${y + 9}" r="2"/></g></g>`;
    const roll = x => `<rect x="${x}" y="12" width="30" height="226" rx="15" fill="url(#rollG)" stroke="#c9a36a" stroke-width=".8"/>
      <ellipse cx="${x + 15}" cy="16" rx="15" ry="5" fill="#f6e7c6" stroke="#c9a36a" stroke-width=".8"/><ellipse cx="${x + 15}" cy="16" rx="5" ry="1.8" fill="#d6b781"/>`;
    return `<svg viewBox="0 0 400 250" aria-hidden="true"><defs>
      <linearGradient id="parchG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f8ecd2"/><stop offset=".5" stop-color="#f3e2bd"/><stop offset="1" stop-color="#ecd5a6"/></linearGradient>
      <linearGradient id="rollG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d9bd8c"/><stop offset=".45" stop-color="#fbefd2"/><stop offset="1" stop-color="#cfae78"/></linearGradient>
      <radialGradient id="parchV" cx=".5" cy=".5" r=".7"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#8a5a1c" stop-opacity=".18"/></radialGradient></defs>
      <path d="M50 26 Q120 18 200 24 Q280 30 350 22 L350 226 Q280 234 200 228 Q120 222 50 230 Z" fill="url(#parchG)"/>
      <path d="M50 26 Q120 18 200 24 Q280 30 350 22 L350 226 Q280 234 200 228 Q120 222 50 230 Z" fill="url(#parchV)"/>
      ${roll(30)}${roll(340)}
      ${blooms(30, false)}${blooms(222, true)}
    </svg>`;
  }

  /* ---------------- morning-rituals illustration ---------------- */
  function rituals() {
    const at = (name, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${ICON[name]()}</g>`;
    return `<svg viewBox="0 0 400 300" aria-hidden="true"><defs>${G}
      <radialGradient id="ritBg" cx=".5" cy=".55" r=".75"><stop offset="0" stop-color="#fff4e2"/><stop offset=".7" stop-color="#fbe3d6"/><stop offset="1" stop-color="#f3d3cf"/></radialGradient></defs>
      <rect width="400" height="300" fill="url(#ritBg)"/>
      <g opacity=".5" fill="none" stroke="#d9b25e" stroke-width="1"><circle cx="200" cy="170" r="110"/><circle cx="200" cy="170" r="96" stroke-dasharray="3 5"/></g>
      <path d="M0 0 h400 v18 q-20 22 -40 0 q-20 22 -40 0 q-20 22 -40 0 q-20 22 -40 0 q-20 22 -40 0 q-20 22 -40 0 q-20 22 -40 0 q-20 22 -40 0 q-20 22 -40 0 q-20 22 -40 0 z" fill="#f2a7b5" opacity=".55"/>
      ${bell(60, 0, 34, 0)}${bell(340, 0, 34, .6)}
      <ellipse cx="200" cy="262" rx="150" ry="14" fill="#e9c9a9" opacity=".6"/>
      ${at("mandap", 52, 150, 2.4)}${at("gift", 252, 168, 2.1)}${at("kalash", 132, 96, 3.5)}
      <g transform="translate(0 300) scale(1 -1)">${leaf(8, 18, 40, -40)}${flower(30, 30, 18, "#f2a7b5", "#e47b92")}</g>
      <g transform="translate(400 300) scale(-1 -1)">${leaf(8, 18, 40, -40)}${flower(30, 30, 18, "#f7c3cd", "#ec97a8")}</g>
    </svg>`;
  }

  /* ---------------- royal venue palace (gold line art) ---------------- */
  function palace() {
    const cusp = (x, w, top, bot) => `M${x - w} ${bot} V${top + w * .95} C${x - w} ${top + w * .45} ${x - w * .45} ${top + w * .22} ${x} ${top} C${x + w * .45} ${top + w * .22} ${x + w} ${top + w * .45} ${x + w} ${top + w * .95} V${bot}`;
    const dome = (x, w, base, tip) => `M${x - w} ${base} C${x - w} ${base - (base - tip) * .55} ${x - w * .35} ${base - (base - tip) * .78} ${x} ${tip} C${x + w * .35} ${base - (base - tip) * .78} ${x + w} ${base - (base - tip) * .55} ${x + w} ${base}Z`;
    const finial = (x, y, h) => `<path d="M${x} ${y} v${-h}"/><circle cx="${x}" cy="${y - h - 2}" r="1.8" fill="url(#vG)" stroke="none"/>`;
    const minaret = x => `
      <path class="draw" pathLength="1" d="M${x - 9} 198 L${x - 7} 98 H${x + 7} L${x + 9} 198"/>
      <path d="M${x - 12} 152 h24 M${x - 12} 148 h24 M${x - 11} 114 h22 M${x - 11} 110 h22 M${x - 10} 98 h20 l-2 -5 h-16z"/>
      <path d="${cusp(x, 3, 126, 138)}"/><path d="${cusp(x, 3.5, 166, 182)}"/>
      <path class="vfill" fill="#fbf1dd" d="${dome(x, 8, 93, 72)}"/>${finial(x, 72, 6)}`;
    const chhatri = x => `
      <path d="M${x - 14} 116 V101 M${x - 5} 116 V101 M${x + 5} 116 V101 M${x + 14} 116 V101 M${x - 17} 101 h34"/>
      <path class="vfill" fill="#fbf1dd" d="${dome(x, 14, 101, 76)}"/>${finial(x, 76, 7)}
      <path d="M${x - 12} 101 q3 -5 6 0 q3 -5 6 0 q3 -5 6 0 q3 -5 6 0" />`;
    const lantern = x => `
      <path d="M${x} 214 V168"/><path d="M${x - 6} 168 h12 l-2 -14 h-8z"/><path d="M${x - 3} 154 l3 -5 l3 5"/>
      <circle class="vfill" cx="${x}" cy="161" r="9" fill="rgba(255,196,96,.28)" stroke="none"/>
      <circle cx="${x}" cy="161" r="2.2" fill="#f0a93b" stroke="none"/>`;
    let dentils = "";
    for (let x = 94; x <= 266; x += 8) dentils += `M${x} 120 v4 `;
    const arches = [112, 140, 220, 248].map(x => `<path d="${cusp(x, 9, 158, 198)}"/><path d="M${x - 9} 198 h18" />`).join("");
    const windows = [104, 124, 236, 256].map(x => `<path d="${cusp(x, 6, 128, 146)}"/><path d="M${x - 8} 146 h16"/>`).join("");
    return `<svg viewBox="0 0 360 226" aria-hidden="true"><defs>
      <linearGradient id="vG" x1="0" y1="0" x2="360" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#9a7330"/><stop offset=".3" stop-color="#d9b25e"/><stop offset=".5" stop-color="#f1d98f"/><stop offset=".7" stop-color="#d9b25e"/><stop offset="1" stop-color="#9a7330"/></linearGradient>
      <radialGradient id="vGlow" cx=".5" cy=".55" r=".6"><stop offset="0" stop-color="#f6e3b0" stop-opacity=".55"/><stop offset="1" stop-color="#f6e3b0" stop-opacity="0"/></radialGradient></defs>
      <ellipse class="vfill" cx="180" cy="128" rx="170" ry="96" fill="url(#vGlow)"/>
      <g fill="none" stroke="url(#vG)" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round">
        ${minaret(66)}${minaret(294)}
        <path class="draw" pathLength="1" d="M90 198 V120 H270 V198"/>
        <path d="M86 120 H274 M90 116 H270 ${dentils}"/>
        ${chhatri(108)}${chhatri(252)}
        <path d="M146 116 V107 H214 V116"/>
        <path class="vfill" fill="#fbf1dd" d="${dome(180, 34, 107, 50)}"/>
        <path class="draw d2" pathLength="1" d="${dome(180, 34, 107, 50)}"/>
        <path d="M150 107 q5 -8 10 0 q5 -8 10 0 q5 -8 10 0 q5 -8 10 0 q5 -8 10 0 q5 -8 10 0"/>
        <path d="M180 50 V36"/><path d="M175 31 q5 -7 10 0"/><circle cx="180" cy="34" r="2.4" fill="url(#vG)" stroke="none"/>
        ${windows}${arches}
        <path class="vfill" fill="rgba(140,29,44,.07)" d="${cusp(180, 18, 136, 198)}Z"/>
        <path class="draw d2" pathLength="1" d="${cusp(180, 18, 136, 198)}"/>
        <path d="${cusp(180, 12, 148, 198)}"/>
        <path d="M160 132 h40 M166 128 h28"/>
        <circle cx="180" cy="124" r="3" fill="#8c1d2c" stroke="none" opacity=".75"/>
        <path class="draw d3" pathLength="1" d="M60 198 H300 M70 204 H290 M80 210 H280"/>
        ${lantern(30)}${lantern(330)}
        <path class="draw d3" pathLength="1" d="M10 218 H150 M210 218 H350"/>
        <path d="M180 220 c-8 -2 -14 -8 -14 -14 c6 2 11 6 14 14 c3 -8 8 -12 14 -14 c0 6 -6 12 -14 14z M180 220 c-3 -6 -3 -13 0 -19 c3 6 3 13 0 19z" fill="rgba(236,143,163,.35)"/>
      </g>
      <g fill="#ec8fa3"><circle cx="48" cy="196" r="2.6"/><circle cx="54" cy="193" r="2"/><circle cx="312" cy="196" r="2.6"/><circle cx="306" cy="193" r="2"/></g>
      <g fill="#6f9a4f"><ellipse cx="44" cy="199" rx="4" ry="1.6"/><ellipse cx="316" cy="199" rx="4" ry="1.6"/></g>
    </svg>`;
  }

  window.ART = { icon, toran, corner, elephants, scroll, rituals, palace };
})();
