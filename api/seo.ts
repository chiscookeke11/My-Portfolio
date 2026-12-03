import { createClient } from "@supabase/supabase-js"

const supabase = createClient(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_ANON_KEY!
)

const SITE = "https://www.okekechinedu.xyz"
const AUTHOR = "Chinedu Emmanuel Okeke"
const DEFAULT_IMAGE = `${SITE}/og-default.jpg` // must be an absolute URL

const esc = (s = "") =>
    s.replace(/&/g, "&amp;").replace(/"/g, "&quot;")
        .replace(/</g, "&lt;").replace(/>/g, "&gt;")

export default async function handler(req: any, res: any) {
    const { type, id } = req.query
    let title = `${AUTHOR} | Software Engineer`
    let description = "Software Engineer and AI/ML Engineer building useful software."
    let image = DEFAULT_IMAGE
    let url = SITE

    if (type === "knowledge") {
        const { data } = await supabase
            .from("knowledge_hub")
            .select("title, tagline, image_url, id")
            .eq("id", id)
            .eq("status", "Published")
            .maybeSingle()

        if (data) {
            title = `${data.title} | ${AUTHOR}`
            description = data.tagline || `Read ${data.title} by ${AUTHOR}.`
            image = data.image_url || DEFAULT_IMAGE
            url = `${SITE}/knowledge/${data.id}`
        }
    }

    if (type === "project") {
        // adjust table/columns to match your projects data source
        const { data } = await supabase
            .from("projects")
            .select("title, description, image_url, id")
            .eq("id", id)
            .maybeSingle()

        if (data) {
            title = `${data.title} | ${AUTHOR}`
            description = data.description
            image = data.image_url || DEFAULT_IMAGE
            url = `${SITE}/projects/${data.id}`
        }
    }

    const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}" />
  <link rel="canonical" href="${esc(url)}" />
  <meta property="og:type" content="${type === "knowledge" ? "article" : "website"}" />
  <meta property="og:site_name" content="${AUTHOR}" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:url" content="${esc(url)}" />
  <meta property="og:image" content="${esc(image)}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(title)}" />
  <meta name="twitter:description" content="${esc(description)}" />
  <meta name="twitter:image" content="${esc(image)}" />
</head>
<body></body>
</html>`

    res.setHeader("Content-Type", "text/html; charset=utf-8")
    res.setHeader("Cache-Control", "s-maxage=3600, stale-while-revalidate=86400")
    res.status(200).send(html)
}