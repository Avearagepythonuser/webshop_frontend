import { useContext } from "react"
import { CartContext } from "../context/CartContext"
import { addToCart } from "../utils"
import { useState } from "react"
import { MyMessage } from "./MyMessge"

export function ProductCard({product}) {
    const {refreshCart} = useContext(CartContext)
    const [message, setMessage] = useState("")
    const [msgType, setMsgType] = useState("")

    const handleAddToCart = async ()=> {
        try {
            const data = await addToCart(product.id, 1)
            refreshCart()
            setMsgType("succes")
            setMessage("Sikres hozzáadás")
        } catch (error) {
            setMsgType("error")
            setMessage("Sikertelen hozzáadás")
        }
    }

    return (
        <div className="flex flex-col h-125 w-75 bg-white items-center rounded-md">
            <img className="object-cover rounded-t-md h-full" src={product.thumbnail || "/ImagePlaceholder.png"} onError={(e) => e.target.src = "/ImagePlaceholder.png"} alt="" />
            <div className="flex flex-col p-4 gap-2">
                <div className="flex justify-between">
                    <span className="font-bold text-xl">{product.title}</span>
                    <span className="text-fuchsia-700">{product.brand}</span>
                </div>
                <p>{product.description}</p>
                <div className="flex justify-between">
                    <p>Price: <span className="font-bold">{product.price}$</span></p>
                    <p className="text-fuchsia-700">Rating: <span>{product.rating}</span></p>
                </div>
                <div className="flex justify-end">
                    <button className="p-3 bg-blue-600 rounded-sm text-white" onClick={handleAddToCart}>Kosárba</button>
                </div>
            </div>
            {message && <MyMessage message={message} setMessage={setMessage} type={msgType}/>}
        </div>
    )
}