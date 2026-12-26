import assert from 'node:assert/strict'
import { readFileSync, existsSync, globSync } from 'node:fs'

const origin = new URL(process.env.SITE_URL ?? 'https://deyv.codes').origin
const read = path => readFileSync('dist/' + path, 'utf8')
const locations = file => Array.from(read(file).matchAll(/<loc>(.*?)<\/loc>/g), m => m[1])
assert.ok(read('robots.txt').includes(`Sitemap: ${origin}/sitemap-index.xml`))
const urls = locations('sitemap-index.xml').flatMap(url => {
  assert.equal(new URL(url).origin, origin)
  return locations(new URL(url).pathname)
})
const pages = globSync('**/index.html', { cwd: 'dist' })
assert.ok(pages.length)
const titles = new Set()
const descriptions = new Set()
for (const file of pages) {
  const url = new URL(file.replace(/index\.html$/, ''), origin).href
  const head = read(file).split('</head>')[0]
  assert.equal(urls.filter(item => item === url).length, 1, url)
  assert.equal(head.match(/rel="canonical"/g)?.length, 1, url)
  assert.ok(head.includes(`rel="canonical" href="${url}"`), url)
  const schema = JSON.parse(head.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])
  assert.equal(schema.url, url)
  assert.equal(new URL(schema.image).origin, origin)
  assert.ok(existsSync('dist' + new URL(schema.image).pathname), schema.image)
  assert.ok(head.includes(`property="og:url" content="${url}"`))
  for (const tag of ['og:image', 'twitter:image']) {
    assert.ok(head.includes(`"${tag}" content="${schema.image}"`), url)
  }
  titles.add(head.match(/<title>(.+?)<\/title>/)[1])
  descriptions.add(head.match(/name="description" content="([^"]+)"/)[1])
}
assert.equal(urls.length, pages.length)
assert.equal(titles.size, pages.length)
assert.equal(descriptions.size, pages.length)
console.log(`Verified SEO output for ${pages.length} pages on ${origin}`)
