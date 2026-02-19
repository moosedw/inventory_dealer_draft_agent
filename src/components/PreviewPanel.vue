<template>
  <div class="preview-panel">
    <div class="preview-header">
      <h3 class="preview-title">Preview</h3>
      <button 
        class="clear-btn" 
        @click="clearAllSelections"
        :disabled="!hasSelections"
      >
        Clear All
      </button>
    </div>
    <div class="preview-content">
      <div 
        v-for="comp in allSelectedComponents" 
        :key="comp.id + comp._section" 
        class="preview-item"
      >
        <div class="preview-item-name">{{ comp.name }}</div>
        <div class="preview-item-frame">
          <PreviewIframe
            :component="comp"
            :section="comp._section"
          />
        </div>
      </div>
      <div v-if="!hasSelections" class="preview-empty">
        Select components to see them here
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useBuilderStore } from '../stores/builderStore'
import PreviewIframe from './PreviewIframe.vue'

const store = useBuilderStore()

const allSelectedComponents = computed(() => {
  const nav = store.selectedComponents.navigation.map(c => ({ ...c, _section: 'navigation' }))
  const home = store.selectedComponents.home_page.map(c => ({ ...c, _section: 'home_page' }))
  const footer = store.selectedComponents.footer.map(c => ({ ...c, _section: 'footer' }))
  return [...nav, ...home, ...footer]
})

const hasSelections = computed(() => allSelectedComponents.value.length > 0)

const clearAllSelections = () => {
  store.selectedComponents.navigation = []
  store.selectedComponents.home_page = []
  store.selectedComponents.footer = []
}
</script>

<style scoped>
.preview-panel {
  position: sticky;
  top: 20px;
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 16px;
  pointer-events: none;
}

.preview-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.preview-title {
  font-size: 16px;
  font-weight: 600;
  color: #111827;
  margin: 0;
}

.clear-btn {
  padding: 4px 8px;
  background: #dc3545;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 12px;
  cursor: pointer;
  pointer-events: auto;
}

.clear-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.preview-content {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.preview-item {
  background: #f3f4f6;
  border-radius: 4px;
  border: 1px solid #e5e7eb;
  overflow: hidden;
}

.preview-item-name {
  font-size: 12px;
  color: #374151;
  padding: 8px;
  border-bottom: 1px solid #e5e7eb;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* .preview-item-frame {
  height: 100px;
}

.preview-item-frame :deep(.dealerdraft-cp-card__frame-container) {
  height: 100px;
}

.preview-item-frame :deep(.iframe-preview),
.preview-item-frame :deep(.loading-placeholder) {
  height: 100px;
} */

.preview-empty {
  font-size: 12px;
  color: #9ca3af;
  text-align: center;
  padding: 20px 0;
}
</style>
