import { Link } from "react-router-dom"
import { Knowledge_content, Knowledge_content_Preview } from "../../types/types"




interface KnowledgeCardProps {
    data: Knowledge_content_Preview
}


export default function KnowledgeCard({ data }: KnowledgeCardProps) {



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



    return (
        <Link
            className="w-full h-full "
            to={`/knowledge/${data.slug}`}
        >
            <div className="w-full  h-full flex flex-col items-start gap-1 cursor-pointer hover:scale-102
         transition-all duration-200 ease-in-out  " >

                <div className="w-full h-72 md:h-70 bg-gray-800  relative " >
                    <img src={data.image_url}
                        alt=""
                        className="w-full h-full absolute object-center object-contain "
                    />

                    <span className="absolute top-3 left-3 z-10  bg-white text-black px-3 py-2
                font-medium text-sm tracking-wide
                " >
                        {filterCategory(data.category)}
                    </span>
                </div>

                <h3 className=" w-full py-1.5 text-lg md:text-2xl font-semibold tracking-wide mt-4 " >
                    {data.title}
                </h3>

                <h3 className=" w-full py-1.5 text-sm md:text-base text-white opacity-80 " >
                    {data.tagline}
                </h3>

            </div>
        </Link>
    )
}