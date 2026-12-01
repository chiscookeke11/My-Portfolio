import { useEffect, useState } from "react"
import { data, Link, useParams } from "react-router-dom"
import { supabase } from "../../utils/supabase"
import { Knowledge_content } from "../../types/types"
import { BsInstagram, BsThreads, BsTiktok, BsTwitterX, BsYoutube } from "react-icons/bs"
import { FaFacebook } from "react-icons/fa"
import { LiaLinkedinIn } from "react-icons/lia"
import { BiSlideshow } from "react-icons/bi"
import ReadMoreCard from "../../components/website-components/ReadMoreCard"


export default function ArticlePage() {
    const [article, setArticle] = useState<null | Knowledge_content>(null)

    const { id } = useParams()

    const fetchArticle = async () => {
        if (!id) return;

        const { data, error } = await supabase
            .from('knowledge_hub')
            .select("*")
            .eq("id", id)
            .maybeSingle()

        if (error) {
            console.error("Failed to fetch article:", error)
            return;
        }

        setArticle(data)
    }



    useEffect(() => {
        fetchArticle()
    }, [id])


    if (!article) return


    return (
        <div className="w-full px-[2%] flex flex-col items-center py-16 md:py-20  " >


            <section className="w-full max-w-5xl  flex flex-col items-center gap-5 ">
                <h4> {article?.category} </h4>

                <h1> {article?.title} </h1>

                <h4>By Okeke Chinedu E.</h4>
                <h4>Date</h4>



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


                    </div>


                    <div
                        className="flex-1  text-[15px] leading-[170%] text-white opacity-80 article-content "
                        dangerouslySetInnerHTML={{ __html: article.content }} />

                </div>




                <div className="w-full max-w-5xl  bg-amber-400 mt-10 grid grid-cols-4
                 place-items-center justify-items-center gap-5 "  >

                    <ReadMoreCard />
                    <ReadMoreCard />
                    <ReadMoreCard />
                    <ReadMoreCard />

                </div>

            </section>


        </div>
    )
}
