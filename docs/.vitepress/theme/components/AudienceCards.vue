<script setup lang="ts">
import { audiences, sections } from '../../data/copy/zh'
import Reveal from './Reveal.vue'
</script>

<template>
  <section class="bmc-section" aria-labelledby="bmc-audience-title">
    <Reveal as="h2" id="bmc-audience-title" class="bmc-section__title">
      {{ sections.audienceTitle }}
    </Reveal>
    <Reveal as="p" class="bmc-section__lead" :delay="60">{{ sections.audienceLead }}</Reveal>

    <div class="bmc-cards bmc-cards--audience">
      <Reveal
        v-for="(item, index) in audiences"
        :key="item.title"
        :delay="index * 70"
        class="bmc-card"
      >
        <h3 class="bmc-card__title">{{ item.title }}</h3>
        <p class="bmc-card__text bmc-card__text--spaced">{{ item.description }}</p>
      </Reveal>
    </div>
  </section>
</template>
