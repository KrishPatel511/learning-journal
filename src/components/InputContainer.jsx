
const InputContainer = ({ inputValue , handleInputValue, handleAddTodo }) => {
  return (
    <>
       <div className="todo-container">
         <input 
           type="text" 
           placeholder="Enter your task" 
           value={inputValue}
           onChange = {handleInputValue}
         />
         <br/>
         <br/>
         <button onClick={handleAddTodo}>+</button>
      </div>
    </>
  )
}

export default InputContainer