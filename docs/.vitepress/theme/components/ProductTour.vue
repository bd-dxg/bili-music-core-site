<script setup lang="ts">
import { computed, ref, type ComponentPublicInstance } from 'vue'
import { demoImages } from '../../data/demo'
import { basePath } from '../../data/base'
import { demoImages as imageCopy, sections } from '../../data/copy/zh'
import Reveal from './Reveal.vue'

/** 图片路径与尺寸在 demo.ts，标题 / 说明 / alt 在文案层 */
const shots = computed(() =>
  demoImages.map((shot) => ({ ...shot, src: basePath(shot.src), ...imageCopy[shot.id] })),
)

const activeIndex = ref(0)
const active = computed(() => shots.value[activeIndex.value])
/** 容器比例锁在首张：同容器切图不跳高 */
const stageRatio = `${demoImages[0].width} / ${demoImages[0].height}`
const tabRefs = ref<Array<HTMLButtonElement | null>>([])

function setTabRef(el: Element | ComponentPublicInstance | null, index: number): void {
  tabRefs.value[index] = el instanceof HTMLButtonElement ? el : null
}

function select(index: number): void {
  activeIndex.value = index
}

function onKeydown(event: KeyboardEvent, index: number): void {
  const last = shots.value.length - 1
  let next = index
  if (event.key === 'ArrowRight') next = index === last ? 0 : index + 1
  else if (event.key === 'ArrowLeft') next = index === 0 ? last : index - 1
  else if (event.key === 'Home') next = 0
  else if (event.key === 'End') next = last
  else return
  event.preventDefault()
  activeIndex.value = next
  tabRefs.value[next]?.focus()
}
</script>

<template>
  <section class="bmc-section" aria-labelledby="bmc-tour-title">
    <Reveal as="h2" id="bmc-tour-title" class="bmc-section__title">{{ sections.tourTitle }}</Reveal>
    <Reveal as="p" class="bmc-section__lead" :delay="60">{{ sections.tourLead }}</Reveal>

    <div class="bmc-tour">
      <div class="bmc-tour__tabs" role="tablist" :aria-label="sections.tourTabsAria">
        <button
          v-for="(shot, index) in shots"
          :id="`bmc-tab-${shot.id}`"
          :key="shot.id"
          :ref="(el) => setTabRef(el, index)"
          type="button"
          role="tab"
          class="bmc-tour__tab"
          :aria-selected="index === activeIndex"
          :aria-controls="`bmc-panel-${shot.id}`"
          :tabindex="index === activeIndex ? 0 : -1"
          @click="select(index)"
          @keydown="onKeydown($event, index)"
        >
          {{ shot.title }}
        </button>
      </div>

      <div class="bmc-tour__stage bmc-window" :style="{ aspectRatio: stageRatio }">
        <Transition name="bmc-fade-shift" mode="out-in">
          <div
            :id="`bmc-panel-${active.id}`"
            :key="active.id"
            class="bmc-tour__panel"
            role="tabpanel"
            :aria-labelledby="`bmc-tab-${active.id}`"
            tabindex="0"
          >
            <img
              :src="active.src"
              :alt="active.alt"
              :width="active.width"
              :height="active.height"
              :loading="activeIndex === 0 ? 'eager' : 'lazy'"
              decoding="async"
            />
          </div>
        </Transition>
      </div>

      <p class="bmc-tour__caption">{{ active.caption }}</p>
    </div>
  </section>
</template>
