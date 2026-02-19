import { defineStore } from 'pinia'
import { resetAllSections } from '../composables/useSequentialLoad'

export const useBuilderStore = defineStore('builder', {
  state: () => ({
    brand: null,
    currentSection: 'navigation',
    sections: ['navigation', 'home_page', 'footer'],
    components: {
      navigation: [],
      home_page: [],
      footer: []
    },
    selectedComponents: {
      navigation: [],
      home_page: [],
      footer: []
    }
  }),
  getters: {
    currentComponents: (state) => state.components[state.currentSection] || [],
    currentSelected: (state) => state.selectedComponents[state.currentSection] || [],
    canGoNext: (state) => {
      const idx = state.sections.indexOf(state.currentSection)
      return idx < state.sections.length - 1
    },
    canGoPrevious: (state) => {
      const idx = state.sections.indexOf(state.currentSection)
      return idx > 0
    },
    sectionTitle: (state) => {
      const titles = {
        navigation: 'Navigation',
        home_page: 'Home Page',
        footer: 'Footer'
      }
      return titles[state.currentSection] || state.currentSection
    }
  },
  actions: {
    setComponents(section, list) {
      this.components[section] = list
    },
    toggleComponent(component) {
      const list = this.selectedComponents[this.currentSection]
      const index = list.findIndex(c => c.id === component.id)

      if (index > -1) {
        list.splice(index, 1)
      } else {
        list.push(component)
      }
    },
    isSelected(component) {
      const list = this.selectedComponents[this.currentSection]
      return list.some(c => c.id === component.id)
    },
    switchSection(newSection) {
      resetAllSections()
      this.currentSection = newSection
    },
    nextSection() {
      const idx = this.sections.indexOf(this.currentSection)
      if (idx < this.sections.length - 1) {
        this.switchSection(this.sections[idx + 1])
      }
    },
    previousSection() {
      const idx = this.sections.indexOf(this.currentSection)
      if (idx > 0) {
        this.switchSection(this.sections[idx - 1])
      }
    },
    clearSection() {
      this.selectedComponents[this.currentSection] = []
    }
  }
})
