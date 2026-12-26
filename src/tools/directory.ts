import carryOn from './previews/dunes.webp'
import backpack from './previews/forest.webp'
import checked from './previews/city.webp'

const planner = '/tools/packing-cube-fit/'

// Array order is the featured order. Presets open the same tool with a scene selected.
export const entries = [
  {
    title: 'Packing Cube Planner',
    category: 'Planners',
    href: planner,
    preview: carryOn,
    description: 'Check which packing cubes fit around your shoes, camera or toiletries.',
    keywords: 'travel suitcase carry-on luggage',
    color: '#713317',
  },
  {
    title: 'Backpack',
    category: 'Bag presets',
    href: planner + '?scene=forest',
    preview: backpack,
    description: '42 × 28 × 15 cm',
    keywords: 'travel packing cube hiking forest',
    color: '#304424',
  },
  {
    title: 'Checked luggage',
    category: 'Bag presets',
    href: planner + '?scene=city',
    preview: checked,
    description: '68 × 45 × 18 cm',
    keywords: 'travel packing cube suitcase city',
    color: '#68263c',
  },
]
