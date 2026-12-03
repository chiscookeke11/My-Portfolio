import { useEffect, useMemo, useState } from "react";
import KnowledgeCard from "../../components/website-components/KnowledgeCard";
import { supabase } from "../../utils/supabase";
import { Knowledge_content_Preview } from "../../types/types";
import KnowledgeCardSkeleton from "../../components/website-components/KnowledgeCardSkeleton";
import { categoryOptions } from "../../data/form_data";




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
    )
}