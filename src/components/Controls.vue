<script setup>
defineProps({
  playing: Boolean,
  isFinished: Boolean,
  size: Number,
  speed: Number,
  stepIndex: Number,
  totalSteps: Number,
});

const emit = defineEmits([
  'toggle',
  'step-forward',
  'step-back',
  'reset',
  'shuffle',
  'update:size',
  'update:speed',
]);
</script>

<template>
  <div class="controls">
    <div class="control-row buttons">
      <button class="btn icon" title="Previous step" @click="emit('step-back')">⏮</button>
      <button class="btn primary" :title="playing ? 'Pause' : 'Play'" @click="emit('toggle')">
        {{ playing ? '⏸ Pause' : isFinished ? '▶ Replay' : '▶ Play' }}
      </button>
      <button class="btn icon" title="Next step" @click="emit('step-forward')">⏭</button>
      <button class="btn" title="Reset to start" @click="emit('reset')">⟲ Reset</button>
      <button class="btn" title="New random array" @click="emit('shuffle')">🔀 Shuffle</button>
    </div>

    <div class="control-row sliders">
      <label class="slider">
        <span>Array size: <strong>{{ size }}</strong></span>
        <input
          type="range"
          min="5"
          max="120"
          :value="size"
          @input="emit('update:size', Number($event.target.value))"
        />
      </label>

      <label class="slider">
        <span>Speed: <strong>{{ speed }}</strong></span>
        <input
          type="range"
          min="1"
          max="100"
          :value="speed"
          @input="emit('update:speed', Number($event.target.value))"
        />
      </label>

      <div class="step-counter">Step {{ stepIndex }} / {{ totalSteps - 1 }}</div>
    </div>
  </div>
</template>

<style scoped>
.controls {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding: 1rem;
  background: var(--surface);
  border-radius: 12px;
  border: 1px solid var(--border);
}

.control-row {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  flex-wrap: wrap;
}

.btn {
  background: rgba(237, 220, 195, 0.06);
  color: var(--text);
  border: 1px solid var(--border);
  border-radius: 7px;
  padding: 0.5rem 0.9rem;
  font-size: 0.85rem;
  cursor: pointer;
  transition: background 120ms ease, transform 80ms ease, border-color 120ms ease;
}

.btn:hover {
  background: rgba(237, 220, 195, 0.12);
  border-color: rgba(237, 220, 195, 0.2);
}

.btn:active {
  transform: scale(0.96);
}

.btn.icon {
  padding: 0.5rem 0.75rem;
  font-family: var(--mono);
}

.btn.primary {
  background: linear-gradient(160deg, #e0964f, #b25224);
  color: #1c1813;
  border-color: transparent;
  font-weight: 700;
  min-width: 7.5rem;
}

.btn.primary:hover {
  background: linear-gradient(160deg, #e8a564, #bd5e2c);
}

.sliders {
  justify-content: space-between;
}

.slider {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  font-size: 0.78rem;
  color: var(--text-dim);
  flex: 1;
  min-width: 10rem;
  font-family: var(--mono);
}

.slider input[type='range'] {
  accent-color: var(--accent);
}

.step-counter {
  font-family: var(--mono);
  font-size: 0.78rem;
  color: var(--text-faint);
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}
</style>
