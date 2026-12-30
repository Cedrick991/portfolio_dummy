// GET /api/github-contributions
// Reads my public contribution calendar from GitHub on the server (the
// browser can't, because GitHub's page doesn't allow cross-site requests)
// and returns it as JSON for the GitHub section of the site. Vercel caches
// the answer for 6 hours, so GitHub is asked a few times a day at most.

const USER = 'Cedrick991'

export async function GET() {
  try {
    const res = await fetch(`https://github.com/users/${USER}/contributions`, {
      headers: { 'User-Agent': 'portfolioced-site', Accept: 'text/html' }
    })
    if (!res.ok) throw new Error(`GitHub answered ${res.status}`)
    const html = await res.text()

    const days = []
    for (const m of html.matchAll(/<td\b[^>]*ContributionCalendar-day[^>]*>/g)) {
      const tag = m[0]
      const date = /data-date="(\d{4}-\d{2}-\d{2})"/.exec(tag)?.[1]
      const level = /data-level="(\d)"/.exec(tag)?.[1]
      if (date && level !== undefined) days.push({ date, level: Number(level) })
    }
    days.sort((a, b) => (a.date < b.date ? -1 : 1))

    const text = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ')
    const total = /([\d,]+) contributions? in the last year/i.exec(text)?.[1]

    if (!days.length) throw new Error('No calendar found')

    return Response.json(
      { user: USER, total: total ? Number(total.replace(/,/g, '')) : null, days },
      { headers: { 'Cache-Control': 'public, max-age=3600, s-maxage=21600, stale-while-revalidate=86400' } }
    )
  } catch {
    return Response.json(
      { error: 'GitHub calendar unavailable' },
      { status: 502, headers: { 'Cache-Control': 'public, s-maxage=600' } }
    )
  }
}
