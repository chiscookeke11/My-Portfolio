
interface SpinnerProps {
    color: string
}


export default function Spinner({ color }: SpinnerProps) {
    return (
        <div className=" animate-spin border-2 size-5 rounded-full shrink-0 "
            style={{
                borderColor: color,
                borderTopColor: "transparent",
            }}
        >
        </div>
    )
}