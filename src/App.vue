<script setup lang="ts">
import { Toaster } from 'vue-sonner'
</script>

<template>
  <div class="pt-(--sat) w-screen h-screen overflow-hidden">
    <div class="p-4 flex gap-2 size-full overflow-hidden">
      <RouterView v-slot="{ Component }">
        <Transition name="fade" mode="out-in">
          <component :is="Component" :key="$route.path" />
        </Transition>
      </RouterView>
    </div>

    <Toaster
      theme="dark"
      position="bottom-center"
      :visible-toasts="3"
      :toast-options="{
        duration: 2000,
        class: 'bg-base-100! text-base-content border-base-300! rounded-2xl!',
        classes: {
          info: 'border-info! text-info!',
          success: 'border-success! text-success!',
          error: 'border-error! text-error!',
          warning: 'border-warning! text-warning!',
        },
      }"
    />
  </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: all .1s linear;
}

.fade-enter-from {
  transform: translateX(-3px);
  opacity: 0;
}

.fade-leave-to {
  transform: translateX(3px);
  opacity: 0;
}
</style>
