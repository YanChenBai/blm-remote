<script setup lang="ts">
import type { Model } from '@/model'
import NoFace from '@/assets/noface.jpg?inline'

defineProps<{ data: Model.SessionWithRooms }>()
</script>

<template>
  <div class="flex items-center">
    <div class="size-11 overflow-hidden rounded-full shrink-0">
      <Image :src="data.biliFace ?? NoFace" alt="avatar" />
    </div>

    <div class="ml-2 text-left">
      <div class="text-sm font-bold truncate">
        {{ data.biliName }}
        <span class="text-xs text-base-content/40 ml-1">({{ data.name }})</span>
      </div>

      <div class="text-xs text-base-content/40 mt-1 truncate">
        {{ data.biliUid }}
      </div>
    </div>
  </div>
</template>
