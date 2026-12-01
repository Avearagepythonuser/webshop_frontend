import { Link } from "react-router";

export function CategoryCard({categorie}) {
    return (
        <Link to={`/products/${categorie.id}`}>
            <div className={`relative flex flex-col gap-2 rounded-md p-4 h-60 text-fuchsia-500`} >
                <div>

                </div>
                <img src={`${categorie.thumbnail}`} alt="" className="absolute inset-0 rounded-md h-full w-full object-cover brightness-30" onError={(e) => e.target.src = "ImagePlaceholder.png"}/>
                <div className="relative flex flex-col h-full ">
                    <div className="flex-1"/>
                    <span className="text-2xl uppercase font-bold">{categorie.name}</span>
                    <div className="w-full flex justify-end"><button className="bg-white p-4 rounded-md">Termékek megtekintése</button></div>
                </div>
            </div>
        </Link>
    )
}