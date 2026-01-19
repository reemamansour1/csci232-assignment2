<script setup>
const props = defineProps({
  alt: {
    type: Boolean,
    required: false,
  },
})

const emit = defineEmits(['press-a', 'press-b'])
</script>

<template>
  <div class="diamond" :class="{ alt: props.alt }">
    <div class="zone top" @click="emit('press-a')">
      <span class="label">A</span>
    </div>
    <div class="zone bottom" @click="emit('press-b')">
      <span class="label">B</span>
    </div>
  </div>
</template>

<style scoped>
.diamond {
  width: 110px;
  height: 200px;
  background: crimson;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  border: none;
  clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%);
  transition: all 0.5s ease;
}

.diamond.alt {
  animation: colorShift 6s linear infinite;
}

@keyframes colorShift {
  0% {
    filter: hue-rotate(0deg);
  }
  100% {
    filter: hue-rotate(360deg);
  }
}

.zone {
  flex: 1;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.1s ease;
}

.zone:active {
  transform: scale(0.9);
  box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.4);
}

.label {
  color: white;
  font-size: 19px;
}
</style>
