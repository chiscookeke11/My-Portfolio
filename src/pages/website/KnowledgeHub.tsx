import { useEffect, useState } from "react";
import KnowledgeCard from "../../components/website-components/KnowledgeCard";
import { supabase } from "../../utils/supabase";
import { Knowledge_content_Preview } from "../../types/types";




export default function KnowledgeHub() {

    const [content, setContent] = useState<null | Knowledge_content_Preview[]>(null)



    const getKnowledgeContent = async () => {
        const { data, error } = await supabase
            .from("knowledge_hub")
            .select("image_url, title, id, category")
            .eq("status", "Published");

        if (error) {
            console.error("Failed to fetch data:", error);
            return;
        }

        setContent(data);
    };

    useEffect(() => {

        getKnowledgeContent()

    }, [])


    return (
        <div className="w-full px-[4%] flex flex-col items-start gap-20 md:gap-28  py-2 md:py-20  " >

            <div className="w-full max-w-375 mx-auto flex flex-col md:flex-row items-start
              md:items-center justify-between gap-5 " >
                <h2 className=" text-4xl  md:text-7xl  " >Knowledge Hub</h2>

                <button className="bg-white text-black w-fit ml-auto " >Machine Learning</button>
            </div>



            <div className="w-full px-4 md:px-0  max-w-375 mx-auto grid grid-cols-1 md:grid-cols-3
             gap-6 place-items-center justify-center  " >
                {content && content.map((c) => (
                    <KnowledgeCard
                        data={c}
                        key={c.id}

                    />
                ))}
            </div>







        </div>
    )
}