import type { FC, PropsWithChildren } from "react";
import style from './card.module.scss'

const Card: FC<PropsWithChildren<{className?: string}>> = ({children, className}) => {

    return (
        <section className={`${style.container} ${className}`}>
            {children}
        </section>
    )
}

export default Card