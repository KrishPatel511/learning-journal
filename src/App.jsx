import { useState } from "react";
import "./App.css";
import InputContainer from "./components/InputContainer";
import ToDoContainer from "./components/ToDoContainer";
import DebounceSearch from "./components/DebounceSearch";
import BounceSearch from "./components/BounceSearch";
import HookFruitSearch from "./components/HookFruitSearch";
import NormalSearch from "./components/NormalSearch";

const App = () => {
  // const [count, setCount] = useState(0);

  const [inputValue,setInputValue] = useState("");

  const [todos,setTodos] = useState([]);

   function handleInputValue (e) {
           setInputValue(e.target.value);
      }

  function handleAddTodo () {
      if(inputValue !== "") {
             setTodos([...todos,inputValue]);
             setInputValue("");     
      }
  }



     function handleDelTodo (toDoIndx) {
        
       setTodos((prevTodos) => 
      
        prevTodos.filter((prevTodos,indx) => indx !== toDoIndx)
           
      )
        
     }

      
  console.log(todos);
  return (
    <main>
      <h2>To Do List</h2>
      <InputContainer inputValue={inputValue} handleInputValue={handleInputValue} handleAddTodo={handleAddTodo}/>
      <ToDoContainer todos={todos} handleDelTodo={handleDelTodo}/>
    
       {/* <DebounceSearch/> */}

       {/* <BounceSearch/> */}

       {/* <HookFruitSearch/> */}

       <NormalSearch/>
    </main>
  );
};

export default App;

//  const App = () => {

//    const [users,setUsers] = useState([]);
//  const [errors,setErrors] = useState("");
// const [loading,setLoading] = useState(true);

//   useEffect(() => {
//            const fetchUsers = async () => {

//                try {

//                 setLoading(true);
//                 setErrors("");

//                   const response = await axios.get("https://dummyjson.com/recipes");
//                   setUsers(response.data.recipes);

//                }
//                catch (error) {
//                 setErrors(error.message);
//                 console.log(error.message);
//                }
//                finally {
//                 setLoading(false);
//            }
//           }
//           fetchUsers();
//   },[])

//   if(errors) return <h2>{errors}</h2>
//   if(loading) return <h2>Loading...</h2>
//   return (
//     <>
//          <h2>Hello Krish</h2>
// <table>
//     <thead>
//           <tr>
//                 <th>ID</th>
//                 <th>Recipe Name</th>
//                 <th>Prep Time (Minutes)</th>
//                 <th>Cook Time (Minutes)</th>
//                 <th>Cuisine</th>

//           </tr>
//     </thead>

//     <tbody>
//          {users.map((user) => (
//             <tr key={user.id}>
//                 <td>{user.id}</td>
//                 <td>{user.name}</td>
//                 <td>{user.prepTimeMinutes}</td>
//                 <td>{user.cookTimeMinutes}</td>
//                 <td>{user.cuisine}</td>
//             </tr>
//          ))}
//     </tbody>

// </table>

//     </>
//   )
// }

// export default App
