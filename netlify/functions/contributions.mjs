import { contributions } from '../../server/github.ts'

export const config = { path: '/api/bento/contributions' }

export default async function calendar(request) {
  if (request.method !== 'GET') {
    return new Response(null, { status: 405, headers: { 'Cache-Control': 'no-store', Allow: 'GET' } })
  }
  try {
    return Response.json(await contributions(), {
      headers: {
        'Cache-Control': 'public, max-age=0, must-revalidate',
        // Visitors share one copy, so GitHub is asked at most about once every ten minutes.
        'Netlify-CDN-Cache-Control': 'public, durable, max-age=600',
      },
    })
  } catch (error) {
    console.error('GitHub contributions unavailable:', error.message)
    return new Response(null, { status: 503, headers: { 'Cache-Control': 'no-store' } })
  }
}
