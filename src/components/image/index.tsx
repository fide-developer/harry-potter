import { useState, type FC } from "react";
import ImageErrorPlaceHolder from "./error";
import style from './image.module.scss'

const Image: FC<React.DetailedHTMLProps<React.ImgHTMLAttributes<HTMLImageElement>, HTMLImageElement>> = (props) => {
    const [_isLoaded, setIsLoaded] = useState<boolean>(false)
    const [isError, setIsError] = useState<boolean>(false)

    const handleImageLoaded = () => {
        setIsLoaded(true)
    }

    const handleErrorImage = () => {
        console.log('test')
        setIsError(true)
    }

    // img tag isn't capturing event, so we need to refactor it later using new Image() to fetch the image manually
    if(isError) return <ImageErrorPlaceHolder className={`${style.imageError} ${props.className}`} />
    // need to get default size to display before continue later
    return <img {...props} onLoadedData={handleImageLoaded} onError={handleErrorImage} />
}

export default Image