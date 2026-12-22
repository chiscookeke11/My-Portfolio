
import { next } from "@vercel/functions";

const SOCIAL_CRAWLERS =
    /WhatsApp|facebookexternalhit|Facebot|Twitterbot|LinkedInBot|Slackbot|TelegramBot|Discordbot|Pinterest|Google-InspectionTool/i;

const escapeHtml = (value: string) =>
    String(value ?? "").replace(/[&<>"']/g, (char) => {
        const entities: Record<string, string> = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;",
        };

        return entities[char];
    });

const getCategory = (category: string) => {
    switch (category) {
        case "DATA_PRIVACY":
            return "Data Privacy";

        case "MACHINE_LEARNING":
            return "Machine Learning";

        case "AI_ENGINEERING":
            return "AI Engineering";

        default:
            return "Article";
    }
};

export default async function proxy(request: Request) {
    const url = new URL(request.url);

    // Only process individual knowledge articles.
    const match = url.pathname.match(
        /^\/knowledge\/([a-z0-9]+(?:-[a-z0-9]+)*)\/?$/i
    );

    // Ignore other pages and normal visitors.
    if (!match) return next();

    const userAgent = request.headers.get("user-agent") ?? "";

    if (!SOCIAL_CRAWLERS.test(userAgent)) {
        return next();
    }

    const articleSlug = match[1];

    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseKey) {
        console.error("Missing Supabase environment variables");
        return next();
    }

    try {
        const endpoint = new URL(
            "/rest/v1/knowledge_hub",
            supabaseUrl
        );

        endpoint.searchParams.set(
            "select",
            "id,slug,title,tagline,image_url,category,author,created_at,modified_at"
        );

        endpoint.searchParams.set("slug", `eq.${articleSlug}`);
        endpoint.searchParams.set("status", "eq.Published");
        endpoint.searchParams.set("limit", "1");

        const response = await fetch(endpoint, {
            headers: {
                apikey: supabaseKey,
                Authorization: `Bearer ${supabaseKey}`,
            },
        });

        if (!response.ok) {
            console.error(
                "Supabase metadata request failed:",
                response.status
            );

            return next();
        }

        const articles = await response.json();
        const article = articles?.[0];

        if (!article) return next();

        const title = `${article.title} | Chinedu Okeke`;

        const description =
            article.tagline ||
            `Read ${article.title} by Chinedu Emmanuel Okeke. Explore insights on ${getCategory(article.category)}.`;

        const canonicalUrl =
            `https://www.okekechinedu.xyz/knowledge/${article.slug}`;

        const imageUrl = article.image_url ||
            "https://www.okekechinedu.xyz/default-og-image.jpg";

        const html = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />

    <title>${escapeHtml(title)}</title>

    <meta name="description" content="${escapeHtml(description)}" />
    <meta name="author" content="Chinedu Emmanuel Okeke" />
    <meta name="robots" content="index, follow, max-image-preview:large" />

    <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />

    <meta property="og:type" content="article" />
    <meta property="og:site_name" content="Chinedu Emmanuel Okeke" />
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />
    <meta property="og:image" content="${escapeHtml(imageUrl)}" />
    <meta property="og:image:alt" content="${escapeHtml(article.title)}" />

    <meta property="article:author" content="${escapeHtml(article.author || "Chinedu Emmanuel Okeke")}" />
    <meta property="article:section" content="${escapeHtml(getCategory(article.category))}" />

    ${article.created_at ? `<meta property="article:published_time" content="${escapeHtml(article.created_at)}" />` : ""}
    ${article.modified_at ? `<meta property="article:modified_time" content="${escapeHtml(article.modified_at)}" />` : ""}

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:site" content="@Chisco_js" />
    <meta name="twitter:creator" content="@Chisco_js" />
    <meta name="twitter:title" content="${escapeHtml(title)}" />
    <meta name="twitter:description" content="${escapeHtml(description)}" />
    <meta name="twitter:image" content="${escapeHtml(imageUrl)}" />
</head>

<body>
    <h1>${escapeHtml(article.title)}</h1>
    <p>${escapeHtml(description)}</p>
    <a href="${escapeHtml(canonicalUrl)}">Read the full article</a>
</body>
</html>`;

        return new Response(html, {
            status: 200,
            headers: {
                "Content-Type": "text/html; charset=utf-8",
                "Cache-Control": "public, s-maxage=300, stale-while-revalidate=86400",
                "Vary": "User-Agent",
                "X-Robots-Tag": "index, follow",
            },
        });

    } catch (error) {
        console.error("Social metadata generation failed:", error);
        return next();
    }
}
