import { beforeEach, describe, expect, it, vi } from 'vitest'

class FalschesAudio {
  static alle: FalschesAudio[] = []
  src = ''
  playbackRate = 1
  defaultPlaybackRate = 1
  onended: (() => void) | null = null
  onerror: (() => void) | null = null
  constructor() {
    FalschesAudio.alle.push(this)
  }
  play = vi.fn(async () => {})
  pause = vi.fn()
}

const warte = () => new Promise((r) => setTimeout(r, 0))
let ton: typeof import('./ton')

beforeEach(async () => {
  FalschesAudio.alle = []
  vi.stubGlobal('Audio', FalschesAudio)
  vi.resetModules()
  ton = await import('./ton')
})

describe('Abspielen', () => {
  it('meldet true, wenn der Ton zu Ende ist', async () => {
    const p = ton.spieleUrl('a.m4a', 'a', 0.75)
    await warte()
    const a = FalschesAudio.alle[0]
    expect([a.src, a.playbackRate]).toEqual(['a.m4a', 0.75])
    a.onended!()
    expect(await p).toBe(true)
  })

  it('Anhalten beendet das Versprechen mit false (sonst hängt „Ganzen Dialog abspielen“)', async () => {
    const p = ton.spieleUrl('a.m4a', 'a')
    await warte()
    ton.stoppe()
    expect(await p).toBe(false)
  })

  it('ein neuer Ton löst den alten ab und nutzt dasselbe Element (nötig für Safari)', async () => {
    const eins = ton.spieleUrl('a.m4a', 'a')
    await warte()
    const zwei = ton.spieleUrl('b.m4a', 'b')
    expect(await eins).toBe(false)
    await warte()
    expect(FalschesAudio.alle.length).toBe(1)
    FalschesAudio.alle[0].onended!()
    expect(await zwei).toBe(true)
  })

  it('wird vor dem Laden abgebrochen, startet der Ton nicht mehr', async () => {
    let laden!: (u: string) => void
    const p = ton.spieleUrl(new Promise<string>((r) => (laden = r)), 'a')
    ton.stoppe()
    laden('a.m4a')
    expect(await p).toBe(false)
    await warte()
    expect(FalschesAudio.alle[0].play).not.toHaveBeenCalled()
  })
})
