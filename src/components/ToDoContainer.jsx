import Todo from "./Todo";

const ToDoContainer = ({ todos , handleDelTodo }) => {
  return (
    <>
      <div className="inside-container">
       {todos.map((todo,index) => {
          return <Todo index={index} todo={todo} handleDelTodo={handleDelTodo}/>
       })}
      </div>
    </>
  );
};

export default ToDoContainer;
