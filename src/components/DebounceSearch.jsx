import { useEffect, useRef, useState } from "react"


const fruits = ["apple","banana","cherry","mango"];

const DebounceSearch = () => {

  const [search,setSearch] = useState("");
  const [debounceSearch,setDebounceSearch] = useState("");
   
  const timeRef = useRef(null);


     function handleChange  (e) {
        const value = e.target.value;

          setSearch(value);

          clearTimeout(timeRef.current); 
          timeRef.current = setTimeout(() => {
                  setDebounceSearch(value)
          },500)

     }

     useEffect(() => {
            return () => clearTimeout(timeRef.current);
     },[])

     const filterFruits = fruits.filter(fruit => 
        fruit.toLowerCase().includes(debounceSearch.trim().toLowerCase())
     )
    

  return (
    <>
     <div>DebounceSearch</div>

     <input type="text"
       value={search}
       onChange={handleChange}
       placeholder="Enter Somethhing Here....."
     />

     {filterFruits.length === 0 ? (
        <p>No Fruits Found...</p>
     ) : (
        <ul>
            {filterFruits.map((fruit ) => 
                       <li key={fruit}>{fruit}</li>
            )}
        </ul>
     )}
    </>
    
  )
}

export default DebounceSearch