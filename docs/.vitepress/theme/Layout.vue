<script setup lang="ts">
import DefaultTheme from 'vitepress/theme'
import AudienceCards from './components/AudienceCards.vue'
import DownloadCard from './components/DownloadCard.vue'
import FeatureGrid from './components/FeatureGrid.vue'
import ProductTour from './components/ProductTour.vue'
import ReleaseNotes from './components/ReleaseNotes.vue'
import Reveal from './components/Reveal.vue'
import StatsGrid from './components/StatsGrid.vue'
import { ISSUES_URL, REFERENCE_URL, REPO_URL, hero } from '../data/site'
import { basePath } from '../data/base'
import { reasons, sections } from '../data/copy/zh'

const { Layout } = DefaultTheme

/** 首屏海报：路径与尺寸同样来自 data 层，子路径部署时也不会丢 */
const heroImage = basePath(hero.src)
</script>

<template>
  <Layout>
    <template #home-hero-after>
      <!-- 首屏海报：产品自带宣传图，原样展示，不重画 -->
      <div class="bmc-poster">
        <div class="bmc-window">
          <img
            :src="heroImage"
            alt="bili-music-core 宣传图：左侧是产品名与单文件 20 MB、仅占 10 MB 内存、支持歌曲缓存、深浅色自适应四项卖点，右侧是深色主题的播放器界面"
            :width="hero.width"
            :height="hero.height"
            fetchpriority="high"
          />
        </div>
      </div>
    </template>

    <template #home-features-before>
      <ReleaseNotes />
    </template>

    <template #home-features-after>
      <FeatureGrid />

      <StatsGrid />

      <section class="bmc-section" aria-labelledby="bmc-reasons-title">
        <Reveal as="h2" id="bmc-reasons-title" class="bmc-section__title">
          {{ sections.reasonsTitle }}
        </Reveal>
        <Reveal as="p" class="bmc-section__lead" :delay="60">{{ sections.reasonsLead }}</Reveal>
        <ul class="bmc-reasons">
          <Reveal
            v-for="(reason, index) in reasons"
            :key="reason.title"
            as="li"
            :delay="index * 70"
            class="bmc-reason"
          >
            <h3 class="bmc-reason__title">{{ reason.title }}</h3>
            <p class="bmc-reason__text">{{ reason.text }}</p>
          </Reveal>
        </ul>
      </section>

      <ProductTour />

      <AudienceCards />

      <section class="bmc-section" aria-labelledby="bmc-oss-title">
        <Reveal as="h2" id="bmc-oss-title" class="bmc-section__title">
          {{ sections.ossTitle }}
        </Reveal>
        <Reveal as="div" class="bmc-oss" :delay="60">
          <p>
            {{ sections.ossIntro }}
            <a :href="REPO_URL" target="_blank" rel="noopener">{{ sections.ossRepoText }}</a
            >{{ sections.ossMid }}
            <a :href="REFERENCE_URL" target="_blank" rel="noopener">{{
              sections.ossReferenceText
            }}</a
            >{{ sections.ossOutro }}
          </p>
          <p>
            {{ sections.ossStackIntro }}
            <a :href="ISSUES_URL" target="_blank" rel="noopener">{{ sections.ossIssuesText }}</a
            >{{ sections.ossStackOutro }}
          </p>
        </Reveal>
      </section>

      <section class="bmc-section bmc-section--last" aria-labelledby="bmc-download-title">
        <Reveal as="h2" id="bmc-download-title" class="bmc-section__title">
          {{ sections.downloadTitle }}
        </Reveal>
        <Reveal as="div" :delay="60">
          <DownloadCard />
          <p class="bmc-footnote">
            {{ sections.downloadFootnote }}<code>{{ sections.downloadFootnoteLink }}</code
            >{{ sections.downloadFootnoteEnd }}
          </p>
        </Reveal>
      </section>
    </template>
  </Layout>
</template>
