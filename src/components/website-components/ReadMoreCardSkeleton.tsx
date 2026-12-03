
export default function ReadMoreCardSkeleton() {
    return (
        <div className="w-full h-fit flex flex-col items-center gap-2 animate-pulse">

            {/* Image skeleton */}
            <div className="w-full h-50 bg-gray-700 rounded-sm" />

            {/* Title skeleton */}
            <div className="w-full flex flex-col items-start gap-2 mt-3">
                <div className="w-full h-4 bg-gray-700 rounded-sm" />
                <div className="w-3/4 h-4 bg-gray-700 rounded-sm" />
            </div>

            {/* Tagline skeleton */}
            <div className="w-full flex flex-col items-start gap-2">
                <div className="w-full h-3 bg-gray-800 rounded-sm" />
                <div className="w-2/3 h-3 bg-gray-800 rounded-sm" />
            </div>

        </div>
    )
}
