import { ref, computed, shallowRef, watch, nextTick } from 'vue';
import { ALGORITHMS } from '../algorithms/sorts';

function randomArray(size) {
  // Unique values 1..size, shuffled — uniqueness lets each value double as a
  // stable animation key (Vue's TransitionGroup can then FLIP-animate moves).
  const values = Array.from({ length: size }, (_, i) => i + 1);
  for (let i = values.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [values[i], values[j]] = [values[j], values[i]];
  }
  return values;
}

export function useSorter() {
  const size = ref(40);
  const speed = ref(50); // 1 (slow) - 100 (fast)
  const baseArray = ref(randomArray(size.value));
  const algorithm = ref(ALGORITHMS[0]);
  const stepIndex = ref(0);
  const playing = ref(false);
  const steps = shallowRef(algorithm.value.run(baseArray.value));
  // Suppresses bar transitions for one frame after a fresh run is loaded, so
  // the outgoing array doesn't cross-fade/slide into the unrelated new one.
  const instant = ref(false);

  let timer = null;

  function recompute() {
    pause();
    steps.value = algorithm.value.run(baseArray.value);
    stepIndex.value = 0;
    instant.value = true;
    nextTick(() => {
      instant.value = false;
    });
  }

  function shuffle() {
    baseArray.value = randomArray(size.value);
    recompute();
  }

  function setSize(n) {
    size.value = n;
    baseArray.value = randomArray(n);
    recompute();
  }

  function setAlgorithm(algo) {
    algorithm.value = algo;
    recompute();
  }

  function pause() {
    playing.value = false;
    if (timer) {
      clearTimeout(timer);
      timer = null;
    }
  }

  function delayMs() {
    // speed 1 -> ~700ms per step, speed 100 -> ~2ms per step
    const t = speed.value / 100;
    return Math.max(2, Math.round(700 * Math.pow(1 - t, 2) + 2));
  }

  function tick() {
    if (!playing.value) return;
    if (stepIndex.value >= steps.value.length - 1) {
      pause();
      return;
    }
    stepIndex.value++;
    timer = setTimeout(tick, delayMs());
  }

  function play() {
    if (playing.value) return;
    if (stepIndex.value >= steps.value.length - 1) stepIndex.value = 0;
    playing.value = true;
    timer = setTimeout(tick, delayMs());
  }

  function toggle() {
    if (playing.value) pause();
    else play();
  }

  function stepForward() {
    pause();
    if (stepIndex.value < steps.value.length - 1) stepIndex.value++;
  }

  function stepBack() {
    pause();
    if (stepIndex.value > 0) stepIndex.value--;
  }

  function reset() {
    pause();
    stepIndex.value = 0;
  }

  const currentStep = computed(() => steps.value[stepIndex.value]);
  const isFinished = computed(() => stepIndex.value >= steps.value.length - 1);
  const progress = computed(() =>
    steps.value.length > 1 ? stepIndex.value / (steps.value.length - 1) : 1
  );

  watch(playing, (isPlaying) => {
    if (isPlaying && !timer) timer = setTimeout(tick, delayMs());
  });

  return {
    algorithms: ALGORITHMS,
    algorithm,
    size,
    speed,
    steps,
    stepIndex,
    instant,
    currentStep,
    playing,
    isFinished,
    progress,
    setAlgorithm,
    setSize,
    shuffle,
    play,
    pause,
    toggle,
    stepForward,
    stepBack,
    reset,
  };
}
