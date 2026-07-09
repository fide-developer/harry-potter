import { useState, type FC } from "react";
import ImageErrorPlaceHolder from "./error";
import style from './image.module.scss'

const Image: FC<React.DetailedHTMLProps<React.ImgHTMLAttributes<HTMLImageElement>, HTMLImageElement>> = (props) => {
    const [isLoaded, setIsLoaded] = useState<boolean>(false)
    const [isError, setIsError] = useState<boolean>(false)

    const handleImageLoaded = () => {
        setIsLoaded(true)
    }

    const handleErrorImage = () => {
        console.log('test')
        setIsError(true)
    }

    if(isError) return <ImageErrorPlaceHolder className={`${style.imageError} ${props.className}`} />
    // need to get default size to display before continue later
    return <img {...props} onLoadedData={handleImageLoaded} onError={handleErrorImage} />
}

export default Image