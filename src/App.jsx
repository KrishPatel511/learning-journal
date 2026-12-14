// import './App.css'

import axios from "axios";
import { useEffect, useState } from "react";

// const App = () => {
//   // const [count, setCount] = useState(0);

//   return (
//    <main>
//         <h2>To Do List</h2>
//      <div className="todo-container">
//         <input type="text" placeholder="Enter your task" />
//         <br/>
//         <br/>
//         <button>+</button>
//      </div>

//    </main>
//   );
// };

// export default App;



const App = () => {

  const [users,setUsers] = useState([]);
const [errors,setErrors] = useState("");
const [loading,setLoading] = useState(true);

  useEffect(() => {
           const fetchUsers = async () => {

               try {

                setLoading(true);
                setErrors("");

                  const response = await axios.get("https://jsonplaceholder.typicode.com/users");
                  setUsers(response.data);
                  
               }
               catch (error) {
                setErrors(error.message);
                console.log(error.message);
               }
               finally {
                setLoading(false);
           }
          }
          fetchUsers();
  },[])


  if(errors) return <h2>{errors}</h2>
  if(loading) return <h2>Loading...</h2>
  return (
    <>
         <h2>Hello Krish</h2>
<table>
    <thead>
          <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>

          </tr>
    </thead>

    <tbody>
         {users.map((user) => (
            <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
            </tr>
         ))}
    </tbody>

</table>
        
    
    </>
  )
}

export default App