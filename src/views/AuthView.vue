<script setup lang="ts">
import { useAuth } from '@/stores/auth'

const { scanConnect, records, changeActiveAuth } = useAuth()
</script>

<template>
  <div class="flex-center size-full">
    <div class="select-none -translate-y-14">
      <div class="w-full px-10 flex flex-col items-center">
        <Character />

        <div class="space-y-1">
          <h1 class="text-4xl font-black tracking-tighter text-zinc-900 dark:text-white text-center">
            BLM REMOTE
          </h1>
          <p class="text-xs text-center text-zinc-500 tracking-[0.2em] uppercase font-medium">
            Blive Motion 远程控制
          </p>
        </div>

        <button
          v-haptic
          class="group btn btn-lg btn-primary w-full max-w-xs mt-12 gap-3 shadow-xl shadow-primary/20 active:scale-95 transition-transform duration-150"
          @click="scanConnect"
        >
          <LucideScanLine class="size-6 group-hover:rotate-90 transition-transform duration-300" />
          <span class="text-lg font-bold">扫码连接</span>
        </button>

        <div v-if="records.length" class="max-h-50 overflow-y-auto menu-border mt-4 w-full">
          <ul v-if="records.length" class="menu w-full">
            <li v-for="(record, index) in records" :key="index" v-haptic class="w-full">
              <button class="text-center w-full flex-center" @click="changeActiveAuth(index)">
                {{ record.url }}
              </button>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>
