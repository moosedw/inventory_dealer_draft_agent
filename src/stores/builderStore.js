// stores/builderStore.js
import { defineStore } from 'pinia'

export const useBuilderStore = defineStore('builder', {
  state: () => ({
    brand: null,
    components: {
      navigation: [],
      homepage: [],
      footer: []
    }
  }),
  actions: {
    toggleComponent(category, component) {
      const list = this.components[category]
      const index = list.findIndex(c => c.id === component.id)

      if (index > -1) list.splice(index, 1)
      else list.push(component)
    }
  }
})
