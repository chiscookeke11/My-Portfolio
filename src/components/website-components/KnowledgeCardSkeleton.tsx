
export default function KnowledgeCardSkeleton() {
    return (
        <div className="w-full h-full flex flex-col items-start gap-3 animate-pulse">

            {/* Image skeleton */}
            <div className="w-full h-72 md:h-100 bg-gray-200 relative">

                {/* Category skeleton */}
                <div className="absolute top-3 left-3 w-32 h-9 bg-gray-300" />

            </div>

            {/* Title skeleton */}
            <div className="w-full flex flex-col gap-2 py-1.5">
                <div className="w-full h-6 md:h-8 bg-gray-200 rounded-sm" />
                <div className="w-3/4 h-6 md:h-8 bg-gray-200 rounded-sm" />
            </div>

        </div>
    );
}
