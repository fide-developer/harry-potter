import type { FC } from "react";

const ImageErrorPlaceHolder: FC<{className?: string}> = ({className}) => {
    return (
        <div className={className}>
            Image Not Found
        </div>
    )
}

export default ImageErrorPlaceHolder