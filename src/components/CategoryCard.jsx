import { Link } from "react-router";

export function CategoryCard({categorie}) {
    return (
        <Link to={`/products/${categorie.id}`}>
            <div className={`flex flex-col gap-2 rounded-2xl p-4 h-60 text-fuchsia-700`} 
            
            >
                <img src={`${categorie.thumbnail}`} alt="" className="absolute object-cover" onError={(e) => e.target.src = "ImagePlaceholder.png"}/>
                <div className="flex-1"/>
                <span>{categorie.name}</span>
                <div className="w-full flex justify-end"><button>Termékek megtekintése</button></div>
            </div>
        </Link>
    )
}