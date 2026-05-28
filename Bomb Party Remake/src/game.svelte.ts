import { writable } from "svelte/store";

let wordList: string[] = [];
let combos: [string, number][] = [];

let difficulty = 100;
let minTime = 10;

let comboOptions: [string, number][] = [];

interface RoundData {
  startTime: number;
  endTime: number;
  combo: string;
  freq: number;
}

export let currentRound = $state<RoundData>({
  startTime: -1,
  endTime: -1,
  combo: "",
  freq: -1,
});

interface GameData {
  started: boolean;
  roundHistory: RoundData[];
}

const defaultGameData: GameData = { started: false, roundHistory: [] };

export let gameData = $state<GameData>(structuredClone(defaultGameData));
export let focusInputCallback = $state({ invoke: () => {} });

async function loadWordData() {
  const frequencies = await (
    await fetch(
      "https://raw.githubusercontent.com/0BBLER/Bomb-Party/refs/heads/main/data/freq.txt",
    )
  ).text();
  wordList = (
    await (
      await fetch(
        "https://raw.githubusercontent.com/0BBLER/Bomb-Party/refs/heads/main/data/dict.txt",
      )
    ).text()
  ).split("\n");
  //[freq, word]
  const frequenciesLines = frequencies
    .split("\n") //split by line
    .filter((line) => line) //remove undefined
    .map((line) => line.split(" ")); //split to freq, word

  combos = [];
  //add to map
  for (const [freq, combo] of frequenciesLines) {
    combos.push([combo, Number(freq)]);
  }

  combos.sort((a, b) => b[1] - a[1]);

  console.log(combos);

  console.log(`${Object.keys(combos).length} combos loaded`);
  console.log(`${wordList.length} words loaded`);
}

export async function init() {
  gameData.started = false;
  gameData.roundHistory = [];
  await loadWordData();
}

function setComboOptions() {
  comboOptions = [];
  for (const combo of combos) {
    //combos is sorted so this can happen
    if (combo[1] < difficulty) break;
    comboOptions.push(combo);
  }
}

function generateRound() {
  const combo = comboOptions[Math.floor(Math.random() * comboOptions.length)];
  currentRound.startTime = Date.now();
  currentRound.endTime = -1;
  currentRound.combo = combo[0];
  currentRound.freq = combo[1];

  requestAnimationFrame(focusInputCallback.invoke);
}

function nextRound() {
  gameData.roundHistory.push(currentRound);
  generateRound();
}

//returns if the word worked or not
export function submitWord(word: string): boolean {
  const wordCleaned = word.trim().toUpperCase();
  if (!wordCleaned.includes(currentRound.combo)) return false;
  if (!wordList.includes(wordCleaned)) return false;

  nextRound();
  return true;
}

export function start(difficulty_: number, minTime_: number): boolean {
  difficulty = difficulty_;
  minTime = minTime_;

  setComboOptions();
  if (comboOptions.length < 1) return false;

  console.log(`${comboOptions.length} options`);

  generateRound();
  gameData.started = true;
  gameData.roundHistory = [];

  return true;
}
