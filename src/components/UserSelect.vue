<script setup lang="ts">
import type { Model } from '@/model'

const props = defineProps<{
  data: Model.SessionWithRooms[]
}>()

const session = defineModel<Model.SessionWithRooms>()
const selectedIndex = ref(0)
const curSession = computed(() => props.data?.[selectedIndex.value])

watchEffect(() => session.value = props.data?.[selectedIndex.value])
</script>

<template>
  <div v-if="curSession" v-haptic class="dropdown dropdown-bottom flex w-full">
    <div tabindex="0" class="w-full">
      <Transition name="fade" mode="out-in">
        <User :key="curSession.id" :data="curSession" />
      </Transition>
    </div>
    <div tabindex="-1" class="dropdown-content max-h-80 overflow-y-auto menu-border w-full mt-2">
      <ul class="menu w-full">
        <li v-for="(session, index) in data" :key="session.id">
          <button v-haptic @click="selectedIndex = index">
            <User :data="session" />
          </button>
        </li>
      </ul>
    </div>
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
