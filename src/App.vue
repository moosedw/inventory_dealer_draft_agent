<template>
  <div class="app-container">
    <h1 class="page-title">Component Library</h1>

    <!-- Navigation Section -->
    <section v-if="navigationComponents.length">
      <h2 class="section-title">Navigation</h2>
      <div class="component-grid">
        <ComponentCard
          v-for="comp in navigationComponents"
          :key="comp.id"
          :component="comp"
          section="navigation"
        />
      </div>
    </section>

    <!-- Home Page Section -->
    <section v-if="homeComponents.length">
      <h2 class="section-title">Home Page</h2>
      <div class="component-grid">
        <ComponentCard
          v-for="comp in homeComponents"
          :key="comp.id"
          :component="comp"
          section="home_page"
        />
      </div>
    </section>

    <!-- Footer Section -->
    <section v-if="footerComponents.length">
      <h2 class="section-title">Footer</h2>
      <div class="component-grid">
        <ComponentCard
          v-for="comp in footerComponents"
          :key="comp.id"
          :component="comp"
          section="footer"
        />
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { allowedComponents } from './config/allowedComponents'
import ComponentCard from './components/ComponentCard.vue'

const navigationComponents = ref([])
const homeComponents = ref([])
const footerComponents = ref([])

onMounted(async () => {
  try {
    const response = await fetch('http://cf.local.gosokal.com:3000/api/components')
    const data = await response.json()

    navigationComponents.value =
      data.navigation.filter(c =>
        allowedComponents.navigation.includes(c.name)
      )

    homeComponents.value =
      data.home_page.filter(c =>
        allowedComponents.home_page.includes(c.name)
      )

    footerComponents.value =
      data.footer.filter(c =>
        allowedComponents.footer.includes(c.name)
      )

    console.log('Components loaded:', data)
  } catch (error) {
    console.error('Error fetching components:', error)
  }
})
</script>

<style>
.app-container {
  padding: 40px;
  font-family: Arial, sans-serif;
  background: #f5f7fa;
}

.page-title {
  font-size: 28px;
  margin-bottom: 40px;
}

.section-title {
  font-size: 22px;
  margin: 30px 0 15px;
}

.component-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
  gap: 24px;
}
</style>
