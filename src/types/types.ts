import { User } from "@supabase/supabase-js"


export interface Projects {
    title: string,
    sector: string[],
    id: string,
    image: string,
    briefDescription: string,
    role: string,
    Team: string
    caseStudy?: string,
    gallery: string[],
    scope: string,
    impact: string,
    technology: string[],
    url: string
    date: string
}




export interface Experience {
    title: string
    logo: string,
    duration: string,
    company_name: string,
}


export interface Knowledge_content_Preview {
    id: string
    title: string
    image_url: string
    category: string
    tagline: string
    slug: string
}



export interface Knowledge_content {
    id?: string
    slug: string
    title: string
    tagline: string
    image_url?: string
    X_link?: string
    facebook_link?: string
    instagram_link?: string
    linkedin_link?: string
    thread_link: string
    youtube_link: string
    slide_link: string
    tiktok_link: string
    github_link: string
    content: string
    category: "Machine Learning" | "Data Privacy" | "AI Engineering" | ""
    created_at?: Date
    author: string
    modified_at: Date
    status?: "Published" | "Draft" | "" | "Scheduled"
}

export type DashboardContextvalue = {
    user: User | null
}



export interface customSelectTypes {
    label: string;
    value: string
}
