import { useEffect, useState } from "react";


export function useDebounceHook (value,delay = 500){

    const [debounceSearch,setDebounceSearch] = useState(value)

    useEffect(() => {
           const timer = setTimeout(() => {
              setDebounceSearch(value)    
           },delay)

           return () => clearTimeout(timer)
    },[value,delay])

    return debounceSearch;
}