<script setup lang="ts">
import type { Model } from '@/model'

const props = defineProps<{
  data: Model.EmoticonPkg[]
}>()

const emit = defineEmits<{
  select: [pkg: Model.EmoticonPkg, Model.Emoticon]
}>()

const selectedIndex = ref(0)

const cols = computed(() => {
  const width = props.data[selectedIndex.value]?.emoticons[0]?.width

  switch (width) {
    case 200:
      return 'grid-cols-4'
    case 162:
      return 'grid-cols-5'
    default:
      return 'grid-cols-7'
  }
})

watch(() => props.data, () => selectedIndex.value = 0)

function handleSelect(pkg: Model.EmoticonPkg, emoticon: Model.Emoticon) {
  if (emoticon.perm !== 1)
    return

  emit('select', pkg, emoticon)
}
</script>

<template>
  <div class="card-border rounded-2xl">
    <div v-auto-animate="{ duration: 80 }" class="flex gap-2 overflow-x-auto border-b border-base-200 p-1">
      <div
        v-for="(pkg, index) in data"
        :key="pkg.pkg_id"
        v-haptic class="shrink-0 p-2 rounded-xl active:scale-120 transition-all"
        :class="{ 'bg-white/10': index === selectedIndex }"
        @click="selectedIndex = index"
      >
        <Image :src="pkg.current_cover" class="size-8" />
      </div>
    </div>

    <div class="overflow-y-auto h-80 p-2">
      <div v-haptic v-auto-animate="{ duration: 80 }" class="grid gap-2" :class="cols">
        <div
          v-for="emoticon in data[selectedIndex]!.emoticons"
          :key="emoticon.emoticon_id"
          class="w-full text-center flex flex-col items-center gap-2"
          @click="handleSelect(data[selectedIndex]!, emoticon)"
        >
          <Image :src="emoticon.url" class="active:scale-120 transition-all p-1" :class="{ 'brightness-40': emoticon.perm !== 1 }" />
          <div class="text-xs opacity-70">
            {{ emoticon.emoji }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
