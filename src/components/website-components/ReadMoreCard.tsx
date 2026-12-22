import { Link } from "react-router-dom"
import { Knowledge_content_Preview } from "../../types/types"

interface ReadMoreCardProps {
    data: Knowledge_content_Preview
}



export default function ReadMoreCard({ data }: ReadMoreCardProps) {
    return (
        <Link
            className="w-full h-full "
            to={`/knowledge/${data.slug}`}
        >
            <div className="w-full h-fit md:h-full  flex flex-col items-center gap-2  " >

                <div className="w-full h-40 bg-gray-800 " >
                    <img
                        src={data.image_url}
                        alt={`${data.title}-image`}
                        className="w-full h-full object-center object-contain "
                    />
                </div>

                <h4 className="text-sm text-white mt-3 " > {data.title} </h4>
                <h5 className="text-xs text-white opacity-80 " > {data.tagline} </h5>

            </div>
        </Link>
    )
}