<script setup>
import { computed } from 'vue';

const props = defineProps({
  algorithms: { type: Array, required: true },
  selected: { type: Object, required: true },
});

const emit = defineEmits(['select']);

const grouped = computed(() => {
  const groups = {};
  for (const algo of props.algorithms) {
    (groups[algo.category] ||= []).push(algo);
  }
  return Object.entries(groups);
});
</script>

<template>
  <nav class="algo-list">
    <h2>Algorithms <span class="count">({{ algorithms.length }})</span></h2>
    <div v-for="[category, algos] in grouped" :key="category" class="group">
      <h3>{{ category }}</h3>
      <button
        v-for="algo in algos"
        :key="algo.key"
        :class="['algo-btn', { active: algo.key === selected.key }]"
        @click="emit('select', algo)"
      >
        {{ algo.name }}
      </button>
    </div>
  </nav>
</template>

<style scoped>
.algo-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  overflow-y: auto;
  padding-right: 0.25rem;
}

h2 {
  font-size: 1.05rem;
  margin: 0 0 0.25rem;
  color: var(--text);
}

.count {
  color: var(--text-faint);
  font-weight: 400;
  font-size: 0.8rem;
  font-family: var(--mono);
}

.group h3 {
  font-family: var(--mono);
  font-size: 0.68rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--text-faint);
  margin: 0.75rem 0 0.35rem;
}

.algo-btn {
  display: block;
  width: 100%;
  text-align: left;
  background: transparent;
  border: 1px solid transparent;
  color: var(--text-dim);
  border-radius: 7px;
  padding: 0.45rem 0.6rem;
  font-size: 0.85rem;
  cursor: pointer;
  transition: background 100ms ease, color 100ms ease, border-color 100ms ease;
}

.algo-btn:hover {
  background: rgba(237, 220, 195, 0.06);
  color: var(--text);
}

.algo-btn.active {
  background: var(--accent-soft);
  border-color: var(--accent-border);
  color: var(--text);
  font-weight: 600;
}
</style>
