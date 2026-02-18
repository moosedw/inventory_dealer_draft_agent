<template>
  <div class="card">
    <h5>{{ component.name }}</h5>

    <IframePreview
      :component="component"
      :should-load="shouldLoad"
      @loaded="$emit('loaded')"
    />
  </div>
</template>

<script setup>
import IframePreview from './IframePreview.vue'

defineProps({
  component: Object,
  shouldLoad: Boolean
})

defineEmits(['loaded'])
</script>

<style scoped>
.card {
  border: 1px solid #ddd;
  padding: 10px;
}
</style>
