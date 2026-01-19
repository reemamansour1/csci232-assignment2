<script setup>
import { ref } from 'vue'
import QuadrantSection from './components/Quadrant-Section.vue'
import DiamondButton from './components/Diamond-Button.vue'

const showAlpha = ref(false)
const altColors = ref(false)

const positions = ['top-left', 'top-right', 'bottom-left', 'bottom-right']
</script>

<template>
  <div class="app">
    <QuadrantSection v-for="pos in positions" :key="pos" :position="pos" :showAlpha="showAlpha" />
    <DiamondButton
      :alt="altColors"
      @press-a="showAlpha = !showAlpha"
      @press-b="altColors = !altColors"
      class="diamond-button"
    />
  </div>
</template>

<style scoped>
* {
  margin: 0;
  padding: 0;
}

html,
body {
  width: 100%;
  height: 100%;
  overflow: hidden;
  margin: 0;
  padding: 0;
}

.app {
  width: 100vw;
  height: 100vh;
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: 1fr 1fr;
  gap: 10px;
  padding: 10px;
  margin: 0;
  box-sizing: border-box;
  position: relative;
}

.diamond-button {
  position: absolute;
  bottom: calc(25% - 75px);
  right: calc(25% - 50px);
  z-index: 10;
}
</style>
