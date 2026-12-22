import { useEffect, useState } from "react"
import { data, Link, useParams } from "react-router-dom"
import { supabase } from "../../utils/supabase"
import { Knowledge_content, Knowledge_content_Preview } from "../../types/types"
import { BsGithub, BsInstagram, BsThreads, BsTiktok, BsTwitterX, BsYoutube } from "react-icons/bs"
import { FaFacebook } from "react-icons/fa"
import { LiaLinkedinIn } from "react-icons/lia"
import { BiSlideshow } from "react-icons/bi"
import ReadMoreCard from "../../components/website-components/ReadMoreCard"
import { Helmet } from "react-helmet-async"
import ReadMoreCardSkeleton from "../../components/website-components/ReadMoreCardSkeleton"
import ArticlePageSkeleton from "../../components/website-components/ArticlePageSkeleton"


export default function ArticlePage() {
    const [article, setArticle] = useState<null | Knowledge_content>(null)
    const [moreContents, setMoreContents] = useState<Knowledge_content_Preview[] | null>(null)
    const [isLoading, setIsLoading] = useState(true)

    const { slug } = useParams()


    const fetchArticle = async () => {

        if (!slug) {
            setIsLoading(false)
            return
        }

        setIsLoading(true)
        setArticle(null)

        try {
            const { data, error } = await supabase
                .from("knowledge_hub")
                .select("*")
                .eq("slug", slug)
                .eq("status", "Published")
                .maybeSingle()

            if (error) {
                console.error("Failed to fetch article:", error)
                return
            }

            setArticle(data)

        } catch (error) {
            console.error("Unexpected error fetching article:", error)

        } finally {
            setIsLoading(false)
        }
    }


    useEffect(() => {
        fetchArticle()
    }, [slug])



    const filterCategory = (category: string) => {

        switch (category) {
            case "DATA_PRIVACY":
                return "Data Privacy"

            case "MACHINE_LEARNING":
                return "Machine Learning"

            case "AI_ENGINEERING":
                return "AI Engineering"
        }

        return "Article"

    }



    // fetch more content
    useEffect(() => {

        if (!slug) return

        setMoreContents(null)

        const fetchMore = async () => {
            const { data: contents, error: contents_error } = await supabase
                .from("knowledge_hub")
                .select("title, tagline, image_url, category, id, slug")
                .eq("status", "Published")
                .neq("slug", slug)

            if (contents_error) {
                console.error("Error fetching contents:", contents_error)
                setMoreContents([])
                return
            }

            setMoreContents(contents)
        }

        fetchMore()

    }, [slug])


    // Show skeleton while article is loading
    if (isLoading) {
        return <ArticlePageSkeleton />
    }


    if (!article) return (
        <>
            <Helmet>
                <title>Article not found | Chinedu Emmanuel Okeke</title>

                <meta
                    name="robots"
                    content="noindex, nofollow"
                />
            </Helmet>

            <div className="w-full min-h-[60vh] flex items-center justify-center">
                <h1 className="text-2xl font-semibold">
                    Article not found
                </h1>
            </div>

        </>
    )


    const pageTitle = `${article.title} | Chinedu Okeke`;

    const pageDescription =
        article.tagline ||
        `Read ${article.title} by Chinedu Emmanuel Okeke. Explore insights, practical knowledge, and perspectives on ${filterCategory(article.category)}.`;

    const pageUrl = `https://www.okekechinedu.xyz/knowledge/${article.slug}`;

    const previewImage = article.image_url;

    const publishedDate = article.created_at
        ? new Date(article.created_at).toISOString()
        : undefined;

    const modifiedDate = article.modified_at
        ? new Date(article.modified_at).toISOString()
        : publishedDate;

    const category = filterCategory(article.category);


    return (

        <>


            <Helmet>
                {/* Basic SEO */}
                <title>{pageTitle}</title>

                <meta name="description" content={pageDescription} />
                <meta name="author" content="Chinedu Emmanuel Okeke" />
                <meta name="robots" content="index, follow, max-image-preview:large" />
                <link rel="canonical" href={pageUrl} />

                <meta
                    name="keywords"
                    content={`${article.title}, ${category}, Chinedu Emmanuel Okeke, Software Engineering, AI Engineering, Machine Learning, Data Privacy`}
                />

                {/* Open Graph - Facebook, LinkedIn, WhatsApp */}
                <meta property="og:type" content="article" />
                <meta property="og:site_name" content="Chinedu Emmanuel Okeke" />
                <meta property="og:title" content={pageTitle} />
                <meta property="og:description" content={pageDescription} />
                <meta property="og:url" content={pageUrl} />
                <meta property="og:image" content={previewImage} />
                <meta property="og:image:alt" content={article.title} />
                <meta property="og:image:type" content="image/jpeg" />
                han
                {/* Article metadata */}
                <meta property="article:author" content="Chinedu Emmanuel Okeke" />
                <meta property="article:section" content={category} />

                {publishedDate && (
                    <meta
                        property="article:published_time"
                        content={publishedDate}
                    />
                )}

                {modifiedDate && (
                    <meta
                        property="article:modified_time"
                        content={modifiedDate}
                    />
                )}

                {/* Twitter / X */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:site" content="@Chisco_js" />
                <meta name="twitter:creator" content="@Chisco_js" />
                <meta name="twitter:title" content={pageTitle} />
                <meta name="twitter:description" content={pageDescription} />
                <meta name="twitter:image" content={previewImage} />
                <meta name="twitter:image:alt" content={article.title} />

            </Helmet>




            <div className="w-full px-[2%] flex flex-col items-center py-16 md:py-20 font-open-sans  " >


                <section className="w-full max-w-5xl  flex flex-col items-center gap-3 ">


                    <h1 className=" max-w-3xl font-semibold text-2xl md:text-4xl tracking-wide text-center mt-5 " > {article?.title} </h1>

                    <h4 className="max-w-3xl text-sm md:text-base text-white opacity-80 text-center mb-5 " > {article.tagline} </h4>

                    <h4 className=" font-normal text-sm0 md:text-base  text-white  " >By  {article.author} </h4>
                    <h4 className="text-xs md:text-sm text-white opacity-80 mb-10 " >
                        {article.created_at
                            ? new Date(article.created_at).toLocaleDateString("en-US", {
                                year: "numeric",
                                month: "long",
                                day: "numeric"
                            })
                            : "Date unavailable"}
                    </h4>



                    <div className=" w-[97%] md:w-[70%] bg-gray-300 h-70 md:h-112.5 relative " >
                        <img
                            src={article?.image_url}
                            alt={`${article?.title}-image`}
                            className="h-full w-full object-center object-cover "
                        />
                    </div>



                    <div className="w-full b mt-10 flex flex-col md:flex-row items-center md:items-start gap-13 " >
                        <div className="w-fit
                    grid grid-cols-4
                    md:flex flex-col items-center
                    gap-6 md:gap-3 px-1.5 md:sticky top-3 left-0 " >

                            {article?.X_link && (
                                <Link
                                    target="_blank"
                                    to={article?.X_link}
                                    className="w-fit ml-auto px-3 py-2 bg-white text-black
                            text-sm font-semibold tracking-wide rounded-sm cursor-pointer "
                                >
                                    <BsTwitterX size={15} />
                                </Link>
                            )}

                            {article?.facebook_link && (
                                <Link
                                    target="_blank"
                                    to={article?.facebook_link}
                                    className="w-fit ml-auto px-3 py-2 bg-white text-black
                            text-sm font-semibold tracking-wide rounded-sm cursor-pointer "
                                >
                                    <FaFacebook size={15} />
                                </Link>
                            )}


                            {article?.instagram_link && (
                                <Link
                                    target="_blank"
                                    to={article?.instagram_link}
                                    className="w-fit ml-auto px-3 py-2 bg-white text-black
                            text-sm font-semibold tracking-wide rounded-sm cursor-pointer "
                                >
                                    <BsInstagram size={15} />
                                </Link>
                            )}


                            {article?.thread_link && (
                                <Link
                                    target="_blank"
                                    to={article?.thread_link}
                                    className="w-fit ml-auto px-3 py-2 bg-white text-black
                            text-sm font-semibold tracking-wide rounded-sm cursor-pointer "
                                >
                                    <BsThreads size={15} />
                                </Link>
                            )}

                            {article?.linkedin_link && (
                                <Link
                                    target="_blank"
                                    to={article?.linkedin_link}
                                    className="w-fit ml-auto px-3 py-2 bg-white text-black
                            text-sm font-semibold tracking-wide rounded-sm cursor-pointer "
                                >
                                    <LiaLinkedinIn size={15} />
                                </Link>
                            )}


                            {article?.youtube_link && (
                                <Link
                                    target="_blank"
                                    to={article?.youtube_link}
                                    className="w-fit ml-auto px-3 py-2 bg-white text-black
                            text-sm font-semibold tracking-wide rounded-sm cursor-pointer "
                                >
                                    <BsYoutube size={15} />
                                </Link>
                            )}


                            {article?.tiktok_link && (
                                <Link
                                    target="_blank"
                                    to={article?.youtube_link}
                                    className="w-fit ml-auto px-3 py-2 bg-white text-black
                            text-sm font-semibold tracking-wide rounded-sm cursor-pointer "
                                >
                                    <BsTiktok size={15} />
                                </Link>
                            )}


                            {article?.slide_link && (
                                <Link
                                    target="_blank"
                                    to={article?.youtube_link}
                                    className="w-fit ml-auto px-3 py-2 bg-white text-black
                            text-sm font-semibold tracking-wide rounded-sm cursor-pointer "
                                >
                                    <BiSlideshow size={15} />
                                </Link>
                            )}


                            {article?.github_link && (
                                <Link
                                    target="_blank"
                                    to={article?.github_link}
                                    className="w-fit ml-auto px-3 py-2 bg-white text-black
                            text-sm font-semibold tracking-wide rounded-sm cursor-pointer "
                                >
                                    <BsGithub size={15} />
                                </Link>
                            )}


                        </div>


                        <div
                            className="flex-1   text-[15px] leading-[170%] text-white  article-content "
                            dangerouslySetInnerHTML={{ __html: article.content }} />

                    </div>




                    <div className="w-full max-w-5xl   mt-20 grid grid-cols-2 md:grid-cols-4
                 place-items-center justify-items-center gap-3 md:gap-5 "  >
                        {moreContents === null ? (

                            // Loading skeletons
                            Array.from({ length: 4 }).map((_, index) => (
                                <ReadMoreCardSkeleton key={index} />
                            ))

                        ) : (

                            moreContents.slice(0, 4).map((data) => (
                                <ReadMoreCard
                                    key={data.slug}
                                    data={data}
                                />
                            ))

                        )}

                    </div>

                </section>


            </div>
        </>
    )
}
