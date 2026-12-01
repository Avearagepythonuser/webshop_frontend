import { NavLink } from "react-router";
import { FaShoppingCart } from "react-icons/fa";
import { CartContext } from "../context/CartContext";
import { useContext } from "react";

export function Header() {
    const { cartCount } = useContext(CartContext)
    const navLinkClass = ({ isActive }) => `${isActive ? "text-fuchsia-700" : ""} flex items-center hover:text-fuchsia-500`
    return (
        <header className="flex bg-white p-4 items-center justify-between">
            <span className="text-fuchsia-700 font-bold text-2xl">Webshop</span>
            <div className="flex gap-4 mr-2">
                <NavLink className={navLinkClass} to="/" >Kezdőlap</NavLink>
                <NavLink className={navLinkClass} to="/products">Termékek</NavLink>
                <NavLink className={({ isActive }) => navLinkClass({ isActive }) + " relative"} to="/cart">
                    <FaShoppingCart size={20} />
                    {cartCount > 0 &&
                        <div className="absolute left-3 bottom-3 min-w-5 h-5 bg-pink-500 px-1 rounded-2xl text-center text-white text-sm">{cartCount}</div>
                    }
                </NavLink>
            </div>
        </header>
    )
}