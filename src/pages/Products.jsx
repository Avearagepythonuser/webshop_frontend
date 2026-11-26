import { useEffect } from "react";
import { useState } from "react";
import { useParams } from "react-router"
import { getProducts } from "../utils";

export function Products() {
    const [products, setProducts] = useState(null)
    const {categId} = useParams()
    
    useEffect(() => {
        if (categId) {
            getProducts(categId).then(setProducts)
        } else {
            getProducts().then(setProducts)
        }
    }, [])
    
    console.log(products);
    

    return (
        <div>
            {categId && products && products[0].category_name}
        </div>
    )
}