import { getCollection } from 'astro:content'

export async function publishedPosts() {
  const posts = await getCollection('blog', ({ data }) => !data.draft)
  return posts
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime())
    .map((post) => ({
      ...post,
      href: '/blog/' + post.id + '/',
      minutes: Math.max(
        1,
        Math.ceil((post.body ?? '').trim().split(/\s+/).length / 220),
      ),
      published: post.data.date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        timeZone: 'UTC',
      }),
    }))
}
