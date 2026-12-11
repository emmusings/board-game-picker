import { createGameTile, gameTiles } from "./game-tiles.js?rev=gold-palette";

const form = document.querySelector("#filters");
const controls = document.querySelector("#filter-controls");
const playersSelect = document.querySelector("#players");
const timeSelect = document.querySelector("#playing-time");
const matchCount = document.querySelector("#match-count");
const pickAnnouncement = document.querySelector("#pick-announcement");
const notice = document.querySelector("#catalog-notice");
const grid = document.querySelector("#game-grid");
const template = document.querySelector("#game-template");
const moodInputs = [...form.querySelectorAll('input[name="mood"]')];
const experienceInputs = [...form.querySelectorAll('input[name="experience"]')];

const moods = new Map([
  ["quick-filler", game => game.playTime <= 30],
  ["strategy", game => game.categories.includes("Strategy")],
  ["cutthroat", game => game.interactionStyle.includes("cutthroat competitive")],
]);

const experiences = new Map([
  ["new", game => game.complexity === "Light"],
  ["regulars", game => game.complexity === "Medium" || game.complexity === "Heavy"],
  ["family", game => game.categories.includes("Family")],
]);

let catalog;
let matches = [];
let pickedGame = null;

function isGame(game) {
  return game && typeof game.title === "string" && game.title.trim() &&
    Number.isInteger(game.minPlayers) && Number.isInteger(game.maxPlayers) &&
    game.minPlayers > 0 && game.minPlayers <= game.maxPlayers &&
    Number.isInteger(game.playTime) && game.playTime > 0 &&
    Number.isInteger(game.setUpTeardown) && game.setUpTeardown >= 0 &&
    ["Light", "Medium", "Heavy"].includes(game.complexity) &&
    ["Low", "High"].includes(game.analysisParalysisRisk) &&
    [game.categories, game.coreMechanics, game.interactionStyle].every(tags =>
      Array.isArray(tags) && tags.length > 0 && tags.every(tag => typeof tag === "string"));
}

async function loadCatalog() {
  const response = await fetch("./games.json", { cache: "no-cache" });
  if (!response.ok) throw new Error(`games.json returned HTTP ${response.status}`);
  const games = await response.json();
  if (!Array.isArray(games) || !games.every(isGame)) {
    throw new Error("games.json does not contain a valid game catalog");
  }
  const missingTile = games.find(game => !gameTiles.has(game.title));
  if (missingTile) throw new Error(`No original artwork for ${missingTile.title}`);
  return games;
}

function configurePlayerOptions() {
  const playerCounts = new Set();
  for (const game of catalog) {
    for (let count = Math.max(2, game.minPlayers); count <= game.maxPlayers; count++) {
      playerCounts.add(count);
    }
  }
  for (const count of [...playerCounts].sort((a, b) => a - b)) {
    playersSelect.add(new Option(`${count} players`, count));
  }
}

function matchesPlayingTime(game, range) {
  const lowRisk = game.analysisParalysisRisk === "Low";
  const minutes = game.playTime + game.setUpTeardown + (lowRisk ? 0 : 10);
  switch (range) {
    case "": return true;
    case "short": return minutes < 30 ||
      (game.playTime === 30 && lowRisk && game.setUpTeardown <= 5);
    case "medium": return minutes >= 30 && minutes <= 60;
    case "long": return minutes >= 60;
    default: throw new Error(`Unknown playing time filter: ${range}`);
  }
}

function createCard(game) {
  const card = template.content.firstElementChild.cloneNode(true);
  const image = card.querySelector("img");
  image.addEventListener("error", () => {
    console.warn(`Thumbnail unavailable for ${game.title}: ${image.src}`);
    image.hidden = true;
    card.querySelector(".image-unavailable").hidden = false;
  }, { once: true });
  image.src = createGameTile(gameTiles.get(game.title));
  card.querySelector("h3").textContent = game.title;
  const players = game.minPlayers === game.maxPlayers ?
    game.minPlayers : `${game.minPlayers}\u2013${game.maxPlayers}`;
  card.querySelector(".game-players").textContent = `${players} ${players === 1 ? "player" : "players"}`;
  card.querySelector(".game-time").textContent = `${game.playTime} min`;
  const weight = card.querySelector(".game-weight");
  weight.textContent = game.complexity;
  weight.dataset.complexity = game.complexity;
  card.querySelector(".game-mechanic").textContent = game.coreMechanics[0];
  if (game === pickedGame) {
    card.classList.add("is-picked");
    card.querySelector(".pick-badge").hidden = false;
  }
  return card;
}

function renderResults() {
  const ordered = pickedGame ? [pickedGame, ...matches.filter(game => game !== pickedGame)] : matches;
  grid.replaceChildren(...ordered.map(createCard));
  matchCount.textContent = `${matches.length} ${matches.length === 1 ? "match" : "matches"}`;
  notice.hidden = matches.length > 0;
  notice.textContent = catalog.length ? "No matches. Try adjusting your filters." :
    "There are no games on the shelf yet.";
}

function applyFilters() {
  const selectedMoods = moodInputs.filter(input => input.checked).map(input => input.value);
  const selectedExperiences = experienceInputs.filter(input => input.checked).map(input => input.value);
  const players = Number(playersSelect.value);
  const timeRange = timeSelect.value;
  matches = catalog.filter(game =>
    (!players || (players >= game.minPlayers && players <= game.maxPlayers)) &&
    matchesPlayingTime(game, timeRange) &&
    selectedMoods.every(mood => moods.get(mood)(game)) &&
    (!selectedExperiences.length || selectedExperiences.some(experience => experiences.get(experience)(game))));
  pickedGame = null;
  pickAnnouncement.textContent = "";
  renderResults();
}

form.addEventListener("change", applyFilters);
form.addEventListener("submit", event => {
  event.preventDefault();
  if (!matches.length) {
    pickAnnouncement.textContent = notice.textContent;
    return;
  }
  const choices = pickedGame && matches.length > 1 ? matches.filter(game => game !== pickedGame) : matches;
  pickedGame = choices[Math.floor(Math.random() * choices.length)];
  renderResults();
  pickAnnouncement.textContent = `Tonight's pick: ${pickedGame.title}.`;
  grid.firstElementChild.scrollIntoView({ block: "nearest" });
});

try {
  catalog = await loadCatalog();
} catch (error) {
  console.error("Unable to load the game shelf:", error);
  notice.textContent = "Couldn't load the game shelf. Make sure the local server is running, then reload this page.";
}

if (catalog) {
  configurePlayerOptions();
  controls.disabled = false;
  applyFilters();
}
