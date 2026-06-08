<script setup>
import { useSorter } from './composables/useSorter';
import AlgorithmList from './components/AlgorithmList.vue';
import BarChart from './components/BarChart.vue';
import Controls from './components/Controls.vue';
import InfoPanel from './components/InfoPanel.vue';

const sorter = useSorter();
</script>

<template>
  <div class="app">
    <header class="app-header">
      <div class="brand">
        <span class="logo">SV</span>
        <div>
          <h1>SortViz</h1>
          <p>Animated visualizations of {{ sorter.algorithms.length }} sorting algorithms</p>
        </div>
      </div>
    </header>

    <div class="layout">
      <AlgorithmList
        :algorithms="sorter.algorithms"
        :selected="sorter.algorithm.value"
        @select="sorter.setAlgorithm"
      />

      <main class="stage">
        <InfoPanel :algorithm="sorter.algorithm.value" />

        <div class="chart-card">
          <BarChart :step="sorter.currentStep.value" :instant="sorter.instant.value" />
        </div>

        <Controls
          :playing="sorter.playing.value"
          :is-finished="sorter.isFinished.value"
          :size="sorter.size.value"
          :speed="sorter.speed.value"
          :step-index="sorter.stepIndex.value"
          :total-steps="sorter.steps.value.length"
          @toggle="sorter.toggle"
          @step-forward="sorter.stepForward"
          @step-back="sorter.stepBack"
          @reset="sorter.reset"
          @shuffle="sorter.shuffle"
          @update:size="sorter.setSize"
          @update:speed="(v) => (sorter.speed.value = v)"
        />
      </main>
    </div>
  </div>
</template>

<style scoped>
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.app-header {
  padding: 1.25rem 1.5rem;
  border-bottom: 1px solid var(--border);
}

.brand {
  display: flex;
  align-items: center;
  gap: 0.85rem;
}

.logo {
  font-size: 1.6rem;
  width: 3rem;
  height: 3rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  background: linear-gradient(160deg, #e0964f, #b25224);
  box-shadow: 0 8px 22px rgba(178, 82, 36, 0.35);
  color: #1c1813;
  font-family: var(--serif);
  font-weight: 700;
}

.brand h1 {
  margin: 0;
  font-size: 1.35rem;
  font-family: var(--serif);
}

.brand p {
  margin: 0;
  font-size: 0.85rem;
  color: var(--text-dim);
  font-family: var(--mono);
  letter-spacing: -0.01em;
}

.layout {
  flex: 1;
  display: grid;
  grid-template-columns: 260px 1fr;
  gap: 1.25rem;
  padding: 1.25rem 1.5rem;
  max-width: 1400px;
  width: 100%;
  margin: 0 auto;
  box-sizing: border-box;
}

.stage {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  min-width: 0;
}

.chart-card {
  flex: 1;
  min-height: 360px;
  background: linear-gradient(180deg, rgba(237, 220, 195, 0.035), rgba(237, 220, 195, 0.015));
  border: 1px solid var(--border);
  border-radius: 14px;
  padding: 1.25rem 1rem 0.75rem;
  box-sizing: border-box;
}

@media (max-width: 880px) {
  .layout {
    grid-template-columns: 1fr;
  }
}
</style>
