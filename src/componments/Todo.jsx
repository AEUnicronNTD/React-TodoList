import { MdDelete, MdEdit, MdOutlineDeleteOutline } from "react-icons/md";
import EditForm from "./EditForm";

function Todo({
    todo, deleteTodo, toggleCompleted, toggleIsEditing, editTodo
}) {
  return (
    todo.isEditing ? (
      <EditForm todo = {todo} editTodo = {editTodo}/>
    ) : (
      <div className={`todo ${todo.isCompleted ? "completed" : ""}`}>
        <p 
          onClick = { () => toggleCompleted(todo.id)}
            style={{cursor : "pointer"}}
          >
            {todo.content}
        </p>
        <div>
          <MdEdit
            // 傳入目前待辦事項的 id，切換編輯狀態
            onClick = {() => {
              toggleIsEditing(todo.id);
            }}
            style = {{ cursor : "pointer" }}
          />
          <MdDelete
            onClick = {() => deleteTodo(todo.id)}
            style = {{ cursor : "pointer", marginLeft : "5px" }}  
          />
        </div>   
    </div>)
  );  
}

export default Todo;