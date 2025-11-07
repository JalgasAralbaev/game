import {Outlet} from 'react-router-dom'
import {Header} from "./Header.jsx";

const Layout = () => {
    return (
        <>
            <Header/>
            <main className="py-4">
                <Outlet/>
            </main>
            <footer>

            </footer>
        </>
    )
}

export {Layout}