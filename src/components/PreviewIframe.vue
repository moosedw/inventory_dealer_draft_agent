<template>
  <div class="dealerdraft-cp-card__frame-container">
    <iframe
      v-if="component"
      :src="previewUrl"
      frameborder="0"
      class="iframe-preview"
    ></iframe>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  component: Object,
  section: {
    type: String,
    required: true
  }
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

  if (props.section === 'navigation') {
    orderNav = value
  } else if (props.section === 'home_page') {
    order = value
  } else if (props.section === 'footer') {
    orderFooter = value
  }

  return `http://cf.local.gosokal.com:3000/ajax/dealerdraft_preview?parent_brand=${parentBrand}&order_nav=${orderNav}&order=${order}&order_footer=${orderFooter}`
})
</script>

<style scoped>
/* .dealerdraft-cp-card__frame-container {
  width: 100%;
} */

.iframe-preview {
  /* width: 100%;
  border: 0; */
  transform: scale(0.1825);
}
</style>
