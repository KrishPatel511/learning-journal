import { useState } from "react"

const ApiCallingFunction = () => {
const [recipes,setRecipes ]=useState([]);
const [errors,setErrors] = useState("");
const [loading,setLoading] = useState(true);


 

  return (
    <div>ApiCallingFunction</div>
  )
}

export default ApiCallingFunction