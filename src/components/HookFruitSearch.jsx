import { useState } from "react";
import { useDebounce } from "../hooks/useDebounce";


const fruits = ["apple","banana","cherry","mango"];


const HookFruitSearch = () => {

    const [search,setSearch] = useState("");
    const debounceSearch = useDebounce(search,500);


    const filterFruits = fruits.filter(fruit => 
        fruit.toLowerCase().includes(debounceSearch.trim().toLowerCase())
    )
  return (
    <>
    <div>HookFruitSearch</div>

    <input type="text"
       value={search}
       onChange={e => setSearch(e.target.value)}
       placeholder="Search Fruits....."

    />

    {filterFruits.length === 0 ? (
        <p>No Fruits Found....</p>
    ) : (

        <ul>
            {filterFruits.map((fruit) => (
                 <li key={fruit}>{fruit}</li>
            )
            )}
        </ul>
    )}
    </>
    
  )
}

export default HookFruitSearch