import type { Item, Size } from './fit'
export type SetId = 'isolate' | 'reveal' | 'compression' | 'thule'
export type Kit = { name: string; cubes: Item[] } & (
  { id: SetId; source: string } | { id?: never; source?: never }
)
// Manufacturer external dimensions checked 2026-12-26. Take the larger of
// the two published values per axis to avoid rounding a fit down.
function cube(name: string, inches: Size, cm: Size): Item {
  return {
    name,
    size: inches.map((v, i) =>
      Math.round(Math.max(v * 254, cm[i] * 100)),
    ) as Size,
  }
}
const base = 'https://eaglecreek.com/products/pack-it-'
const standard = [
  cube('XS', [7.5, 4.5, 2.5], [19, 11, 6]),
  cube('S', [10, 7, 3], [25, 18, 8]),
  cube('M', [14, 10, 3], [36, 25, 8]),
]
export const catalog: (Kit & { id: SetId })[][] = [
  (['Isolate', 'Reveal'] as const).map((line) => ({
    id: line === 'Isolate' ? 'isolate' : 'reveal',
    name: 'Eagle Creek ' + line + ' XS/S/M',
    source: base + line.toLowerCase() + '-cube-set-xssm',
    cubes: standard,
  })),
  [
    {
      id: 'compression',
      name: 'Eagle Creek Isolate Compression S/M',
      source: base + 'isolate-compression-cube-set-sm',
      cubes: [
        cube('S', [10, 7, 1], [25, 18, 2.5]),
        cube('M', [14, 10, 1], [36, 25, 2.5]),
      ],
    },
    {
      id: 'thule',
      name: 'Thule Compression 3204860 S/M',
      source:
        'https://www.thule.com/en-us/organizers/packing-cubes-and-folders/thule-compression-packing-cube-set-_-3204860',
      cubes: [
        cube('S', [10, 7, 1.25], [25, 18, 3]),
        cube('M', [13.4, 9.1, 1.25], [34, 23, 3]),
      ],
    },
  ],
]
