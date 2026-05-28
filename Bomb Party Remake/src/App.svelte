<script lang="ts">
  import {
    currentRound,
    focusInputCallback as focusInput,
    gameData,
    init,
    start,
    submitWord,
  } from "./game.svelte";
  import SettingsMenu from "./lib/components/SettingsMenu.svelte";

  let settingsOpen = $state(true);
  let guessInput = $state<HTMLInputElement>();
  let guessInputValue = $state<string>("");

  function startGameCallback(difficulty: number, minTime: number) {
    settingsOpen = false;
    if (!start(difficulty, minTime)) {
      //fail
      settingsOpen = true;
    }
  }

  function submitWordCallback() {
    if (!guessInput || guessInput.value.length < 1) return;
    submitWord(guessInput.value);
    guessInputValue = "";
  }

  $effect(() => {
    init();
    focusInput.invoke = () => {
      if (guessInput) {
        guessInput.focus();
      }
    };
  });
</script>

<div class="p-3 w-screen h-screen flex">
  {#if settingsOpen}
    <SettingsMenu startCallback={startGameCallback}></SettingsMenu>
  {/if}

  {#if gameData.started}
    <div class="m-auto flex flex-col w-full items-center">
      <div class="text-8xl text-taupe-200 font-bold">
        {currentRound.combo}
      </div>
      {#if guessInput}
        <div class="flex flex-row text-taupe-400 font-bold text-2xl">
          <!-- if the guess contains the combo, highlight it -->
          {#if guessInputValue.toUpperCase().includes(currentRound.combo)}
            {@const comboStartIdx = guessInputValue
              .toUpperCase()
              .indexOf(currentRound.combo)}
            <!-- left -->
            <span
              >{guessInputValue.toUpperCase().substring(0, comboStartIdx)}</span
            >
            <!-- center -->
            <span
            class="text-emerald-600"
              >{guessInputValue
                .toUpperCase()
                .substring(
                  comboStartIdx,
                  currentRound.combo.length + comboStartIdx,
                )}</span
            >
            <!-- right -->
            <span
              >{guessInputValue
                .toUpperCase()
                .substring(currentRound.combo.length + comboStartIdx)}</span
            >
          {:else}
            <span>{guessInputValue.toUpperCase()}</span>
          {/if}
        </div>
      {/if}
    </div>
    <div class="w-screen absolute bottom-0 left-0 h-20 bg-taupe-700">
      <input
        bind:this={guessInput}
        bind:value={guessInputValue}
        oninput={(e) => {
          e.currentTarget.value = e.currentTarget.value.toUpperCase();
        }}
        onkeydown={(e) => {
          if (e.key == "Enter") {
            submitWordCallback();
          }
        }}
        class="focus:outline-none text-center bg-taupe-600 rounded-lg text-2xl text-taupe-200 block mx-auto mt-4 px-2 py-1"
        type="text"
      />
    </div>
  {/if}
</div>
