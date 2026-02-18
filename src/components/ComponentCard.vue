<template>
  <div class="card">
    <h5 class="card-title">{{ component.name }}</h5>

    <IframePreview
      :component="component"
      :section="section"
    />
  </div>
</template>

<script setup>
import IframePreview from './IframePreview.vue'

defineProps({
  component: Object,
  section: {
    type: String,
    required: true
  }
})
</script>

<style scoped>
.card {
  border: 1px solid #ddd;
  padding: 10px;
  background: white;
}

.card-title {
  padding: 8px 0;
  margin: 0 0 8px;
  border-bottom: 1px solid #eee;
  font-size: 14px;
  color: #333;
}
</style>
