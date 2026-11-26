import { NavLink } from "react-router";
import { FaShoppingCart } from "react-icons/fa";

export function Header() {
    const navLinkClass =({isActive})=> `${isActive ? "text-fuchsia-700" : ""} flex items-center`
    return (
        <header className="flex bg-white p-4 items-center justify-between">
            <span className="text-fuchsia-700 font-bold text-2xl">Webshop</span>
            <div className="flex gap-4">
                <NavLink className={navLinkClass} to="/" >Kezdőlap</NavLink>
                <NavLink className={navLinkClass} to="/products">Termékek</NavLink>
                <NavLink className={navLinkClass} to="/cart"><FaShoppingCart/></NavLink>
            </div>
        </header>
    )
}