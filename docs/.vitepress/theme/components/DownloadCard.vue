<script setup lang="ts">
import {
  DOWNLOAD_MIRROR_URL,
  DOWNLOAD_URL,
  MIRROR_PREFIX,
  RELEASES_URL,
  VERSION,
  downloadInfo,
} from '../../data/site'
import { download } from '../../data/copy/zh'

/** 把 `{name}` 占位符换成实际值 */
function fill(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (whole, key: string) =>
    key in vars ? String(vars[key]) : whole,
  )
}

const mirrorHost = new URL(MIRROR_PREFIX).host
</script>

<template>
  <div class="bmc-card bmc-download">
    <div class="bmc-download__actions">
      <a class="bmc-button" :href="DOWNLOAD_MIRROR_URL" target="_blank" rel="noopener">
        {{ fill(download.mirrorLabel, { version: VERSION }) }}
      </a>
      <a class="bmc-button bmc-button--ghost" :href="DOWNLOAD_URL" target="_blank" rel="noopener">
        {{ download.officialLabel }}
      </a>
    </div>
    <p class="bmc-download__meta">
      {{
        fill(download.meta, {
          platform: downloadInfo.platform,
          size: downloadInfo.packageSize,
        })
      }}
      · {{ VERSION }}
    </p>
    <p class="bmc-download__note">{{ fill(download.note, { host: mirrorHost }) }}</p>
    <a class="bmc-download__alt" :href="RELEASES_URL" target="_blank" rel="noopener">
      {{ download.allReleases }}
    </a>
  </div>
</template>
