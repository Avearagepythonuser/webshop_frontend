import { useEffect } from "react";
import { useState } from "react";
import { IoMdSearch } from "react-icons/io";
import { IoMdClose } from "react-icons/io";

export function SearchForm({ searchedText, setSearchedText, handleSearch, handleClear }) {
    const [isXVisible, setIsXVisible] = useState(false)

    useEffect(()=>{
        if (searchedText != "") {
            setIsXVisible(true)
        }
    }, [searchedText])

    return (
        <div>
            <div className="flex flex-1 bg-white rounded-lg items-center w-85">
                <input type="text" required className="p-4 focus:outline-none focus:ring-0 focus:border-0" placeholder="Termék keresése"
                    value={searchedText} onChange={(e) => setSearchedText(e.target.value)} onFocus={()=> setIsXVisible(true)} 
                    onBlur={()=> searchedText == "" ? setIsXVisible(false) : null}/>
                <div className="flex-1"/>
                {isXVisible &&
                    <button className="flex items-center justify-center hover:bg-gray-200 rounded-4xl w-10 h-10" title="Keresés törlése" onClick={handleClear}>
                        <IoMdClose size={20} />
                    </button>
                }
                <button className="mr-4 flex items-center justify-center hover:bg-gray-200 rounded-4xl w-10 h-10" onClick={handleSearch}>
                    <IoMdSearch size={20} />
                </button>
            </div>
        </div>
    )
}