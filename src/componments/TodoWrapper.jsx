import { useState } from "react";
import CreateForm from "./CreateForm";
import Todo from "./Todo";
//大寫代表組件，小寫todo代表單筆待辦事項資料

function TodoWrapper() {
  // 使用陣列保存所有待辦事項
  const [todos, setTodos] = useState([]);

  const addTodo = (content) => {
    // 保留原本的待辦事項，並在最後加入新的事項
    setTodos([
      ...todos,
      { content, id: Math.random(), isCompleted: false, isEditing: false },
    ]);
  };

  const deleteTodo = (id) => {
    // filter 會留下 id 不相同的項目，也就是刪除指定項目
    setTodos(
      todos.filter((todo) => {
        return todo.id !== id;
      }),
    );
  };

  const toggleCompleted = (id) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        // 找到指定項目後，完成狀態反轉
        todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo,
      ),
    );
  };

  const toggleIsEditing = (id) => {
    setTodos((prevTodos) => 
      prevTodos.map((todo) => 
        // 找到指定項目後，完成狀態反轉
        todo.id === id ? { ...todo, isEditing: !todo.isEditing } : todo,
      ),
    );
  };

  const editTodo = (id, newContent) => {
    // 找到指定項目後，更新內容並結束編輯模式
    setTodos(
      todos.map((todo) => {
        return todo.id === id
          ? { ...todo, content: newContent, isEditing: false }
          : todo;
      }),
    );
  };

  return (
    <div className="wrapper">
      <h1>ReactTodo</h1>
      <CreateForm addTodo={addTodo} />
      {/* 將每一筆待辦事項交給 Todo 元件顯示 */}
      {todos.map((todo) => {
        return (
          <Todo
            toggleCompleted={toggleCompleted}
            toggleIsEditing={toggleIsEditing}
            editTodo={editTodo}
            todo={todo}
            key={todo.id}
            deleteTodo={deleteTodo}
          />
        );
      })}
    </div>
  );
}

export default TodoWrapper;
