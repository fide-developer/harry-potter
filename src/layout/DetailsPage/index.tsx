import type { FC } from "react";
import { Link, Outlet } from "react-router";
import style from './details-page.module.scss'

const DetailsPageLayout:FC = () => {

    return (
        <main>
            <header className={style.headerContainer}>
                <Link className={style.backNavigation} to='..'>Back</Link>
            </header>
            <div className={style.contentContainer}>
                <Outlet />
            </div>
        </main>
    )
}

export default DetailsPageLayout