<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { ref } from 'vue'
import { ApiEndpoints } from '@/api'
import { useAuth } from '@/stores/auth'

const props = withDefaults(
  defineProps<{
    src: string
    alt?: string
    proxy?: boolean
    class?: HTMLAttributes['class']
  }>(),
  {
    proxy: false,
  },
)

const { activeAuth } = useAuth()
const isLoading = ref(true)
const hasError = ref(false)

const url = computed(() => {
  if (!props.proxy)
    return props.src

  if (activeAuth.value)
    return `${activeAuth.value.url}/${ApiEndpoints.img}?url=${encodeURIComponent(props.src)}`

  return props.src
})

function handleLoad() {
  isLoading.value = false
}

function handleError() {
  isLoading.value = false
  hasError.value = true
}
</script>

<template>
  <img
    v-show="!hasError"
    :src="url"
    :alt="alt"
    class="transition-opacity duration-200"
    :class="[
      isLoading ? 'opacity-0' : 'opacity-100',
      $props.class,
    ]"
    @load="handleLoad"
    @error="handleError"
  >
</template>
