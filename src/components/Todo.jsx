
const Todo = ({ todo, handleDelTodo , index }) => {
  return (
    <>
       <div className="todo">
          <p>{todo}</p>

          <div className="actions">
            <input type="checkbox" />
            <button onClick={() => handleDelTodo(index)}>
              Delete
            </button>
          </div>
        </div>
    
    </>
  )
}

export default Todo