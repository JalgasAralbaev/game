import { NavLink } from "react-router-dom";

const Header = () => {
    return (
        <header className="flex justify-center py-8 space-x-10 uppercase text-white">
            <NavLink to='/'>Статистика</NavLink>
            <NavLink to='/tournaments'>Турниры</NavLink>
            <NavLink to='/mission'>Миссия</NavLink>
        </header>
    )
}

export { Header }