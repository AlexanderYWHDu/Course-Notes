import { library } from '../lib/library'

export async function GET() {
  const courses = await library()
  return Response.json(courses.map(c => ({
    slug: c.slug, code: c.code, text: [c.code, c.title, c.summary, c.guide.body].join(' '),
    notes: c.notes.map(n => ({title: n.title, url: n.url, text: n.entry.body}))
  })))
}
