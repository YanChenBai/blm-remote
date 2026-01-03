import { CapacitorBarcodeScanner, CapacitorBarcodeScannerTypeHint } from '@capacitor/barcode-scanner'
import { CapacitorHttp } from '@capacitor/core'
import { type } from 'arktype'
import { ApiEndpoints } from '@/api'
import { Model } from '@/model'
import { hapticsImpactMedium } from '@/utils'

export async function scanQRCode() {
  const { ScanResult } = await CapacitorBarcodeScanner.scanBarcode({ hint: CapacitorBarcodeScannerTypeHint.QR_CODE })

  const result = Model.QRCodeScanResult(JSON.parse(ScanResult))

  if (result instanceof type.errors)
    throw new TypeError('Invalid QR Code')

  return result
}

export function probeAvailableAddress({ ips, port, token, ssl }: Model.QRCodeScanResult) {
  const protocol = ssl ? 'https' : 'http'

  const tasks = ips.map(async (ip) => {
    const prefixUrl = `${protocol}://${ip}:${port}`

    return CapacitorHttp.get({
      url: `${prefixUrl}/${ApiEndpoints.ping}`,
      headers: {
        authorization: `Bearer ${token}`,
      },
    }).then(() => prefixUrl)
  })

  return Promise.any(tasks)
}

export const useAuthStore = defineStore('auth', () => {
  const router = useRouter()
  const records = ref<Model.AuthRecord[]>([])
  const activeIndex = ref<number | null>(null)

  function add(record: Model.AuthRecord) {
    const findIndex = records.value.findIndex(r => r.url === record.url)

    if (findIndex >= 0)
      records.value.splice(findIndex, 1)

    records.value.push(record)
    activeIndex.value = records.value.length - 1
  }

  function remove(record: Model.AuthRecord) {
    records.value = records.value.filter(r => r.url !== record.url)

    if (records.value.length <= 0) {
      activeIndex.value = null
    }
    else {
      activeIndex.value = 0
    }
  }

  function setActiveIndex(i: number) {
    if (i < 0 || i >= records.value.length)
      return

    activeIndex.value = i

    return records.value[i]
  }

  const activeAuth = computed(() => {
    if (activeIndex.value === null)
      return null

    return records.value[activeIndex.value]
  })

  async function login(data: Model.AuthRecord) {
    return await CapacitorHttp.post({
      url: `${data.url}/${ApiEndpoints.auth}`,
      headers: {
        authorization: `Bearer ${data.token}`,
      },
    }).then(res => res.data)
  }

  async function changeActiveAuth(index: number) {
    const toastId = toast.loading('Connecting...')

    try {
      if (index < 0 || index >= records.value.length)
        return

      const rec = setActiveIndex(index)

      if (!rec)
        return

      await login(rec)

      toast.success('Connected')
      router.push({ name: 'index' })
    }
    catch {
      toast.error('Authentication Failed')
    }
    finally {
      toast.dismiss(toastId)
    }
  }

  async function scanConnect() {
    const toastId = toast.loading('Connecting...')

    try {
      const result = await scanQRCode()

      const url = await probeAvailableAddress(result)

      const rec = { url, token: result.token }

      await login(rec)

      add(rec)

      hapticsImpactMedium()

      toast.success('Connected')

      router.push({ name: 'index' })
    }
    catch {
      toast.error('Invalid QR Code')
    }

    finally {
      toast.dismiss(toastId)
    }
  }

  return {
    activeIndex,
    records,
    activeAuth,
    add,
    remove,
    setActiveIndex,
    login,
    scanConnect,
    changeActiveAuth,
  }
}, {
  persist: true,
})

export function useAuth() {
  const { add, remove, setActiveIndex, login, scanConnect, changeActiveAuth, ...auth } = useAuthStore()

  return {
    add,
    remove,
    setActiveIndex,
    login,
    scanConnect,
    changeActiveAuth,
    activeAuth: computed(() => auth.activeAuth),
    activeIndex: computed(() => auth.activeIndex),
    records: computed(() => auth.records),
  }
}
