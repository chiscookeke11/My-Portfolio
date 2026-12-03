
export default function ArticlePageSkeleton() {
    return (
        <div className="w-full px-[2%] flex flex-col items-center py-16 md:py-20 font-open-sans animate-pulse">

            <section className="w-full max-w-5xl flex flex-col items-center gap-3">

                {/* Article title */}
                <div className="w-[85%] max-w-3xl h-8 md:h-12 bg-gray-700 rounded-sm mt-5" />

                {/* Tagline */}
                <div className="w-[65%] max-w-3xl h-4 md:h-5 bg-gray-800 rounded-sm mt-2 mb-5" />

                {/* Author */}
                <div className="w-32 h-4 bg-gray-700 rounded-sm" />

                {/* Date */}
                <div className="w-28 h-3 bg-gray-800 rounded-sm mb-10" />

                {/* Featured image */}
                <div className="w-[97%] md:w-[70%] h-70 md:h-112.5 bg-gray-700 rounded-sm" />

                {/* Article body and social icons */}
                <div className="w-full mt-10 flex flex-col md:flex-row items-center md:items-start gap-13">

                    {/* Social icons skeleton */}
                    <div className="w-fit grid grid-cols-4 md:flex md:flex-col items-center gap-6 md:gap-3 px-1.5">

                        {Array.from({ length: 6 }).map((_, index) => (
                            <div
                                key={index}
                                className="w-10 h-10 bg-gray-700 rounded-sm"
                            />
                        ))}

                    </div>

                    {/* Article content skeleton */}
                    <div className="flex-1 w-full flex flex-col gap-5">

                        <div className="w-full h-4 bg-gray-700 rounded-sm" />
                        <div className="w-full h-4 bg-gray-700 rounded-sm" />
                        <div className="w-[95%] h-4 bg-gray-700 rounded-sm" />
                        <div className="w-full h-4 bg-gray-700 rounded-sm" />
                        <div className="w-[85%] h-4 bg-gray-700 rounded-sm" />

                        <div className="w-full h-40 bg-gray-800 rounded-sm my-3" />

                        <div className="w-full h-4 bg-gray-700 rounded-sm" />
                        <div className="w-[90%] h-4 bg-gray-700 rounded-sm" />
                        <div className="w-full h-4 bg-gray-700 rounded-sm" />
                        <div className="w-[75%] h-4 bg-gray-700 rounded-sm" />

                        <div className="w-full h-4 bg-gray-700 rounded-sm mt-3" />
                        <div className="w-[95%] h-4 bg-gray-700 rounded-sm" />
                        <div className="w-full h-4 bg-gray-700 rounded-sm" />

                    </div>

                </div>

                {/* Read More skeletons */}
                <div className="w-full mt-10 grid grid-cols-2 md:grid-cols-4 place-items-center gap-3 md:gap-5">

                    {Array.from({ length: 4 }).map((_, index) => (
                        <div key={index} className="w-full flex flex-col gap-3">

                            <div className="w-full h-50 bg-gray-700 rounded-sm" />

                            <div className="w-full h-4 bg-gray-700 rounded-sm" />

                            <div className="w-3/4 h-3 bg-gray-800 rounded-sm" />

                        </div>
                    ))}

                </div>

            </section>

        </div>
    )
}
