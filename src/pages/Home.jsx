import { useEffect } from "react"
import { useState } from "react"
import { getCategories } from "../utils"
import { CategoryCard } from "../components/CategoryCard";

export function Home() {
    const [categories, setCategories] = useState(null)

    useEffect(()=> {
        getCategories().then(setCategories)
    }, [])
    

    return (
        <div>
            <div className="w-3/4 mx-auto grid grid-cols-3 gap-1">
                {categories && categories.map((categ)=> 
                    <CategoryCard key={categ.id} categorie={categ}/>
                )}
            </div>
        </div>
    )
}