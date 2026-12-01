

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
}



export interface Knowledge_content {
    id: string
    title: string
    image_url: string
    category: string
    X_link?: string
    facebook_link?: string
    instagram_link?: string
    linkedin_link?: string
    thread_link: string
    youtube_link: string
    slide_link: string
    tiktok_link: string
    content: string
}

export type DashboardContextvalue = {
    
}