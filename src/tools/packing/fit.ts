// All dimensions are integer tenths of a millimetre, in length, width, depth order.
export type Size = [number, number, number]
export type Item = { name: string; size: Size }
export type Placement = Item & { x: number; y: number }
export const valid = (size: Size) =>
  size.length === 3 &&
  size.every((n) => Number.isSafeInteger(n) && n > 0 && n <= 100000)
const area = (items: Item[]) =>
  items.reduce((a, b) => a + b.size[0] * b.size[1], 0)

// In a layout slid left and up, each coordinate is a sum of intervening edges.
// Include unplaced items so the result does not depend on placement order.
function offsets(edges: number[]) {
  const values = new Set([0])
  for (const edge of edges) for (const v of [...values]) values.add(v + edge)
  return [...values]
}
function layout(
  [length, width, depth]: Size,
  fixed: Item | undefined,
  pieces: Item[],
) {
  const items = fixed ? [fixed, ...pieces] : pieces
  if (items.some((i) => i.size[2] > depth) || area(items) > length * width)
    return
  if (fixed && (fixed.size[0] > length || fixed.size[1] > width)) return
  for (let mask = 0; mask < 2 ** pieces.length; mask++) {
    const oriented = pieces.map(({ name, size }, i): Item => ({
      name,
      size: mask & (1 << i) ? [size[1], size[0], size[2]] : size,
    }))
    if (oriented.some(({ size: [l, w] }) => l > length || w > width)) continue
    const placed: Placement[] = fixed ? [{ ...fixed, x: 0, y: 0 }] : []
    const positions = oriented.map((piece) => {
      const others = oriented.filter((p) => p !== piece)
      if (fixed) others.push(fixed)
      return offsets(others.map((p) => p.size[0]))
        .flatMap((x) =>
          offsets(others.map((p) => p.size[1])).map((y) => ({
            ...piece,
            x,
            y,
          })),
        )
        .filter((p) => p.x + p.size[0] <= length && p.y + p.size[1] <= width)
    })
    function place(i: number): boolean {
      if (i === positions.length) return true
      for (const p of positions[i]) {
        if (
          placed.some(
            (q) =>
              p.x < q.x + q.size[0] &&
              q.x < p.x + p.size[0] &&
              p.y < q.y + q.size[1] &&
              q.y < p.y + p.size[1],
          )
        )
          continue
        placed.push(p)
        if (place(i + 1)) return true
        placed.pop()
      }
      return false
    }
    if (place(0)) return placed
  }
}

export function fit(
  bag: Size,
  fixed: Item | undefined,
  cubes: Item[],
  margin: number,
) {
  if (
    !valid(bag) ||
    !cubes.length ||
    cubes.length > 3 ||
    !Number.isSafeInteger(margin) ||
    margin < 0 ||
    cubes.some((c) => !valid(c.size)) ||
    (fixed && !valid(fixed.size))
  )
    return
  if (fixed && fixed.size.some((v, i) => v > bag[i])) return
  const smaller: Size = [bag[0] - margin, bag[1] - margin, bag[2] - margin]
  const subsets = Array.from({ length: 2 ** cubes.length - 1 }, (_, i) =>
    cubes.filter((_, j) => (i + 1) & (1 << j)),
  )
  subsets.sort((a, b) => b.length - a.length || area(b) - area(a))
  for (let n = cubes.length; n >= 1; n--) {
    for (const box of margin ? [smaller, bag] : [bag]) {
      for (const group of subsets.filter((s) => s.length === n)) {
        const placed = layout(box, fixed, group)
        if (placed)
          return {
            placed,
            count: n,
            tight: margin > 0 && box === bag,
            unused: cubes.filter((c) => !group.includes(c)),
            area: area(group),
          }
      }
    }
  }
  return {
    placed: layout(bag, fixed, [])!,
    count: 0,
    tight: false,
    unused: cubes,
    area: 0,
  }
}
