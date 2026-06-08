<script setup>
defineProps({
  algorithm: { type: Object, required: true },
});
</script>

<template>
  <div class="info">
    <div class="title-row">
      <h2>{{ algorithm.name }}</h2>
      <span class="badge">{{ algorithm.category }}</span>
    </div>
    <p class="description">{{ algorithm.description }}</p>
    <div class="complexity">
      <div class="complexity-group">
        <span class="label">Time</span>
        <div class="chips">
          <span class="chip">best: {{ algorithm.time.best }}</span>
          <span class="chip">avg: {{ algorithm.time.avg }}</span>
          <span class="chip">worst: {{ algorithm.time.worst }}</span>
        </div>
      </div>
      <div class="complexity-group">
        <span class="label">Space</span>
        <div class="chips">
          <span class="chip">{{ algorithm.space }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.info {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.title-row {
  display: flex;
  align-items: baseline;
  gap: 0.6rem;
  flex-wrap: wrap;
}

h2 {
  font-size: 1.5rem;
  margin: 0;
  color: var(--text);
}

.badge {
  font-family: var(--mono);
  font-size: 0.68rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  padding: 0.2rem 0.55rem;
  border-radius: 999px;
  background: var(--accent-soft);
  color: var(--accent);
  border: 1px solid var(--accent-border);
}

.description {
  margin: 0;
  color: var(--text-dim);
  font-size: 0.92rem;
  font-family: var(--serif);
  max-width: 62ch;
}

.complexity {
  display: flex;
  gap: 1.5rem;
  flex-wrap: wrap;
  margin-top: 0.25rem;
}

.complexity-group {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.label {
  font-family: var(--mono);
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--text-faint);
}

.chips {
  display: flex;
  gap: 0.4rem;
  flex-wrap: wrap;
}

.chip {
  font-size: 0.75rem;
  font-family: var(--mono);
  background: rgba(237, 220, 195, 0.05);
  border: 1px solid var(--border);
  border-radius: 6px;
  padding: 0.2rem 0.5rem;
  color: var(--text-dim);
}
</style>
