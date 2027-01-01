<script setup lang="ts">
import { features, sections } from '../../data/copy/zh'
import Reveal from './Reveal.vue'

/** 卡片图标：组件只管排版，图标在这里映射成内联 svg（Lucide，ISC） */
const icons = {
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  library: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  queue: '<path d="M3 6h13"/><path d="M3 12h13"/><path d="M3 18h9"/><path d="m17 15 5 3-5 3z"/>',
  tray: '<path d="M5 3h14v4H5z"/><path d="M5 7v14h14V7"/><path d="M9 12h6"/>',
  media: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m10 9 5 3-5 3z"/>',
  download: '<path d="M12 3v12"/><path d="m7 12 5 5 5-5"/><path d="M5 21h14"/>',
  shortcut: '<path d="M9 21h6"/><path d="M12 17v4"/><rect x="2" y="3" width="20" height="14" rx="2"/>',
  resume: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  update:
    '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
}
</script>

<template>
  <section class="bmc-section" aria-labelledby="bmc-features-title">
    <Reveal as="h2" id="bmc-features-title" class="bmc-section__title">
      {{ sections.featuresTitle }}
    </Reveal>
    <Reveal as="p" class="bmc-section__lead" :delay="60">{{ sections.featuresLead }}</Reveal>

    <div class="bmc-cards">
      <Reveal
        v-for="(item, index) in features"
        :key="item.title"
        as="article"
        :delay="index * 50"
        class="bmc-card"
      >
        <span class="bmc-card__head">
          <span class="bmc-card__icon" aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              v-html="icons[item.icon]"
            />
          </span>
          <h3 class="bmc-card__title">{{ item.title }}</h3>
        </span>
        <p class="bmc-card__text">{{ item.text }}</p>
      </Reveal>
    </div>
  </section>
</template>
