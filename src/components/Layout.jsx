import {Outlet} from 'react-router-dom'
import {Header} from "../pages/Header.jsx";

const Layout = () => {
    return (
        <>
            <Header/>
            <main>
                <Outlet/>
            </main>
            <footer>

            </footer>
        </>
    )
}

export {Layout}