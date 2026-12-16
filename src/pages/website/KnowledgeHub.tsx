import { useEffect, useMemo, useState } from "react";
import KnowledgeCard from "../../components/website-components/KnowledgeCard";
import { supabase } from "../../utils/supabase";
import { Knowledge_content_Preview } from "../../types/types";
import KnowledgeCardSkeleton from "../../components/website-components/KnowledgeCardSkeleton";
import { categoryOptions } from "../../data/form_data";
import { Helmet } from "react-helmet-async";




export default function KnowledgeHub() {

    const [content, setContent] = useState<null | Knowledge_content_Preview[]>(null)
    const [selectedCategory, setSelectedCategory] = useState("All");



    const getKnowledgeContent = async () => {
        const { data, error } = await supabase
            .from("knowledge_hub")
            .select("image_url, title, id, category, tagline")
            .eq("status", "Published");

        if (error) {
            console.error("Failed to fetch data:", error);
            setContent([]);
            return;
        }

        setContent(data);
    };

    useEffect(() => {

        getKnowledgeContent()

    }, [])



    // Filter articles based on selected category
    const filteredContent = useMemo(() => {

        if (!content) return [];

        if (selectedCategory === "All") {
            return content;
        }

        return content.filter(
            (article) => article.category === selectedCategory
        );

    }, [content, selectedCategory]);



    return (


        <>

            <Helmet>
                <title>Knowledge Hub | Chinedu Okeke</title>

                <meta
                    name="description"
                    content="Explore insights, articles, and practical knowledge on AI Engineering, Machine Learning, Data Protection, Software Engineering, and emerging technologies."
                />

                <meta name="author" content="Chinedu Emmanuel Okeke" />
                <meta name="robots" content="index, follow, max-image-preview:large" />

                <link
                    rel="canonical"
                    href="https://www.okekechinedu.xyz/knowledge-hub"
                />

                {/* Open Graph */}
                <meta property="og:type" content="website" />
                <meta property="og:site_name" content="Chinedu Emmanuel Okeke" />
                <meta property="og:title" content="Knowledge Hub | Chinedu Okeke" />
                <meta
                    property="og:description"
                    content="Explore insights, articles, and practical knowledge on AI Engineering, Machine Learning, Data Protection, Software Engineering, and emerging technologies."
                />
                <meta
                    property="og:url"
                    content="https://www.okekechinedu.xyz/knowledge-hub"
                />

                {/* Twitter */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:site" content="@Chisco_js" />
                <meta name="twitter:creator" content="@Chisco_js" />
                <meta name="twitter:title" content="Knowledge Hub | Chinedu Okeke" />
                <meta
                    name="twitter:description"
                    content="Explore insights, articles, and practical knowledge on AI Engineering, Machine Learning, Data Protection, Software Engineering, and emerging technologies."
                />
            </Helmet>



            <div className="w-full px-[4%] flex flex-col items-start gap-20 md:gap-28  py-2 md:py-20  " >

                <div className="w-full max-w-375 mx-auto flex flex-col md:flex-row items-start
              md:items-center justify-between gap-5 " >
                    <h2 className=" text-4xl  md:text-7xl  " >Knowledge Hub</h2>

                    <select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="bg-white text-black w-fit ml-auto px-1 md:px-4 py-2 cursor-pointer outline-none"
                    >

                        <option value="All">All Categories</option>

                        {categoryOptions.map((option) => (
                            <option
                                key={option.value}
                                value={option.value}
                            >
                                {option.label}
                            </option>
                        ))}

                    </select>
                </div>



                <div className="w-full px-4 md:px-0  max-w-375 mx-auto grid grid-cols-1 md:grid-cols-3
             gap-7 gap-y-10 place-items-center justify-center  " >
                    {content === null ? (

                        // Loading skeletons
                        Array.from({ length: 6 }).map((_, index) => (
                            <KnowledgeCardSkeleton key={index} />
                        ))

                    ) : filteredContent.length > 0 ? (

                        // Display filtered articles
                        filteredContent.map((c) => (
                            <KnowledgeCard
                                data={c}
                                key={c.id}
                            />
                        ))

                    ) : (

                        <p className="col-span-full text-center text-gray-500">
                            No articles available in this category.
                        </p>

                    )}
                </div>







            </div>

        </>
    )
}