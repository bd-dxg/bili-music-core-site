<script setup lang="ts">
import { RELEASE_URL, VERSION } from '../../data/site'
import { releaseChanges, type ReleaseChange } from '../../data/release'
import { release } from '../../data/copy/zh'
import Reveal from './Reveal.vue'

/** 卡片图标：图标在这里映射成内联 svg（Lucide，ISC） */
const icons: Record<ReleaseChange['icon'], string> = {
  longshot:
    '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M9 7h6"/><path d="M9 12h6"/><path d="M9 17h6"/>',
  library: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  palette:
    '<circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/><circle cx="8.5" cy="7.5" r=".5"/><circle cx="6.5" cy="12.5" r=".5"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',
  update:
    '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
  ui: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/>',
  audio:
    '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  fix: '<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
}

const kindLabels: Record<ReleaseChange['kind'], string> = {
  new: '新功能',
  opt: '优化',
  fix: '修复',
}
</script>

<template>
  <section class="bmc-section" aria-labelledby="bmc-release-title">
    <Reveal as="header" class="bmc-release__head">
      <span class="bmc-release__badge">
        <span class="bmc-release__dot" aria-hidden="true" />
        {{ release.latest }} <strong>{{ VERSION }}</strong>
      </span>
      <h2 id="bmc-release-title" class="bmc-section__title">{{ release.title }}</h2>
    </Reveal>

    <div class="bmc-cards">
      <Reveal
        v-for="(item, index) in releaseChanges"
        :key="item.title"
        as="article"
        :delay="index * 60"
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
          <span class="bmc-change__meta">
            <span class="bmc-change__kind" :data-kind="item.kind">{{ kindLabels[item.kind] }}</span>
            <h3 class="bmc-card__title">{{ item.title }}</h3>
          </span>
        </span>
        <p class="bmc-card__text">{{ item.body }}</p>
      </Reveal>
    </div>

    <Reveal as="p" class="bmc-footnote bmc-footnote--center" :delay="160">
      <a :href="RELEASE_URL" target="_blank" rel="noopener">{{ release.more }}</a
      >{{ release.moreNote }}
    </Reveal>
  </section>
</template>
