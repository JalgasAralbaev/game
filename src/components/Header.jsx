import {NavLink} from "react-router-dom";

const setActive = ({isActive}) => isActive ? 'px-4 relative after:content-[\'\'] after:absolute after:top-12 after:left-0 after:w-full after:h-[2px] after:bg-slate-100 cursor-pointer text-slate-100' : 'relative px-4 cursor-pointer'
const Header = () => {
    return (
        <header
            className="flex justify-end container mx-auto py-6 space-x-2 uppercase relative text-slate-400 border-b-2 border-gray-700">
            <NavLink to='/' className={setActive}>Статистика</NavLink>
            <NavLink to='/tournaments' className={setActive}>Турниры</NavLink>
            <NavLink to='/mission' className={setActive}>Миссия</NavLink>
        </header>
    )
}

export {Header}