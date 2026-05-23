import { NitroModules } from 'react-native-nitro-modules'
import type { NitroWebrtcVad as NitroWebrtcVadSpec } from './specs/nitro-webrtc-vad.nitro'

const nativeNitroWebrtcVad =
  NitroModules.createHybridObject<NitroWebrtcVadSpec>('NitroWebrtcVad')

export type VadEventType = 'speechStart' | 'speechEnd'

export type VadEventInfo = {
  isSpeech: boolean
  speechFrames: number
  silenceFrames: number
  speechStartFrames: number
  speechEndFrames: number
}

export type VadListener = (eventType: VadEventType, timestampMs: number, info: VadEventInfo) => void

export type VadStartOptions = {
  mode?: number
  sampleRate?: number
  frameMs?: number
  speechStartFrames?: number
  speechEndFrames?: number
}

export const NitroWebrtcVad = {
  start(options: VadStartOptions = {}) {
    nativeNitroWebrtcVad.start(
      options.mode ?? 2,
      options.sampleRate ?? 16000,
      options.frameMs ?? 20,
      options.speechStartFrames ?? 3,
      options.speechEndFrames ?? 8
    )
  },
  stop() {
    nativeNitroWebrtcVad.stop()
  },
  setListener(listener: VadListener) {
    nativeNitroWebrtcVad.setListener((
      eventType,
      timestampMs,
      isSpeech,
      speechFrames,
      silenceFrames,
      speechStartFrames,
      speechEndFrames
    ) => {
      listener(eventType as VadEventType, timestampMs, {
        isSpeech,
        speechFrames,
        silenceFrames,
        speechStartFrames,
        speechEndFrames,
      })
    })
  },
  clearListener() {
    nativeNitroWebrtcVad.clearListener()
  },
  processFrame(pcm16: ArrayBuffer) {
    return nativeNitroWebrtcVad.processFrame(pcm16)
  },
}
