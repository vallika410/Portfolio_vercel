export function GET() {
  const robotsTxt = `User-agent: *
Allow: /

Sitemap: https://pravallika-portfolio.vercel.app/sitemap.xml`

  return new Response(robotsTxt, {
    headers: {
      "Content-Type": "text/plain",
    },
  })
}
