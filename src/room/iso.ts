/**
 * A small isometric voxel renderer. Coordinates are in blocks: x runs down and to the
 * right, y down and to the left, z straight up. Everything returns plain shapes, drawn
 * in the order they are listed, so list objects from back to front.
 */
export interface Tone {
  day: string
  night: string
}

/** A hex colour is shaded by face and by time of day. A Tone is used exactly as given. */
export type Paint = string | Tone

export type Point = readonly [x: number, y: number]

export interface Polygon {
  kind: 'polygon'
  points: Point[]
  fill: Tone
  opacity?: number
}

export interface Picture {
  kind: 'picture'
  href: string
  width: number
  height: number
  transform: string
  points: Point[]
}

export type Shape = Polygon | Picture

const UNIT = 30
const COS_30 = 0.866

export function project(x: number, y: number, z: number): Point {
  return [round((x - y) * COS_30 * UNIT), round((x + y) * 0.5 * UNIT - z * UNIT)]
}

const round = (n: number) => Math.round(n * 10) / 10

/** The same colour day and night, for anything that gives off light. */
export const glow = (color: string): Tone => ({ day: color, night: color })

type Face = 'top' | 'left' | 'right'

const channels = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))

function mix(from: string, to: string, amount: number): string {
  const target = channels(to)
  return (
    '#' +
    channels(from)
      .map((value, i) => Math.round(value + (target[i] - value) * amount).toString(16).padStart(2, '0'))
      .join('')
  )
}

function shade(paint: Paint, face: Face): Tone {
  if (typeof paint !== 'string') return paint
  const day = face === 'top' ? mix(paint, '#ffffff', 0.16) : face === 'left' ? paint : mix(paint, '#1a0b2e', 0.24)
  const night = face === 'top' ? mix(day, '#2a1f5c', 0.5) : mix(day, '#150d33', 0.54)
  return { day, night }
}

const polygon = (points: Point[], fill: Tone, opacity?: number): Polygon => ({ kind: 'polygon', points, fill, opacity })

/** A flat panel lying on a horizontal plane. */
export const floorPanel = (z: number, x: number, y: number, w: number, d: number, paint: Paint, opacity?: number) =>
  polygon([project(x, y, z), project(x + w, y, z), project(x + w, y + d, z), project(x, y + d, z)], shade(paint, 'top'), opacity)

/** A flat panel facing down and to the left, at a fixed y. */
export const leftPanel = (y: number, x: number, z: number, w: number, h: number, paint: Paint, opacity?: number) =>
  polygon([project(x, y, z), project(x + w, y, z), project(x + w, y, z + h), project(x, y, z + h)], shade(paint, 'left'), opacity)

/** A flat panel facing down and to the right, at a fixed x. */
export const rightPanel = (x: number, y: number, z: number, d: number, h: number, paint: Paint, opacity?: number) =>
  polygon([project(x, y, z), project(x, y + d, z), project(x, y + d, z + h), project(x, y, z + h)], shade(paint, 'right'), opacity)

/** A solid block, showing its three visible faces. */
export const box = (x: number, y: number, z: number, w: number, d: number, h: number, paint: Paint): Polygon[] => [
  floorPanel(z + h, x, y, w, d, paint),
  leftPanel(y + d, x, z, w, h, paint),
  rightPanel(x + w, y, z, d, h, paint),
]

/** An image hung on a plane facing down and to the left. */
export function picture(href: string, x: number, y: number, z: number, w: number, h: number): Picture {
  const [originX, originY] = project(x, y, z + h)
  const scale = 100
  return {
    kind: 'picture',
    href,
    width: w * scale,
    height: h * scale,
    transform: `matrix(${(COS_30 * UNIT) / scale} ${(0.5 * UNIT) / scale} 0 ${UNIT / scale} ${originX} ${originY})`,
    points: [project(x, y, z), project(x + w, y, z), project(x + w, y, z + h), project(x, y, z + h)],
  }
}

/** A viewBox that fits the given shapes snugly. */
export function fitViewBox(shapes: Shape[], padding = 2): string {
  const points = shapes.flatMap((shape) => shape.points)
  const xs = points.map((p) => p[0])
  const ys = points.map((p) => p[1])
  const left = Math.min(...xs) - padding
  const top = Math.min(...ys) - padding
  return `${left} ${top} ${Math.max(...xs) + padding - left} ${Math.max(...ys) + padding - top}`
}
