<script setup>
const props = defineProps({
  position: {
    type: String,
    required: true,
  },
  showAlpha: {
    type: Boolean,
    required: false,
  },
})
</script>

<template>
  <div class="quad" :class="props.position">
    <div v-if="props.position === 'top-left'" class="label">
      {{ props.showAlpha ? 'ALPHA' : 'SIGMA' }}
    </div>

    <img
      v-if="props.position === 'bottom-left'"
      src="/arm-coat.png"
      class="coat"
      alt="coat of arms"
    />
  </div>
</template>

<style scoped>
.quad {
  background: #e0e0e0;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.quad.top-right {
  border-top-right-radius: 100%;
}

.label {
  font-family: Exile, system-ui;
  font-size: 64px;
  font-weight: 400;
  font-style: normal;
  color: #000000;
  position: relative;
  z-index: 1;
}

.coat {
  width: 300px;
  height: auto;
  animation: spinAndPause 16s linear infinite;
  transform-style: flat;
}

@keyframes spinAndPause {
  0% {
    transform: rotate(0deg);
  }
  37.5% {
    transform: rotate(360deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
</style>
