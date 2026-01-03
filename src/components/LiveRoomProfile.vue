<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    data: {
      roomId: string
      shortId: string
      face: string
      name: string
      nickname?: string | null
      status: number
    }
    pingEffect?: boolean
  }>(),
  {
    pingEffect: true,
  },
)

const hasShortId = computed(() => props.data.shortId !== '0')
</script>

<template>
  <div class="flex items-center gap-3">
    <div class="size-11 relative">
      <div v-if="data.status === 1 && pingEffect" class="absolute animate-ping-custom size-full border-2 border-primary rounded-full z-1" />
      <Image
        :src="data.face"
        class="size-full rounded-full z-2"
        :class="{
          'brightness-20': data.status !== 1,
        }"
      />
    </div>
    <div class="flex flex-col">
      <span class="text-sm font-bold">
        {{ data.name }}
        <span v-if="data.nickname" class="opacity-50 text-xs">({{ data.nickname }})</span>
      </span>
      <span class="text-xs text-base-content/40 mt-1 flex items-center">
        <span>{{ data.roomId }}</span>
        <div v-if="hasShortId" class="divider divider-horizontal mx-0" />
        <span v-if="hasShortId">{{ data.shortId }}</span>
      </span>
    </div>
  </div>
</template>
