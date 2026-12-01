import { useEffect } from "react";
import { useState } from "react";
import { useParams } from "react-router"
import { getProducts, getSearchedProducts } from "../utils";
import { ProductCard } from "../components/ProductCard";
import { SearchForm } from "../components/SearchForm";

export function Products() {
    const [products, setProducts] = useState(null)
    const { categId } = useParams()
    const [searchedText, setSearchedText] = useState("")
    const [message, setMessage] = useState("")

    useEffect(() => {
        if (categId) {
            getProducts(categId).then(setProducts)
        } else {
            getProducts().then(setProducts)
        }
    }, [])

    const handleSearch = () => {
        setMessage("")
        if (searchedText.trim() == "") {
            getProducts().then(setProducts)
        }
        setProducts([])
        getSearchedProducts(searchedText).then(data=>{
            setProducts(data)
            if (data.length == 0) {
                setMessage("Nincs találat!")
            }
        })
    }

    const handleClear = () => {
        setSearchedText("")
        setMessage("")
        getProducts().then(setProducts)
    }


    return (
        <div className="p-4">
            {categId && products &&
                <h1 className="text-center mb-4">
                    <span className="uppercase font-bold text-xl">{products[0].category_name}</span>  kategória termékei
                </h1>
            }
            {!categId && products &&
                <div className="flex flex-col items-center mb-4">
                    <h1 className="text-center m-2">
                        Összes termék
                    </h1>
                    <SearchForm {...{searchedText, setSearchedText, handleSearch,handleClear}}/>
                </div>
            }
            <div className="flex flex-wrap gap-4 justify-center">
                {products &&
                    products.map(product =>
                        <ProductCard key={product.id} product={product} />
                    )
                }
            </div>
            <div className="text-red-600 text-center">{message}</div>
        </div>
    )
}