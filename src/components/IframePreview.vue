<template>
  <div class="dealerdraft-cp-card__frame-container">
    <iframe
      v-if="component"
      :src="previewUrl"
      frameborder="0"
      class="iframe-preview"
    ></iframe>
    <div v-else class="placeholder">Waiting…</div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  component: Object
})

const previewUrl = computed(() => {
  if (!props.component) return ''

  const parentBrand = 'ford'
  const value = encodeURIComponent(
    JSON.stringify([["id_" + props.component.id, 1]])
  )

  let orderNav = '[]'
  let order = '[]'
  let orderFooter = '[]'

  if (props.component.component_type === 'navigation') {
    orderNav = value
  } else if (props.component.component_type === 'home_page') {
    order = value
  } else if (props.component.component_type === 'footer') {
    orderFooter = value
  }

  return `http://cf.local.gosokal.com:3000/ajax/dealerdraft_preview?parent_brand=${parentBrand}&order_nav=${orderNav}&order=${order}&order_footer=${orderFooter}`
})
</script>

<style>
  .iframe-preview {
    width: 100%;
    aspect-ratio: 16/9;
    border: 0;
  }
</style>
