import { Haptics, ImpactStyle } from '@capacitor/haptics'

const handlerMap = new WeakMap<HTMLElement, () => void>()

export const hapticDirective = {
  mounted(el: HTMLElement, binding: any) {
    const handler = () => {
      const style
        = binding.value === 'heavy'
          ? ImpactStyle.Heavy
          : binding.value === 'light'
            ? ImpactStyle.Light
            : ImpactStyle.Medium

      Haptics.impact({ style })
    }

    handlerMap.set(el, handler)

    el.addEventListener('click', handler)
  },

  beforeUnmount(el: HTMLElement) {
    const handler = handlerMap.get(el)
    if (handler) {
      el.removeEventListener('click', handler)
      handlerMap.delete(el)
    }
  },
}
