<script setup lang="ts">
import { CapacitorHttp } from '@capacitor/core'
import { LucideMinus, LucidePlus, LucideRefreshCw, LucideVolumeOff } from 'lucide-vue-next'
import { ApiEndpoints } from '@/api'
import { QUERY_KEY } from '@/key'
import { Model } from '@/model'
import { useAuth } from '@/stores/auth'

const MAX_LENGTH = 40

const { activeAuth } = useAuth()
const { sessionWithRooms, isLoading, refetch } = useSessionWithRooms()
const session = ref<Model.SessionWithRooms>()
const room = ref<Model.LiveRoomWithWmid>()
const inputEl = useTemplateRef('inputRef')
const inputValue = ref('')

const { data: emoticon } = useQuery({
  key: () => QUERY_KEY.emoticon(toValue(room.value?.wmid)),
  refetchOnMount: false,
  refetchOnReconnect: false,
  refetchOnWindowFocus: false,
  async query() {
    const wmid = toValue(room.value?.wmid)

    if (!wmid)
      return

    return CapacitorHttp.get({
      url: `${activeAuth.value?.url}/${ApiEndpoints.emoticon}/${wmid}`,
      headers: {
        authorization: `Bearer ${activeAuth.value?.token}`,
      },
    }).then(res => res.data as Model.EmoticonPkg[])
  },
})

const { mutate: changeVolume } = useMutation({
  async mutation(type: Model.ChangeVolumeTypeEnum) {
    const wmid = room.value?.wmid

    if (!wmid)
      return

    return CapacitorHttp.post({
      url: `${activeAuth.value?.url}/${ApiEndpoints.changeVolume}`,
      headers: {
        authorization: `Bearer ${activeAuth.value?.token}`,
      },
      data: {
        wmid,
        type,
      },
    })
  },
})

const { mutate: sendText } = useMutation({
  mutation: useThrottleFn((content: string) => {
    const wmid = room.value?.wmid

    if (!wmid)
      return

    return CapacitorHttp.post({
      url: `${activeAuth.value?.url}/${ApiEndpoints.sendText}`,
      headers: {
        authorization: `Bearer ${activeAuth.value?.token}`,
      },
      data: {
        wmid,
        content,
      },
    })
      .then(() => {
        inputValue.value = ''
        toast.success('发送成功喵~')
      })
      .catch(() => {
        toast.error('发送失败喵~')
      })
  }, 1000),
})

const { mutate: sendEmoticon } = useMutation({
  mutation: useThrottleFn(
    async (emoticon: Model.Emoticon) => {
      const wmid = room.value?.wmid

      if (!wmid)
        return

      return CapacitorHttp.post({
        url: `${activeAuth.value?.url}/${ApiEndpoints.emoticon}`,
        headers: {
          authorization: `Bearer ${activeAuth.value?.token}`,
        },
        data: {
          wmid,
          emoticon,
        },
      })
        .then(() => {
          toast.success('发送成功喵~')
        })
        .catch(() => {
          toast.error('发送失败喵~')
        })
    },
    1000 * 4,
  ),
})

function onSendText() {
  const value = inputValue.value.trim()

  if (!value)
    return

  sendText(value)
}

function handleSelectEmoticon(pkg: Model.EmoticonPkg, emoticon: Model.Emoticon) {
  if (pkg.pkg_type === 3) {
    if (emoticon.emoji.length + inputValue.value.length <= MAX_LENGTH)
      inputValue.value += emoticon.emoji

    inputEl.value?.focus()
  }
  else {
    sendEmoticon(emoticon)
  }
}
</script>

<template>
  <div v-if="sessionWithRooms?.length !== 0" class="size-full space-y-4">
    <div class="card-border rounded-2xl p-4 grid gap-2">
      <div class="flex items-center justify-between">
        <UserSelect v-model="session" :data="sessionWithRooms ?? []" />

        <div class="flex">
          <button v-haptic class="btn btn-lg btn-square btn-primary btn-ghost" @click="$router.push('/auth')">
            <LucideScanLine />
          </button>
          <button v-haptic class="btn btn-lg btn-square btn-primary btn-ghost" :disabled="isLoading" @click="refetch()">
            <LucideRefreshCw />
          </button>
        </div>
      </div>

      <LiveRoomTab v-model="room" :data="session?.rooms ?? []" />
    </div>

    <div class="grid grid-cols-3 w-full gap-2">
      <button v-haptic class="btn btn-lg btn-primary rounded-2xl" @click="changeVolume(Model.ChangeVolumeTypeEnum.Plus)">
        <LucidePlus />
      </button>

      <button v-haptic class="btn btn-lg btn-primary rounded-2xl" @click="changeVolume(Model.ChangeVolumeTypeEnum.Mute)">
        <LucideVolumeOff />
      </button>
      <button v-haptic class="btn btn-lg btn-primary rounded-2xl" @click="changeVolume(Model.ChangeVolumeTypeEnum.Minus)">
        <LucideMinus />
      </button>
    </div>

    <div class="join rounded-2xl w-full">
      <input ref="inputRef" v-model="inputValue" type="email" class="input join-item input-lg rounded-l-2xl text-md" placeholder="输入弹幕捏~" required>
      <button v-haptic class="btn btn-primary join-item input-lg rounded-r-2xl text-md w-25" @click="onSendText">
        发送
      </button>
    </div>

    <Transition name="fade">
      <EmoticonTab v-if="emoticon" :data="emoticon ?? []" @select="handleSelectEmoticon" />
    </Transition>
  </div>
  <div v-else class="flex-center w-full flex-col -translate-y-14">
    <Character />

    <div class="flex flex-wrap w-full text-center justify-center">
      <p class="w-full mb-2">
        没有打开直播间捏~
      </p>

      <div class="flex gap-2 flex-col w-50">
        <button v-haptic class="btn btn-primary btn-lg" :disabled="isLoading" @click="refetch()">
          <LucideRefreshCw /> 刷新
        </button>

        <button v-haptic class="btn btn-lg btn-primary" @click="$router.push('/auth')">
          <LucideScanLine /> 扫码
        </button>
      </div>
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
