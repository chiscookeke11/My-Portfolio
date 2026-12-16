import { createClient } from "@supabase/supabase-js"
import { project_data } from "../src/data/projects_data";


const SITE = "https://www.okekechinedu.xyz"
const AUTHOR = "Chinedu Emmanuel Okeke"
const DEFAULT_IMAGE = `${SITE}/og-image.png` // must be an absolute URL

const isVideo = (url: string) =>
    /\.(mp4|webm|mov)(\?.*)?$/i.test(url);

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
        const supabaseUrl = process.env.SUPABASE_URL;
        const supabaseKey = process.env.SUPABASE_ANON_KEY;

        if (!supabaseUrl || !supabaseKey) {
            console.error("Missing Supabase environment variables");

            return res.status(500).send("Server configuration error");
        }

        const supabase = createClient(supabaseUrl, supabaseKey);

        const { data, error } = await supabase
            .from("knowledge_hub")
            .select("title, tagline, image_url, id")
            .eq("id", id)
            .eq("status", "Published")
            .maybeSingle();

        if (error) {
            console.error("Knowledge Hub lookup failed:", error);
            return res.status(500).send("Unable to retrieve article metadata");
        }

        if (data) {
            title = `${data.title} | ${AUTHOR}`;
            description = data.tagline || `Read ${data.title} by ${AUTHOR}.`;
            image = data.image_url || DEFAULT_IMAGE;
            url = `${SITE}/knowledge/${data.id}`;
        }
    }

    if (type === "project") {
        const project = project_data.find(
            (item) => item.id === String(id)
        );

        if (project) {
            title = `${project.title} | ${AUTHOR}`;

            description =
                project.briefDescription ||
                `Explore ${project.title}, a software engineering project by ${AUTHOR}.`;

            // Videos cannot be used as Open Graph preview images.
            image = isVideo(project.image)
                ? DEFAULT_IMAGE
                : project.image.startsWith("http")
                    ? project.image
                    : `${SITE}${project.image.startsWith("/") ? "" : "/"}${project.image}`;

            url = `${SITE}/projects/${project.id}`;
        }
    }

    const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}" />
  <link rel="canonical" href="${esc(url)}" />
  <meta property="og:type" content="${type === "knowledge" || type === "project" ? "article" : "website"}" />
  <meta property="og:site_name" content="${esc(AUTHOR)}" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:url" content="${esc(url)}" />
  <meta property="og:image" content="${esc(image)}" />
  <meta property="og:image:alt" content="${esc(title)}" />


  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:site" content="@Chisco_js" />
  <meta name="twitter:creator" content="@Chisco_js" />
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