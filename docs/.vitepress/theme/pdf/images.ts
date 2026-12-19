import portrait from './portrait.png'
import symbols from './simple-icons.json'

function surface(size: number) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  return canvas.getContext('2d')!
}

export async function profilePhoto() {
  const image = new Image()
  image.src = portrait
  await image.decode()
  const ctx = surface(400)
  ctx.beginPath()
  ctx.arc(200, 200, 200, 0, 2 * Math.PI)
  ctx.clip()
  ctx.drawImage(image, -108, -12, 680, 680)
  return ctx.canvas
}

// Vetores de Simple Icons (CC0), extraídos de @iconify-json/simple-icons.
export function technologyIcon(id: string) {
  const symbol = symbols[id as keyof typeof symbols]
  if (!symbol) return
  const ctx = surface(120)
  ctx.fillStyle = '#ffffff'
  ctx.beginPath()
  ctx.roundRect(0, 0, 120, 120, 12)
  ctx.fill()
  ctx.translate(18, 18)
  ctx.scale(3.5, 3.5)
  ctx.fillStyle = symbol.color
  ctx.fill(new Path2D(symbol.path))
  return ctx.canvas
}

const paths = {
  work: 'M3 7H21V21H3ZM9 7V4H15V7M3 12Q12 16 21 12M12 12V16',
  education: 'M2 9L12 4L22 9L12 14ZM6 11V17Q12 21 18 17V11M22 9V16',
  results: 'M3 3V21H22M6 15L11 10L15 13L21 5M16 5H21V10',
  phone: 'M4 3H8L10 8L7 11Q9 15 13 17L16 14L21 16V20Q14 23 6 14Q2 9 4 3Z',
  email: 'M2 5H22V19H2ZM2 5L12 13L22 5',
  location: 'M12 22Q-2 7 12 2Q26 7 12 22ZM15 9A3 3 0 1 1 9 9A3 3 0 1 1 15 9',
  link: 'M10 14L14 10M9 10L6 13A4 4 0 0 0 12 19L15 16M15 14L18 11A4 4 0 0 0 12 5L9 8'
}

export function glyph(name: keyof typeof paths, color: string) {
  const ctx = surface(96)
  ctx.scale(4, 4)
  ctx.lineWidth = 2
  ctx.lineJoin = 'round'
  ctx.lineCap = 'round'
  ctx.strokeStyle = color
  ctx.stroke(new Path2D(paths[name]))
  return ctx.canvas
}
