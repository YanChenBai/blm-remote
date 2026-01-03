<script setup lang="ts">

</script>

<template>
  <div class="w-64 h-36 relative">
    <img src="@/assets/logo.png" width="100" height="100" class="character drop-shadow-2xl drop-shadow-primary/50">
  </div>
</template>

<style scoped>
.character {
  animation: walkAndJump 1.9s ease-in-out infinite;
  position: absolute;
  bottom: 10px;
}

@keyframes walkAndJump {
  0% { left: 0; transform: translateX(0) translateY(0) scaleX(-1); }
  10% { transform: translateX(0) translateY(0) scaleX(-1); }
  20% { transform: translateX(0) translateY(0) scaleX(-1); }
  30% { transform: translateX(0) translateY(0) scaleX(-1); }
  45% { left: calc(100% - 100px); transform: translateX(0) translateY(0) scaleX(-1); }
  50% { left: calc(100% - 100px); transform: translateX(0) translateY(0) scaleX(1); }
  60% { transform: translateX(0) translateY(0) scaleX(1); }
  70% { transform: translateX(0) translateY(0) scaleX(1); }
  80% { transform: translateX(0) translateY(0) scaleX(1); }
  95% { left: 0; transform: translateX(0) translateY(0) scaleX(1); }
  100% { left: 0; transform: translateX(0) translateY(0) scaleX(-1); }
}
</style>
