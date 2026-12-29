

import { useState } from 'react'

const FactorCount = () => {

    const [count,setCount] = useState(0);
    const [factor,setFactor] = useState(1);
    
      const handleIncrement = () => {

         setCount(count + factor);
      }


       const handleDecrement = () => {
         setCount(count - factor);
      }


      const handleFactorIncrement = () => {
        setFactor(factor + 1);
      }

        const handleFactorDecrement = () => {
        setFactor(factor - 1);
      }

  return (
    <>
           <h2>Counter : {count}</h2>

           <button onClick={handleIncrement}>Increment</button>
           <button onClick={handleDecrement}>Decrement</button>
        <h3>Factor : {factor} </h3>

        <button onClick={handleFactorIncrement}>Factor Increment</button>
        <button onClick={handleFactorDecrement}>Factor Decrement</button>
    </>
  )
}

export default FactorCount