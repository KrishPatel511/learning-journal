import { useState } from "react";

const fruits = ["apple","banana","cherry","mango","lion"];

const NormalSearch = () => {

     const [search,setsearch] = useState("");

     const filterFruits = fruits.filter(fruit => 
        fruit.toLowerCase().includes(search.trim().toLowerCase())
     )

  return (
   <>
      <h2>Fruits List:</h2>

      <input type="text" 
          value={search}
          onChange={e => setsearch(e.target.value)}
          placeholder="Enter Here...."
      />

      {filterFruits.length === 0 ? (
        <p>No Fruits Found....</p>
      ) : (
        <ul>
            {filterFruits.map((fruit) => (
                   <li key={fruit}>{fruit}</li>
            ))}
        </ul>
      )}
    
   </>
  )
}

export default NormalSearch