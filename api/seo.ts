import { createClient } from "@supabase/supabase-js";
import { project_data } from "../shared/projects-data.js";

const SITE = "https://www.okekechinedu.xyz";
const AUTHOR = "Chinedu Emmanuel Okeke";
const DEFAULT_IMAGE = `${SITE}/og-image.png`;

const escapeHtml = (value: unknown): string =>
    String(value ?? "").replace(/[&<>"']/g, (character) => {
        const entities: Record<string, string> = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;",
        };
        return entities[character];
    });

const isVideo = (url: string) => /\.(mp4|webm|mov)(\?.*)?$/i.test(url);

const toPlainText = (html: string): string =>
    html
        .replace(/<\/(p|div|h[1-6]|li|blockquote|section|article)>/gi, "\n")
        .replace(/<br\s*\/?\s*>/gi, "\n")
        .replace(/<[^>]*>/g, " ")
        .replace(/&nbsp;/gi, " ")
        .replace(/&amp;/gi, "&")
        .replace(/&lt;/gi, "<")
        .replace(/&gt;/gi, ">")
        .replace(/&quot;/gi, '"')
        .replace(/&#39;|&apos;/gi, "'")
        .replace(/&#(\d+);/g, (_, code: string) => String.fromCodePoint(Number(code)))
        .replace(/&#x([\da-f]+);/gi, (_, code: string) => String.fromCodePoint(parseInt(code, 16)))
        .replace(/[\t\r ]+/g, " ")
        .replace(/\n\s+/g, "\n")
        .trim();

const renderParagraphs = (value: string): string => {
    const paragraphs = value
        .split(/\n+/)
        .map((paragraph) => paragraph.trim())
        .filter(Boolean);

    return paragraphs.length
        ? paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("\n")
        : "<p>More details about this work will be available soon.</p>";
};

const renderPage = (options: {
    title: string;
    description: string;
    url: string;
    image: string;
    type: "article" | "website";
    content: string;
    structuredData: Record<string, unknown>;
}) => {
    const structuredData = JSON.stringify(options.structuredData).replace(/</g, "\\u003c");

    return `<!doctype html>
<html lang="en">
<head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${escapeHtml(options.title)}</title>
    <meta name="description" content="${escapeHtml(options.description)}" />
    <meta name="author" content="${AUTHOR}" />
    <meta name="robots" content="index, follow, max-image-preview:large" />
    <link rel="canonical" href="${escapeHtml(options.url)}" />
    <meta property="og:type" content="${options.type}" />
    <meta property="og:site_name" content="${AUTHOR}" />
    <meta property="og:title" content="${escapeHtml(options.title)}" />
    <meta property="og:description" content="${escapeHtml(options.description)}" />
    <meta property="og:url" content="${escapeHtml(options.url)}" />
    <meta property="og:image" content="${escapeHtml(options.image)}" />
    <meta property="og:image:alt" content="${escapeHtml(options.title)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:site" content="@Chisco_js" />
    <meta name="twitter:creator" content="@Chisco_js" />
    <meta name="twitter:title" content="${escapeHtml(options.title)}" />
    <meta name="twitter:description" content="${escapeHtml(options.description)}" />
    <meta name="twitter:image" content="${escapeHtml(options.image)}" />
    <script type="application/ld+json">${structuredData}</script>
</head>
<body>
    <main>
        ${options.content}
    </main>
</body>
</html>`;
};

export default async function handler(req: any, res: any) {
    const type = Array.isArray(req.query.type)
        ? req.query.type[0]
        : req.query.type;

    const id = Array.isArray(req.query.id)
        ? req.query.id[0]
        : req.query.id;

    const slug = Array.isArray(req.query.slug)
        ? req.query.slug[0]
        : req.query.slug;

    if (
        type !== "knowledge" && type !== "project"
    ) {
        return res.status(404).send("Page not found");
    }

    if (type === "project" && !id) {
        return res.status(404).send("Page not found");
    }

    if (
        type === "knowledge" &&
        (typeof slug !== "string" || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug))
    ) {
        return res.status(404).send("Page not found");
    }

    if (type === "project") {
        const project = project_data.find((item) => item.id === String(id));

        if (!project) {
            res.setHeader("X-Robots-Tag", "noindex");
            return res.status(404).send("Project not found");
        }

        const title = `${project.title} | ${AUTHOR}`;
        const description = project.briefDescription ||
            `Explore ${project.title}, a software engineering project by ${AUTHOR}.`;
        const url = `${SITE}/projects/${project.id}`;
        const image = isVideo(project.image)
            ? DEFAULT_IMAGE
            : project.image.startsWith("http")
                ? project.image
                : `${SITE}${project.image.startsWith("/") ? "" : "/"}${project.image}`;

        const content = `
            <article>
                <nav aria-label="Breadcrumb"><a href="${SITE}/projects">Projects</a></nav>
                <h1>${escapeHtml(project.title)}</h1>
                <p>${escapeHtml(description)}</p>
                <h2>Project overview</h2>
                ${renderParagraphs(toPlainText(project.caseStudy || project.briefDescription || ""))}
                <h2>Role and contribution</h2>
                <p><strong>Role:</strong> ${escapeHtml(project.role)}</p>
                <p><strong>Scope:</strong> ${escapeHtml(project.scope)}</p>
                <p><strong>Team:</strong> ${escapeHtml(project.Team)}</p>
                <h2>Technology</h2>
                <p>${escapeHtml(project.technology.join(", "))}</p>
                <h2>Impact</h2>
                ${renderParagraphs(toPlainText(project.impact || ""))}
                <p><a href="${escapeHtml(project.url)}" rel="noopener noreferrer">Visit the project</a></p>
            </article>`;

        return res
            .setHeader("Content-Type", "text/html; charset=utf-8")
            .setHeader("Cache-Control", "public, s-maxage=300, stale-while-revalidate=86400")
            .status(200)
            .send(renderPage({
                title,
                description,
                url,
                image,
                type: "article",
                content,
                structuredData: {
                    "@context": "https://schema.org",
                    "@type": "CreativeWork",
                    name: project.title,
                    description,
                    url,
                    image,
                    author: { "@type": "Person", name: AUTHOR, url: SITE },
                    keywords: project.technology.join(", "),
                },
            }));
    }

    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseKey) {
        console.error("Missing Supabase environment variables");
        return res.status(500).send("Server configuration error");
    }

    const supabase = createClient(supabaseUrl, supabaseKey);
    const { data: article, error } = await supabase
        .from("knowledge_hub")
        .select("id,slug,title,tagline,image_url,category,author,content,created_at,modified_at,status")
        .eq("slug", String(slug))
        .eq("status", "Published")
        .maybeSingle();

    if (error) {
        console.error("Knowledge Hub lookup failed:", error);
        return res.status(500).send("Unable to retrieve article");
    }

    if (!article) {
        res.setHeader("X-Robots-Tag", "noindex");
        return res.status(404).send("Article not found");
    }

    const title = `${article.title} | ${AUTHOR}`;
    const description = article.tagline ||
        `Read ${article.title} by ${AUTHOR}.`;
    const url = `${SITE}/knowledge/${article.slug}`;
    const image = article.image_url || DEFAULT_IMAGE;
    const categoryNames: Record<string, string> = {
        DATA_PRIVACY: "Data Privacy",
        MACHINE_LEARNING: "Machine Learning",
        AI_ENGINEERING: "AI Engineering",
    };
    const category = categoryNames[article.category] || "Article";
    const publishedDate = article.created_at
        ? new Date(article.created_at).toISOString()
        : undefined;
    const modifiedDate = article.modified_at
        ? new Date(article.modified_at).toISOString()
        : publishedDate;

    const content = `
        <article>
            <nav aria-label="Breadcrumb"><a href="${SITE}/knowledge-hub">Knowledge Hub</a></nav>
            <h1>${escapeHtml(article.title)}</h1>
            ${article.tagline ? `<p>${escapeHtml(article.tagline)}</p>` : ""}
            <p>By ${escapeHtml(article.author || AUTHOR)} · ${escapeHtml(category)}</p>
            ${publishedDate ? `<time datetime="${escapeHtml(publishedDate)}">${escapeHtml(publishedDate.slice(0, 10))}</time>` : ""}
            ${renderParagraphs(toPlainText(article.content || ""))}
        </article>`;

    return res
        .setHeader("Content-Type", "text/html; charset=utf-8")
        .setHeader("Cache-Control", "public, s-maxage=300, stale-while-revalidate=86400")
        .status(200)
        .send(renderPage({
            title,
            description,
            url,
            image,
            type: "article",
            content,
            structuredData: {
                "@context": "https://schema.org",
                "@type": "Article",
                headline: article.title,
                description,
                image: [image],
                url,
                inLanguage: "en",
                author: { "@type": "Person", name: article.author || AUTHOR, url: SITE },
                publisher: { "@type": "Person", name: AUTHOR, url: SITE },
                mainEntityOfPage: { "@type": "WebPage", "@id": url },
                articleSection: category,
                datePublished: publishedDate,
                dateModified: modifiedDate,
            },
        }));
}
