/**
 * What's in the room, block by block.
 */
import tellyPicture from '@/assets/images/telly.webp'
import { box, floorPanel, glow, leftPanel, picture, rightPanel, type Shape } from './iso'

const WOOD = '#a3602f'
const DARK_WOOD = '#8a4f25'
const PLASTIC = '#2b2438'
const CREAM = '#f6e6c8'
const RED = '#c9432f'
const ORANGE = '#e4572e'
const SKIN = '#e8a878'
const HAIR = '#5a3018'
const SUIT = '#4a3a3a'
const TEAL = '#3a929b'

export const LED = { ok: '#6be39a', busy: '#ffc24b', bad: '#ff5d5d', off: '#5b5170' }

const ship = (x: number, y: number, z: number): Shape[] => [
  ...box(x + 0.1, y + 0.5, z, 0.7, 1.5, 0.3, '#7a3d1a'),
  ...box(x, y + 0.3, z + 0.3, 0.9, 1.9, 0.25, '#a3562a'),
  ...box(x + 0.15, y + 0.1, z + 0.45, 0.6, 0.35, 0.55, '#a3562a'),
  ...box(x + 0.15, y + 2.1, z + 0.45, 0.6, 0.35, 0.4, '#a3562a'),
  ...box(x + 0.38, y + 1.15, z + 0.5, 0.12, 0.12, 1.6, HAIR),
  ...box(x + 0.5, y + 0.55, z + 0.85, 0.08, 1.3, 1.05, '#fff4dc'),
  rightPanel(x + 0.59, y + 0.95, z + 1.2, 0.5, 0.35, ORANGE),
]

const router = (x: number, y: number, z: number): Shape[] => [
  ...box(x, y, z, 1.4, 0.8, 0.28, PLASTIC),
  ...[0.05, 0.65, 1.25].flatMap((offset) => box(x + offset, y + 0.05, z + 0.28, 0.1, 0.1, 1, PLASTIC)),
  ...[LED.busy, LED.ok, LED.ok].map((color, i) => leftPanel(y + 0.81, x + 0.2 + i * 0.22, z + 0.09, 0.12, 0.1, glow(color))),
]

const laptop = (x: number, y: number, z: number): Shape[] => [
  ...box(x, y, z, 1.6, 1.05, 0.1, '#8d93a3'),
  ...box(x, y + 1.05, z, 1.6, 0.1, 1.1, '#aab0bf'),
  leftPanel(y + 1.16, x + 0.55, z + 0.36, 0.5, 0.42, ORANGE),
  leftPanel(y + 1.17, x + 0.66, z + 0.58, 0.24, 0.2, CREAM),
]

/** A framed print of this website: a title, a card and the room itself. */
const print = (x: number, y: number, z: number): Shape[] => {
  const front = y + 0.11
  return [
    ...box(x, y, z, 1.7, 0.1, 1.25, CREAM),
    leftPanel(front, x + 0.12, z + 0.12, 1.46, 1.01, '#f7b795'),
    leftPanel(front, x + 0.24, z + 0.82, 0.5, 0.14, PLASTIC),
    leftPanel(front, x + 0.24, z + 0.64, 0.38, 0.08, PLASTIC),
    leftPanel(front, x + 0.24, z + 0.26, 0.5, 0.26, '#ffffff'),
    leftPanel(front, x + 0.88, z + 0.3, 0.56, 0.62, TEAL),
    leftPanel(front, x + 0.88, z + 0.3, 0.56, 0.2, '#d39a5e'),
    leftPanel(front, x + 1.04, z + 0.62, 0.26, 0.16, PLASTIC),
  ]
}

const SPINES = [ORANGE, '#f3b340', '#2f7d86', CREAM, '#7b3f6e', RED, '#3f5f9e']

const bookshelf = (): Shape[] => {
  const shapes: Shape[] = box(0, 0.3, 0, 1.2, 2.9, 5.2, WOOD)
  for (const [row, z] of [0.3, 1.95, 3.6].entries()) {
    shapes.push(rightPanel(1.21, 0.5, z, 2.5, 1.35, '#4a2512'))
    for (let y = 0.58, i = row * 3; y < 2.75; i++) {
      const width = 0.17 + ((i * 7) % 4) * 0.05
      const height = 0.85 + ((i * 5) % 4) * 0.13
      const gap = (i * 3 + row) % 8 === 7
      if (!gap) shapes.push(rightPanel(1.22, y, z, width, height, SPINES[i % SPINES.length]))
      y += width + 0.03
    }
  }
  return shapes
}

const telly = (): Shape[] => [
  ...box(4.1, 0.1, 0, 5.9, 1.5, 1.2, WOOD),
  ...[4.3, 6.2, 8.1].map((x) => leftPanel(1.61, x, 0.2, 1.75, 0.8, DARK_WOOD)),
  ...box(4.2, 0.02, 2.5, 5.6, 0.22, 3.25, '#17131f'),
  picture(tellyPicture, 4.35, 0.25, 2.65, 5.3, 2.95),
]

const server = (): Shape[] => [
  ...box(10.5, 0.3, 0, 1.2, 2.1, 2.6, '#39314a'),
  rightPanel(11.71, 0.5, 0.25, 1.7, 2.1, '#191426'),
  ...([[0.65, 0.4, '#38d6e8'], [0.65, 1.45, '#ff5d8f'], [1.5, 1.45, '#ffc24b']] as const).flatMap(([y, z, color]) => [
    rightPanel(11.72, y, z, 0.7, 0.75, glow(color)),
    rightPanel(11.73, y + 0.2, z + 0.2, 0.3, 0.35, glow('#191426')),
  ]),
  leftPanel(2.41, 10.7, 2.15, 0.8, 0.2, LED.off),
]

/** One light on the front of the server, counting up from the bottom. */
export const serverLight = (slot: number, color: string): Shape => leftPanel(2.41, 10.7, 0.3 + slot * 0.29, 0.55, 0.13, glow(color))
export const SERVER_LIGHTS = 6

const aiden = (): Shape[] => [
  ...box(1.8, 4.1, 0.9, 1.7, 0.25, 2.5, RED), // chair
  ...box(1.8, 4.3, 0.9, 1.7, 1.3, 0.3, RED),
  ...box(1.6, 4.95, 2.3, 0.4, 0.7, 1, SUIT), // jacket, shirt and tie
  ...box(1.98, 4.85, 1.2, 1.34, 0.85, 2.1, SUIT),
  leftPanel(5.71, 2.4, 2.4, 0.5, 0.9, CREAM),
  leftPanel(5.72, 2.56, 1.9, 0.18, 1.35, RED),
  ...box(3.32, 4.95, 2.3, 0.4, 0.7, 1, SUIT),
  ...box(2.12, 4.8, 3.3, 1.1, 1.05, 1.15, SKIN), // head
  ...box(2.04, 4.72, 4.4, 1.26, 1.1, 0.35, HAIR),
  rightPanel(3.23, 4.8, 3.75, 0.6, 0.7, HAIR),
  ...box(2.04, 5.82, 4.2, 0.75, 0.1, 0.38, HAIR),
  leftPanel(5.86, 2.36, 3.86, 0.15, 0.2, PLASTIC), // eyes, beard and moustache
  leftPanel(5.86, 2.82, 3.86, 0.15, 0.2, PLASTIC),
  leftPanel(5.86, 2.24, 3.3, 0.86, 0.26, HAIR),
  leftPanel(5.86, 2.42, 3.6, 0.5, 0.1, HAIR),
]

/** The desk comes in layers, so Aiden's hands can type between the desk and the laptop. */
const desk = (): Shape[] => [
  ...box(0.7, 6.5, 0, 0.2, 0.2, 2, WOOD),
  ...box(3.5, 6.5, 0, 1.2, 1.75, 2, DARK_WOOD),
  leftPanel(8.26, 3.65, 1.1, 0.9, 0.7, WOOD),
  leftPanel(8.26, 3.65, 0.2, 0.9, 0.7, WOOD),
  ...box(0.7, 8.1, 0, 0.2, 0.2, 2, WOOD),
  ...box(0.5, 6.3, 2, 4.4, 2.1, 0.2, WOOD),
  ...[1.6, 3.32].flatMap((x) => box(x, 5.65, 2.3, 0.4, 1.15, 0.38, SUIT)), // Aiden's arms rest on it
]

export const hands: Shape[][] = [1.65, 3.36].map((x) => box(x, 6.8, 2.25, 0.32, 0.3, 0.25, SKIN))

export const deskTop: Shape[] = [...box(0.85, 7.2, 2.2, 0.34, 0.34, 0.42, CREAM), ...laptop(1.85, 6.95, 2.2)]

const windowView = (): Shape[] => {
  const shapes: Shape[] = [
    rightPanel(0.02, 4.2, 2.9, 4, 3.4, CREAM),
    rightPanel(0.03, 4.4, 3.1, 3.6, 3, { day: '#a9dff0', night: '#1b2350' }),
  ]
  const buildings = [[4.4, 1.2, 0.8], [5.2, 1.9, 0.7], [5.9, 0.9, 0.9], [6.8, 1.5, 0.6], [7.4, 1.1, 0.6]]
  buildings.forEach(([y, height, width], i) => {
    shapes.push(rightPanel(0.04, y, 3.1, width, height, { day: i % 2 ? '#d2994b' : '#e2b464', night: '#0f1230' }))
    for (let floor = 0; floor < Math.floor(height / 0.45); floor++) {
      shapes.push(rightPanel(0.05, y + 0.14 + (floor % 2) * 0.2, 3.25 + floor * 0.42, 0.17, 0.2, { day: '#c0853c', night: '#ffc24b' }))
    }
  })
  shapes.push(
    rightPanel(0.05, 7.3, 5.3, 0.4, 0.4, { day: '#a9dff0', night: '#fff4dc' }), // moon
    rightPanel(0.06, 6.13, 3.1, 0.14, 3, CREAM),
    rightPanel(0.06, 4.4, 4.5, 3.6, 0.14, CREAM),
    ...box(0, 4.1, 2.75, 0.35, 4.2, 0.18, CREAM)
  )
  return shapes
}

/** Walls, floor, window and rug: everything behind the furniture. */
export const shell: Shape[] = [
  floorPanel(-0.36, -0.2, -0.2, 12.6, 11.6, { day: '#d98f6c', night: '#120a22' }), // shadow
  ...box(0, 0, -0.35, 12, 11, 0.35, '#d39a5e'),
  ...Array.from({ length: 10 }, (_, i) => floorPanel(0, 0, i + 1, 12, 0.05, { day: '#b97f45', night: '#4d3548' })),
  ...box(-0.35, -0.35, -0.35, 0.35, 11.35, 7.35, TEAL),
  ...box(0, -0.35, -0.35, 12, 0.35, 7.35, TEAL),
  rightPanel(0.01, 0, 0, 11, 0.4, CREAM),
  leftPanel(0.01, 0, 0, 12, 0.4, CREAM),
  ...windowView(),
  floorPanel(0.01, 5.2, 3.6, 5.6, 5.6, '#f3d9a4'),
  floorPanel(0.02, 5.5, 3.9, 5, 5, RED),
  floorPanel(0.03, 6, 4.4, 4, 4, '#f3d9a4'),
  floorPanel(0.04, 6.3, 4.7, 3.4, 3.4, RED),
]

/** Light falling on the floor: sun through the window by day, the telly by night. */
export const sunlight: Shape[] = [4.4, 6.35].map((y) => floorPanel(0.05, 4.3, y, 2.6, 1.75, glow('#fff4cf'), 0.34))
export const tellyLight: Shape[] = [floorPanel(0.05, 4.2, 1.7, 5.6, 4.6, glow('url(#telly-light)'))]

/** Sofa and plant: in front of everything else. */
export const foreground: Shape[] = [
  ...box(6, 7.1, 0, 0.5, 2, 1.5, '#e07a2f'),
  ...box(6.5, 7.1, 0, 3, 1.6, 1, '#ec8a3a'),
  ...box(9.5, 7.1, 0, 0.5, 2, 1.5, '#e07a2f'),
  ...box(6, 8.7, 0, 4, 0.55, 2.1, '#ec8a3a'),
  ...box(10.7, 9.4, 0, 0.8, 0.8, 0.8, CREAM),
  ...box(10.8, 9.5, 0.8, 0.6, 0.6, 0.7, '#3f8f55'),
  ...box(10.45, 9.7, 1.4, 0.5, 0.5, 0.5, '#3f8f55'),
  ...box(11.1, 9.3, 1.5, 0.5, 0.5, 0.7, '#3f8f55'),
  ...box(10.85, 9.75, 1.9, 0.45, 0.45, 0.6, '#3f8f55'),
]

export const lamp: Shape[] = [
  ...box(0.35, 9.35, 0, 0.9, 0.9, 0.15, PLASTIC),
  ...box(0.73, 9.73, 0.15, 0.14, 0.14, 3.6, PLASTIC),
  floorPanel(4.65, 0.35, 9.35, 0.9, 0.9, { day: '#f5bf5f', night: '#ffdc92' }),
  leftPanel(10.25, 0.35, 3.7, 0.9, 0.95, { day: '#f3b340', night: '#ffd27a' }),
  rightPanel(1.25, 9.35, 3.7, 0.9, 0.95, { day: '#c08a34', night: '#f0a63c' }),
]

/** Furniture as it stands in the room, back to front. */
export const furniture = {
  books: bookshelf(),
  ship: ship(0.15, 0.5, 5.2),
  print: print(10.1, 0, 3.7),
  telly: telly(),
  router: router(7.8, 0.5, 1.2),
  server: server(),
  aiden: aiden(),
  laptop: desk(),
}

export type ObjectId = keyof typeof furniture

const crate = (): Shape[] => [
  ...box(0, 0, 0, 1.6, 1.6, 1.4, WOOD),
  leftPanel(1.61, 0.2, 0.2, 1.2, 1, DARK_WOOD),
  rightPanel(1.61, 0.2, 0.2, 1.2, 1, DARK_WOOD),
]

/** The same objects on their own, for use as illustrations. */
export const icons = {
  books: bookshelf(),
  ship: ship(0, 0, 0),
  print: print(0, 0, 0),
  telly: [...box(0, 0, 0, 5.6, 0.22, 3.25, '#17131f'), picture(tellyPicture, 0.15, 0.23, 0.15, 5.3, 2.95)],
  router: router(0, 0, 0),
  laptop: laptop(0, 0, 0),
  crate: crate(),
}

export type IconId = keyof typeof icons
