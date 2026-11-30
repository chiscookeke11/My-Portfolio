import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { supabase } from "../../utils/supabase"
import { Knowledge_content } from "../../types/types"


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

    return (
        <div>
            article page
        </div>
    )
}
