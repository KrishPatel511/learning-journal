import { useState } from "react";

const InputValueChange = () => {

     const [name, setName] = useState({firstName : '',lastName : ''});
      
const [email, setEmail] = useState('');

    //  const [email, setEmail] = useState('');
     
    //  const [password, setPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(name, email);
    }

  return (
    <div>

        <h2>{name.firstName} ---- {name.lastName}</h2>
       <form>

        <label>First Name</label> 
        <br/>
            <input onChange={(e) => setName({...name,firstName: e.target.value, })} type="text" placeholder="Enter your first name" value={name.firstName}/>
            <br/>
            <br/>
             <label>Last Name</label>
             <br/>
            
             <input onChange={(e) => setName({...name, lastName: e.target.value})} type="text" placeholder="Enter your last name" value={name.lastName}/>
            <br/>
            <br/>

            <label>Email</label>
            <br/>
            <input onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Enter your email" value={email}/>
            <br/>
            <br/>
        

        <button onClick = {(e) => handleSubmit(e)}>Submit</button>
            

            
    
           

       </form>
    
    
    </div>
  )
}

export default InputValueChange