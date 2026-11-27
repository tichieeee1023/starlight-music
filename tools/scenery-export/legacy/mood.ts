import type {Planet} from './destinations'

// 항해 길이가 도착 풍경의 시간대(빛)를 정한다. 같은 별도 길이에 따라 다른 얼굴로 맞이한다.
export type Mood = 'dusk' | 'dawn' | 'night'
export const moodList: Mood[] = ['dusk', 'dawn', 'night']
export const moods: Record<Mood, {name: string; wash: string; hint: string}> = {
  dusk: {name: '노을빛', wash: '#ffffff', hint: '짧은 항해 · 노을빛으로 물든 풍경에 닿아요.'},
  dawn: {name: '새벽빛', wash: '#d7d2f0', hint: '보통 항해 · 푸르게 깨어나는 새벽빛 풍경에 닿아요.'},
  night: {name: '한밤빛', wash: '#6275aa', hint: '긴 항해 · 별과 반딧불이 가득한 한밤빛 풍경에 닿아요.'}
}
export const moodOf = (hours: number): Mood => (hours >= 8 ? 'night' : hours >= 3 ? 'dawn' : 'dusk')
export const shotKey = (planet: Planet, mood: Mood) => planet + ':' + mood

type Ctx = CanvasRenderingContext2D

// 풍경 위에 시간대의 색을 곱해 입힌다 (좌표계는 호출한 쪽의 변환을 따른다).
export function grade(c: Ctx, mood: Mood, w: number, h: number) {
  if (mood === 'dusk') return
  c.save()
  c.globalCompositeOperation = 'multiply'
  c.fillStyle = moods[mood].wash
  c.fillRect(0, 0, w, h)
  c.restore()
}

// 색을 입힌 뒤에 얹는 빛: 한밤에는 별과 반딧불이, 새벽에는 낮게 깔린 옅은 안개빛.
export function afterglow(c: Ctx, mood: Mood, time: number) {
  if (mood === 'dawn') {
    const haze = c.createLinearGradient(0, 150, 0, 300)
    haze.addColorStop(0, '#ffd6dc00')
    haze.addColorStop(0.5, '#ffd6dc40')
    haze.addColorStop(1, '#ffd6dc00')
    c.fillStyle = haze
    c.fillRect(0, 150, 600, 150)
  }
  if (mood === 'night') {
    for (let i = 0; i < 34; i++) {
      const a = 0.25 + 0.6 * Math.sin(time * 1.1 + i * 1.9) ** 2
      c.fillStyle = 'rgba(255,246,214,' + a + ')'
      c.beginPath()
      c.arc((i * 97) % 600, 6 + ((i * 53) % 150), 0.7 + (i % 3) * 0.35, 0, Math.PI * 2)
      c.fill()
    }
    for (let i = 0; i < 14; i++) {
      const x = 300 + ((i * 53) % 280) + Math.sin(time * 0.4 + i) * 14
      const y = 190 + ((i * 37) % 120) + Math.cos(time * 0.5 + i * 2) * 9
      const a = 0.35 + 0.55 * Math.sin(time * 1.7 + i * 2.3) ** 2
      const g = c.createRadialGradient(x, y, 0, x, y, 8)
      g.addColorStop(0, 'rgba(246,255,176,' + a + ')')
      g.addColorStop(1, 'rgba(246,255,176,0)')
      c.fillStyle = g
      c.fillRect(x - 8, y - 8, 16, 16)
    }
  }
}
