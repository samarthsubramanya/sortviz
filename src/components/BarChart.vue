<script setup>
import { computed } from 'vue';

const props = defineProps({
  step: { type: Object, required: true },
  instant: { type: Boolean, default: false },
});

const maxValue = computed(() => Math.max(...props.step.array, 1));

function barClass(value) {
  if (props.step.swapping?.includes(value)) return 'bar swapping';
  if (props.step.comparing?.includes(value)) return 'bar comparing';
  if (props.step.sorted?.includes(value)) return 'bar sorted';
  return 'bar';
}

function barStyle(value) {
  return {
    height: `${(value / maxValue.value) * 100}%`,
    flexBasis: `${100 / props.step.array.length}%`,
  };
}
</script>

<template>
  <div class="chart">
    <TransitionGroup name="bar" tag="div" :class="['bars', { 'no-transition': instant }]">
      <div
        v-for="value in step.array"
        :key="value"
        :class="barClass(value)"
        :style="barStyle(value)"
      >
        <span v-if="step.array.length <= 36" class="bar-label">{{ value }}</span>
      </div>
    </TransitionGroup>
  </div>
</template>

<style scoped>
.chart {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: flex-end;
}

.bars {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: flex-end;
  gap: 2px;
}

.bar {
  background: linear-gradient(180deg, #e0964f, #ad5a26);
  border-radius: 3px 3px 0 0;
  min-width: 2px;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  transition: transform 280ms cubic-bezier(0.22, 1, 0.36, 1),
    height 160ms ease, background 160ms ease;
  position: relative;
}

.bar.comparing {
  background: linear-gradient(180deg, #7fb1d4, #4a7fa3);
  box-shadow: 0 0 12px rgba(127, 177, 212, 0.45);
}

.bar.swapping {
  background: linear-gradient(180deg, #d97b6f, #a8493c);
  box-shadow: 0 0 14px rgba(217, 123, 111, 0.5);
}

.bar.sorted {
  background: linear-gradient(180deg, #9bb480, #6c8a52);
}

.bar-label {
  font-family: var(--mono);
  font-size: 0.6rem;
  color: rgba(28, 24, 19, 0.7);
  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.18);
  margin-top: 3px;
  user-select: none;
}

/* Vue's TransitionGroup applies .bar-move for re-ordered items (FLIP),
   giving the smooth horizontal slide when values swap places. */
.bar-move {
  transition: transform 280ms cubic-bezier(0.22, 1, 0.36, 1);
}

.bar-enter-active,
.bar-leave-active {
  transition: opacity 160ms ease, transform 160ms ease;
}

.bar-enter-from,
.bar-leave-to {
  opacity: 0;
  transform: scaleY(0.4);
}

/* Suppresses cross-fade/slide when an unrelated array (new size or algorithm)
   replaces the current one — only step-to-step changes should animate. */
.bars.no-transition .bar,
.bars.no-transition .bar-move,
.bars.no-transition.bar-enter-active,
.bars.no-transition .bar-enter-active,
.bars.no-transition .bar-leave-active {
  transition: none !important;
}

</style>
