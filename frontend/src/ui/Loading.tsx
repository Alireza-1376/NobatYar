import { ImSpinner3 } from "react-icons/im";

function Loading({ size }: { size: string }) {
    return (
        <span><ImSpinner3 size={size} className="animate-spin"/></span>
    )
}

export default Loading;