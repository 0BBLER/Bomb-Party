<script lang="ts">
  interface Props {
    startCallback: (difficulty: number, minTime: number) => void;
  }

  const { startCallback }: Props = $props();

  let settings = $state({ difficulty: 100, minTime: 10 });

  function startPressed() {
    if (settings.difficulty === null) return;
    if (settings.minTime === null) return;
    startCallback(settings.difficulty, settings.minTime);
  }
</script>

{#snippet Setting(text: string, isNumber: boolean, bind: keyof typeof settings)}
  <div>
    <div class="w-full bg-taupe-700 text-taupe-400 font-semibold p-1">
      {text}
    </div>
    <div class="px-2 py-3">
      <input
        type={isNumber ? "number" : "text"}
        min="1"
        class="font-sans focus:outline-white outline-taupe-700 outline-1 rounded-sm bg-taupe-800 text-taupe-200 px-2 py-1 w-full"
        bind:value={settings[bind]}
      />
    </div>
  </div>
{/snippet}

<div
  class="bg-taupe-900 absolute shadow-[0px_0px_10px_rgba(0,0,0,0.5)] top-0 left-0 h-screen w-80 flex flex-col"
>
  {@render Setting("Difficulty", true, "difficulty")}
  <!-- {@render Setting("Turn duration", true, "minTime")} -->
  <hr class="border-taupe-600 mb-3 w-5/6 block mx-auto" />
  <button
    class="font-sans block cursor-pointer outline-taupe-700 outline-1 rounded-sm bg-taupe-800 hover:bg-taupe-700 transition text-taupe-200 px-2 py-1 mx-auto"
    onclick={startPressed}>Start</button
  >
</div>
