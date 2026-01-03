import type { CapacitorConfig } from '@capacitor/cli'

const config: CapacitorConfig = {
  appId: 'com.blmremote.app',
  appName: 'BLMRemote',
  webDir: 'dist',
  server: {
    url: 'http://192.168.3.24:3000',
    cleartext: true,
    hostname: 'blm.remote.app',
    androidScheme: 'https',
  },

  // plugins: {
  //   CapacitorHttp: {
  //     enabled: true,
  //   },
  //   CapacitorCookies: {
  //     enabled: true,
  //   },
  // },
  android: {
    allowMixedContent: true,
  },
}

export default config
