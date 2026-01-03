import { type } from 'arktype'

export namespace Model {
  export interface AuthRecord {
    token: string
    url: string
  }

  export const QRCodeScanResult = type({
    ips: 'string[] >= 1',
    port: 'number',
    token: 'string',
    ssl: 'boolean?',
  })

  export type QRCodeScanResult = type.infer<typeof QRCodeScanResult>

  interface TopShow {
    top_left: { image: string, text: string }
    top_right: { image: string, text: string }
  }

  export const Emoticon = type({
    emoji: 'string',
    describe: 'string?',
    url: 'string.url',
    is_dynamic: 'number',
    in_player_area: 'number',
    width: 'number',
    height: 'number',
    identity: 'number',
    unlock_need_gift: 'number',
    perm: 'number',
    unlock_need_level: 'number',
    emoticon_value_type: 'number',
    bulge_display: 'number',
    unlock_show_text: 'string?',
    unlock_show_color: 'string?',
    emoticon_unique: 'string',
    unlock_show_image: 'string?',
    emoticon_id: 'number',
  })

  export type Emoticon = typeof Emoticon.infer

  export interface EmoticonPkg {
    emoticons: Emoticon[]
    pkg_id: number
    pkg_name: string
    pkg_type: number
    pkg_descript: string
    pkg_perm: number
    unlock_identity: number
    unlock_need_gift: number
    current_cover: string
    recently_used_emoticons: Emoticon[]
    top_show: TopShow
    top_show_recent: TopShow
  }

  export const SendTextDanmakuInput = type({
    wmid: 'string',
    content: 'string <= 40',
  })

  export type SendTextDanmakuInput = typeof SendTextDanmakuInput.infer

  export const SendEmoticonDanmakuInput = type({
    wmid: 'string',
    emoticon: Emoticon,
  })

  export type SendEmoticonDanmakuInput = typeof SendEmoticonDanmakuInput.infer

  export enum ChangeVolumeTypeEnum {
    Mute = 'mute',
    Unmute = 'unmute',
    Plus = 'plus',
    Minus = 'minus',
  }

  export const ChangeVolumeInput = type({
    wmid: 'string',
    type: type.valueOf(ChangeVolumeTypeEnum),
  })

  export type ChangeVolumeInput = typeof ChangeVolumeInput.infer

  export interface QuickDanmaku {
    id: number
    createdAt: number
    updatedAt: number
    content: string
  }

  export interface LiveRoomWithWmid {
    wmid: string
    id: number
    name: string
    title: string | null
    uid: string
    roomId: string
    shortId: string
    nickname: string | null
    tags: string | null
    status: 0 | 1 | 2 | null
    face: string
    keyframe: string | null
    cover: string | null
    createdAt: number
    updatedAt: number
  }

  export interface SessionWithRooms {
    name: string
    id: number
    createdAt: number
    updatedAt: number
    isPrimary: boolean | null
    isDefault: boolean | null
    biliName: string | null
    biliUid: string | null
    biliFace: string | null
    rooms: LiveRoomWithWmid[]
  }
}
