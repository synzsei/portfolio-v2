import { test } from 'node:test'
import assert from 'node:assert/strict'
import { fit } from './fit.ts'
const cube = (l, w, d = 1) => ({ name: 'cube', size: [l, w, d] })
test('rotation, exact edges and clearance', () => {
  const result = fit([10, 6, 2], undefined, [cube(6, 10)], 1)
  assert.deepEqual(result.placed[0].size, [10, 6, 1])
  assert.equal(result.tight, true)
  assert.equal(fit([11, 7, 2], undefined, [cube(6, 10)], 1).tight, false)
})
test('invalid and oversize reserved dimensions', () => {
  for (const v of [0, -1, NaN, Infinity, undefined])
    assert.equal(fit([10, 10, v], undefined, [cube(1, 1)], 0), undefined)
  assert.equal(fit([10, 10, 10], cube(5, 3, 11), [cube(1, 1)], 0), undefined)
})
test('depth and shape can rule out a fit despite sufficient volume', () => {
  assert.equal(fit([10, 10, 5], undefined, [cube(1, 1, 6)], 0).count, 0)
  assert.equal(
    fit([10, 10, 5], undefined, [cube(6, 6), cube(6, 6)], 0).count,
    1,
  )
})
test('three cubes and a reserved corner, no overlap', () => {
  const cubes = [cube(140, 100), cube(100, 70), cube(75, 45)]
  assert.equal(fit([200, 140, 50], undefined, cubes, 0).count, 3)
  const { count, placed, unused } = fit([200, 140, 50], cube(120, 50), cubes, 0)
  assert.equal(count, 2)
  assert.equal(unused.length, 1)
  for (const [i, p] of placed.entries()) {
    assert.ok(p.x + p.size[0] <= 200 && p.y + p.size[1] <= 140)
    for (const q of placed.slice(0, i))
      assert.ok(
        p.x >= q.x + q.size[0] ||
          q.x >= p.x + p.size[0] ||
          p.y >= q.y + q.size[1] ||
          q.y >= p.y + p.size[1],
      )
  }
})
