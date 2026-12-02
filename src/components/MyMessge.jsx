import { useRef } from "react"
import { useEffect } from "react"

export function MyMessage({ message, type, setMessage }) {
    const timerRef = useRef(null)

    useEffect(() => {
        if (timerRef.current != null) clearTimeout(timerRef.current)
        timerRef.current = setTimeout(()=> {
            setMessage("")
        }, 3000)

        return () => {
            clearTimeout(timerRef.current)
        }
    }, [message])


    return (
        <div className={`${type == "error" ? "text-red-500" : "text-green-500"}`}>
            {message}
        </div>
    )
}