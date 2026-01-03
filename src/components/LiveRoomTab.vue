<script setup lang="ts">
import type { Model } from '@/model'

const props = defineProps<{
  data: Model.LiveRoomWithWmid[]
}>()

const selectedIndex = ref(0)
const room = defineModel<Model.LiveRoomWithWmid>()

watchEffect(() => room.value = props.data?.[selectedIndex.value])
watch(() => props.data, () => selectedIndex.value = 0)
</script>

<template>
  <div class="flex overflow-x-auto bg-white/3 p-2 rounded-2xl card-border max-h-27">
    <div
      v-for="(item, index) in data"
      :key="item.id"
      v-haptic
      class="w-20 text-center flex flex-col items-center gap-1 shrink-0 rounded-2xl active:scale-110 transition-all"
      :class="{ 'text-primary': index === selectedIndex }"
      @click="selectedIndex = index"
    >
      <img :src="item.face" class="size-12 rounded-full transition-all" draggable="false" :class="{ 'border-primary border-3': index === selectedIndex }">
      <div class="text-xs">
        {{ item.name }}
      </div>
    </div>
  </div>
</template>
