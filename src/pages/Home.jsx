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
        <div className="p-4">
            <div className="2xl:w-3/4 mx-auto grid xl:grid-cols-3 md:grid-cols-2 gap-4">
                {categories && categories.map((categ)=> 
                    <CategoryCard key={categ.id} categorie={categ}/>
                )}
            </div>
        </div>
    )
}