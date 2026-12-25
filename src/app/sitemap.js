export const dynamic = 'force-static'

const routes = ['', '/about/', '/projects/', '/skills/', '/contact/']

export default function sitemap() {
  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL ||
    'https://gnanadeep4.github.io/Portfolio/'
  ).replace(/\/$/, '')
  const lastModified = new Date()

  return routes.map((route) => ({
    url: `${siteUrl}${route || '/'}`,
    lastModified,
    changeFrequency: route === '' ? 'monthly' : 'yearly',
    priority: route === '' ? 1 : 0.8,
  }))
}
