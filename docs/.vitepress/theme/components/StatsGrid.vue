<script setup lang="ts">
import { computed } from 'vue'
import { stats } from '../../data/site'
import { sections, stats as statCopy, statsFootnote } from '../../data/copy/zh'
import CountUp from './CountUp.vue'
import Reveal from './Reveal.vue'

/** 数值来自 site.ts，label / note 来自文案层 */
const rows = computed(() =>
  stats.map((fact) => {
    const text = statCopy[fact.key]
    return {
      key: fact.key,
      value: fact.value,
      unit: fact.unit,
      label: text?.label ?? fact.key,
      note: text?.note ?? '',
    }
  }),
)
</script>

<template>
  <section class="bmc-section" aria-labelledby="bmc-stats-title">
    <Reveal as="h2" id="bmc-stats-title" class="bmc-section__title">
      {{ sections.statsTitle }}
    </Reveal>
    <Reveal as="p" class="bmc-section__lead" :delay="60">{{ sections.statsLead }}</Reveal>

    <div class="bmc-stats">
      <Reveal v-for="(stat, index) in rows" :key="stat.key" :delay="index * 70" class="bmc-card">
        <p class="bmc-stat__value">
          <CountUp :value="stat.value" />
          <span class="bmc-stat__unit">{{ stat.unit }}</span>
        </p>
        <p class="bmc-stat__label">{{ stat.label }}</p>
        <p class="bmc-stat__note">{{ stat.note }}</p>
      </Reveal>
    </div>

    <Reveal as="p" class="bmc-footnote" :delay="80">{{ statsFootnote }}</Reveal>
  </section>
</template>
