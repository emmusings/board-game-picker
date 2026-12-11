const theme = getComputedStyle(document.documentElement);
const ink = theme.getPropertyValue("--forest").trim();
const paperColors = new Map([
  ["Light", theme.getPropertyValue("--complexity-light").trim()],
  ["Medium", theme.getPropertyValue("--complexity-medium").trim()],
  ["Heavy", theme.getPropertyValue("--gold").trim()],
]);

export const gameTiles = new Map([
  ["Wingspan Asia", {
    motif: `<path d="M26 68q34 5 72-4M49 68l-5 10m39-12 7 10"/>
    <path d="M27 41q21-16 37-13c6-14 25-17 32-3l12 5-12 6c-1 19-17 28-33 27-14-1-22-7-30-16L17 55z" fill="currentColor" stroke="none"/>
    <path d="M44 40q16-3 32 0-13 15-27 9" stroke="var(--paper)"/><circle cx="87" cy="27" r="2" fill="var(--paper)" stroke="none"/>`,
  }],
  ["Finspan", {
    motif: `<path d="M24 46c13-18 38-20 52-5l19-12v25L76 45C60 62 38 62 24 46z" fill="currentColor" stroke="none"/>
    <circle cx="37" cy="44" r="2" fill="var(--paper)"/><path d="M11 18c9-7 17-7 26 0s17 7 26 0 17-7 26 0 17 7 26 0M11 72c9-7 17-7 26 0s17 7 26 0 17-7 26 0 17 7 26 0" stroke-width="2"/>`,
  }],
  ["The Castles of Burgundy", {
    motif: `<path d="M20 70h84M29 70V34h6v-7h5v7h6v36m32 0V34h6v-7h5v7h6v36M46 70V43h9v-8h14v8h9v27"/>
    <path d="M54 70V60a8 8 0 0 1 16 0v10M38 47v8m48-8v8M62 35V13l18 5-18 6M21 78h82"/>`,
  }],
  ["Lords of Waterdeep", {
    motif: `<path d="M17 63h90M25 63V38h20v25M49 63V27h24v36M78 63V37h20v26M48 27l13-16 13 16M25 39l10-13 10 13M78 39l10-13 10 13M59 63V50h5v13"/>
    <path d="M16 73c8 5 14 5 22 0 8 5 14 5 22 0 8 5 14 5 22 0 8 5 14 5 22 0" stroke-width="2"/><circle cx="93" cy="17" r="6"/>`,
  }],
  ["Carcassonne", {
    motif: `<rect x="25" y="15" width="74" height="64" rx="6"/><path d="M25 48h19q11 0 11 11v20M73 15v17M99 54H71"/>
    <path d="M51 27h7v-8h8v8h7V19h8v8h8v18H51z" fill="currentColor" stroke="none"/>
    <path d="M33 62l5-9 5 9zm48 5 5-9 5 9z" fill="currentColor" stroke="none"/>`,
  }],
  ["Survive: Escape from Atlantis!", {
    motif: `<path d="M19 60q11-12 30-14t47 2q10 5 12 12-17 8-47 7-28 0-42-7z" fill="currentColor" stroke="none"/>
    <path d="M65 49q4-13 0-26m0 0c-8-8-19-6-25 0 8-3 16-1 25 0zm0 0c3-10 10-14 20-11-8 2-11 6-20 11zm0 0c9-5 18-2 22 5-7-3-14-4-22-5zM14 76q8-5 16 0t16 0 16 0 16 0 16 0 16 0"/>
    <circle cx="30" cy="18" r="6"/>`,
  }],
  ["Forbidden Desert", {
    motif: `<circle cx="90" cy="27" r="13" fill="currentColor" stroke="none"/>
    <path d="M14 66q28-37 58-9 17-15 38-14M14 75q26-23 47-9 25-13 49-7"/>`,
  }],
  ["Parks", {
    motif: `<circle cx="86" cy="25" r="11" fill="currentColor" stroke="none"/>
    <path d="M15 66l29-40 13 17 15-20 33 43H15zM38 35l6 6 6-6M65 34l7 6 7-7M21 73h83"/>
    <path d="M31 54l-5 8h10zM95 59l-5 7h10z" fill="currentColor" stroke="none"/>`,
  }],
  ["Jaipur", {
    motif: `<path d="M18 65h88v-7H18zm8-7V36m72 22V36M20 36h84l-9-15H29zm19-15-5 15m19-15-2 15m20-15 2 15m12-15 5 15M31 75h62"/>
    <path d="M42 57l-6-9h19l-6 9zm17 0-6-9h19l-6 9zm17 0-6-9h19l-6 9z" fill="currentColor" stroke="none"/>`,
  }],
  ["7 Wonders Duel", {
    motif: `<path d="M27 41l35-22 35 22H27zM31 45h62M35 46v21M53 46v21M71 46v21M89 46v21M26 68h72M20 74h84"/>
    <path d="M62 8v7M16 23l5 4M108 23l-5 4" stroke-width="2"/>`,
  }],
  ["Splendor Duel", {
    motif: `<path d="M62 16l19 18-19 31-19-31zM43 34h38m-19-18-8 18 8 31 8-31-8-18M22 45l13-10 8 14-12 18zM102 45 89 35l-8 14 12 18zM62 70v9M15 30h10M20 25v10M99 20h10M104 15v10"/>`,
  }],
  ["Deep Sea Adventure", {
    motif: `<path d="M19 50q0-14 29-14h29q27 0 27 14T77 64H48Q19 64 19 50z" fill="currentColor" stroke="none"/>
    <path d="M53 35V23h17v6h-8v6M18 44l-7-5v22l7-5"/>
    <g fill="var(--paper)" stroke="none"><circle cx="46" cy="50" r="4"/><circle cx="62" cy="50" r="4"/><circle cx="78" cy="50" r="4"/></g><circle cx="102" cy="26" r="3"/><circle cx="111" cy="18" r="4"/>`,
  }],
  ["Scout", {
    motif: `<rect x="29" y="27" width="29" height="42" rx="4" transform="rotate(-19 43 48)"/><rect x="63" y="27" width="29" height="42" rx="4" transform="rotate(19 78 48)"/>
    <rect x="47" y="21" width="30" height="46" rx="4" fill="var(--paper)"/><path d="M62 32l8 11-8 12-8-12z" fill="currentColor" stroke="none"/><path d="M96 20h12M102 14v12M17 62h8M21 58v8" stroke-width="2"/>`,
  }],
  ["Maskmen", {
    motif: `<path d="M62 12c19 0 35 14 35 35 0 18-11 32-26 34H53C38 79 27 65 27 47c0-21 16-35 35-35z" fill="currentColor" stroke="none"/>
    <g stroke="var(--paper)" stroke-width="2.2"><path d="M62 16l-5 13 5 7 5-7-5-13zm-31 36 11 10-4 8m55-18L82 62l4 8M50 72h24"/>
    <path d="M36 42q11-9 23 2l-5 7q-12 4-18-9zm52 0q-11-9-23 2l5 7q12 4 18-9z" fill="var(--paper)"/></g>`,
  }],
]);

export function createGameTile({ title, complexity }) {
  const tile = gameTiles.get(title);
  const paper = paperColors.get(complexity);
  if (!tile || !paper) throw new Error(`Missing artwork or complexity color for ${title}`);
  const { motif } = tile;
  const image = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 144 144" style="--paper:${paper};color:${ink}">
    <rect width="144" height="144" rx="9" fill="${paper}"/>
    <rect x="5" y="5" width="134" height="134" rx="5" fill="none" stroke="currentColor" stroke-opacity=".32"/>
    <g transform="translate(5 22) scale(1.08)" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">${motif}</g>
  </svg>`;
  return `data:image/svg+xml,${encodeURIComponent(image)}`;
}
