import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";

const SITE = "https://www.okekechinedu.xyz";
const NAME = "Chinedu Emmanuel Okeke";
const DEFAULT_IMAGE = `${SITE}/og-default.jpg`;

type SEOProps = {
    title?: string;
    description?: string;
    image?: string;
    path?: string;
    type?: "website" | "article";
};

const SEO = ({
    title = `${NAME} | Software Engineer & AI/ML Engineer`,
    description = "Software Engineer and AI/ML Engineer building scalable software, intelligent AI applications, backend systems, and developer-friendly tools.",
    image = DEFAULT_IMAGE,
    path,
    type = "website",
}: SEOProps) => {
    const location = useLocation();
    const canonicalPath = path ?? location.pathname;
    const url = `${SITE}${canonicalPath.startsWith("/") ? canonicalPath : `/${canonicalPath}`}`;

    return (
        <Helmet>
            <title>{title}</title>
            <meta name="description" content={description} />
            <meta name="author" content={NAME} />
            <meta name="robots" content="index, follow, max-image-preview:large" />
            <link rel="canonical" href={url} />

            <meta property="og:type" content={type} />
            <meta property="og:site_name" content={NAME} />
            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            <meta property="og:url" content={url} />
            <meta property="og:image" content={image} />

            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={title} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={image} />
        </Helmet>
    );
};

export default SEO;
